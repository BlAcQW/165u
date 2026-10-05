"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { insights } from "@/content/insights";
import { InsightCard } from "./Cards";

const GAP = 24;

// Home page carousel of the latest news & perspectives.
export default function Insights() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".card");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + GAP), behavior: "smooth" });
  };

  return (
    <section className="insights section" id="insights">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title reveal">News &amp; Perspectives</h2>
          <div className="carousel-controls">
            <Link href="/insights" className="link-arrow">All insights</Link>
            <button className="arrow-btn" aria-label="Previous" disabled={atStart} onClick={() => scroll(-1)}>
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
            <button className="arrow-btn" aria-label="Next" disabled={atEnd} onClick={() => scroll(1)}>
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="carousel" ref={track} onScroll={update}>
        {insights.map((item) => <InsightCard key={item.slug} insight={item} />)}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { home } from "@/content/site";
import BgVideo from "./BgVideo";
import VideoModal from "./VideoModal";

export default function Hero() {
  const { hero } = home;
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <section className="hero">
      <div className="hero-media">
        <BgVideo src={hero.video} poster={hero.poster} />
      </div>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <p className="eyebrow reveal">{hero.eyebrow}</p>
        <h1 className="hero-title reveal">
          {hero.title.map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
        <button className="play-btn reveal" onClick={() => setFilmOpen(true)}>
          <span className="play-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
          <span>{hero.film.label} <em>· {hero.film.duration}</em></span>
        </button>
      </div>

      <a href="#intro" className="scroll-cue" aria-label="Scroll down"><span /></a>

      {filmOpen && <VideoModal src={hero.film.src} onClose={() => setFilmOpen(false)} />}
    </section>
  );
}

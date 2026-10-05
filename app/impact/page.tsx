import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import { CtaBand } from "@/components/Sections";
import { impact } from "@/content/site";

export const metadata: Metadata = {
  title: "Impact",
  description: impact.hero.text,
};

export default function ImpactPage() {
  return (
    <>
      <PageHero {...impact.hero} />

      <section className="container stats stats-3 reveal">
        {impact.stats.map((s) => (
          <div key={s.label}>
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </section>

      {impact.sections.map((s, i) => (
        <section className="section" id={s.id} key={s.id}>
          <div className={`container media-split${i % 2 ? " is-reversed" : ""}`}>
            <Media src={s.image} alt="" className="ratio-4x3 reveal" sizes="(max-width: 960px) 100vw, 50vw" />
            <div className="reveal">
              <p className="eyebrow dark">{s.eyebrow}</p>
              <h2 className="feature-title">{s.title}</h2>
              <p className="feature-text">{s.text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="section section-soft" id="reports">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Reports</h2>
            <p className="section-sub reveal">Request a copy of any report and we&apos;ll email it to you.</p>
          </div>
          <ul className="row-list">
            {impact.reports.map((r) => (
              <li key={r.title} className="reveal">
                <span className="num">{r.year}</span>
                <span className="row-title">{r.title}</span>
                <Link href="/contact" className="link-arrow">Request a copy</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let's design for the future together" />
    </>
  );
}

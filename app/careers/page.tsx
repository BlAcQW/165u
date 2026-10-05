import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { brand, careers } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.hero.text,
};

export default function CareersPage() {
  return (
    <>
      <PageHero {...careers.hero} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Why 165Us</h2>
          </div>
          <div className="value-grid value-grid-4">
            {careers.perks.map((p, i) => (
              <div key={p.title} className="value reveal">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="roles">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Open roles</h2>
            <p className="section-sub reveal">{careers.roles.length} positions across our studios.</p>
          </div>
          <div className="roles">
            {careers.roles.map((r) => (
              <details key={r.title} className="role reveal">
                <summary>
                  <span className="row-title">{r.title}</span>
                  <span className="role-meta">{r.location} · {r.type}</span>
                </summary>
                <div className="role-body">
                  <p>{r.text}</p>
                  <a
                    className="btn"
                    href={`mailto:${brand.careersEmail}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                  >
                    Apply for this role
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta section">
        <div className="container cta-inner">
          <h2 className="cta-title reveal">Don&apos;t see the right role?</h2>
          <div className="cta-actions reveal">
            <a href={`mailto:${brand.careersEmail}`} className="btn">Send us your portfolio</a>
          </div>
        </div>
      </section>
    </>
  );
}

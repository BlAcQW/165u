import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import { CtaBand } from "@/components/Sections";
import { about, offices } from "@/content/site";

export const metadata: Metadata = {
  title: "Our story",
  description: about.hero.text,
};

export default function AboutPage() {
  return (
    <>
      <PageHero {...about.hero} />

      <section className="section">
        <div className="container split">
          <p className="section-label reveal">Our story</p>
          <div className="prose prose-lg reveal">
            {about.story.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
      </section>

      <section className="container stats reveal">
        {about.stats.map((s) => (
          <div key={s.label}>
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="container two-up-grid">
          {about.studioImages.map((src) => (
            <Media key={src} src={src} alt="Inside the 165Us studio" className="ratio-16x10 reveal" sizes="(max-width: 640px) 100vw, 50vw" />
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Milestones</h2>
          </div>
          <ol className="timeline">
            {about.timeline.map((t) => (
              <li key={t.year} className="reveal">
                <span className="timeline-year">{t.year}</span>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">What we believe</h2>
          </div>
          <div className="value-grid">
            {about.values.map((v, i) => (
              <div key={v.title} className="value reveal">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="leadership">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Leadership</h2>
          </div>
          <div className="split">
            <div className="reveal">
              <Media src={about.leader.image} alt={about.leader.name} className="ratio-3x4 leader-photo" sizes="320px" />
              <h3 className="person-name">{about.leader.name}</h3>
              <p className="person-role">{about.leader.role}</p>
            </div>
            <div className="prose prose-lg">
              {about.leader.bio.map((para, i) => <p key={i} className="reveal">{para}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="studios">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Our studios</h2>
          </div>
          <div className="office-grid">
            {offices.map((o) => (
              <article key={o.city} className="office reveal">
                <Media src={o.image} alt={o.city} className="ratio-4x3" sizes="(max-width: 640px) 100vw, 25vw" />
                <h3>{o.city}</h3>
                <p>{o.address}</p>
                <a href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's create something together" />
    </>
  );
}

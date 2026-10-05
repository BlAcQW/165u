import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import { CtaBand } from "@/components/Sections";
import { disciplines } from "@/content/expertise";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Nine disciplines working as one integrated team.",
};

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Nine disciplines, one integrated team"
        text="From the first feasibility study to opening night, our specialists work side by side on every project."
        image="/images/pages/expertise.jpg"
      />
      <section className="section">
        <div className="container card-grid">
          {disciplines.map((d, i) => (
            <article className="discipline-card reveal" key={d.slug}>
              <Link href={`/expertise/${d.slug}`}>
                <Media src={d.image} alt="" className="ratio-4x3" sizes="(max-width: 640px) 100vw, 33vw" eager={i < 3} />
                <p className="project-meta">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="project-title">{d.name}</h2>
                <p className="feature-text">{d.summary}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { ProjectCard } from "@/components/Cards";
import { CtaBand } from "@/components/Sections";
import { disciplines, getDiscipline } from "@/content/expertise";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return disciplines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const discipline = getDiscipline((await props.params).slug);
  return discipline ? { title: discipline.name, description: discipline.summary } : {};
}

export default async function DisciplinePage(props: PageProps<"/expertise/[slug]">) {
  const { slug } = await props.params;
  const discipline = getDiscipline(slug);
  if (!discipline) notFound();

  const related = projects.filter((p) => p.disciplines.includes(discipline.slug)).slice(0, 3);
  const others = disciplines.filter((d) => d.slug !== discipline.slug);

  return (
    <>
      <PageHero eyebrow="Expertise" title={discipline.name} text={discipline.summary} image={discipline.image} />

      <section className="section">
        <div className="container split">
          <p className="section-label reveal">What we do</p>
          <div className="prose prose-lg reveal">
            {discipline.body.map((para, i) => <p key={i}>{para}</p>)}
            <h3>Services</h3>
            <ul className="service-list">
              {discipline.services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title reveal">Selected projects</h2>
              <Link href="/projects" className="link-arrow">All projects</Link>
            </div>
            <div className="card-grid">
              {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Other disciplines</h2>
          </div>
          <ul className="discipline-grid">
            {others.map((d) => (
              <li key={d.slug}><Link href={`/expertise/${d.slug}`}>{d.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

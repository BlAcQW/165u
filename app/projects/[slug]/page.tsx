import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import { InsightCard } from "@/components/Cards";
import { CtaBand } from "@/components/Sections";
import { getProject, projects } from "@/content/projects";
import { getDiscipline } from "@/content/expertise";
import { insights } from "@/content/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await props.params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const related = insights.filter((i) => i.project === project.slug);
  const facts = [
    { label: "Location", value: project.location },
    { label: "Year", value: project.year },
    { label: "Client", value: project.client },
    { label: "Scale", value: project.capacity },
  ];

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} text={project.summary} image={project.images[0]} />

      <section className="section">
        <div className="container">
          <dl className="facts reveal">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="split">
            <p className="section-label reveal">The project</p>
            <div className="prose reveal">
              {project.body.map((para, i) => <p key={i}>{para}</p>)}
              <div className="tag-list">
                {project.disciplines.map((d) => {
                  const discipline = getDiscipline(d);
                  return discipline ? <Link key={d} href={`/expertise/${d}`} className="chip">{discipline.name}</Link> : null;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery container">
        {project.images.slice(1).map((src, i) => (
          <Media key={src} src={src} alt={`${project.title} — view ${i + 2}`} className="ratio-4x3 reveal" sizes="(max-width: 640px) 100vw, 50vw" />
        ))}
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title reveal">Related insights</h2>
            </div>
            <div className="card-grid">
              {related.map((i) => <InsightCard key={i.slug} insight={i} />)}
            </div>
          </div>
        </section>
      )}

      <Link href={`/projects/${next.slug}`} className="next-banner">
        <Media src={next.images[0]} className="next-banner-media" />
        <div className="container next-banner-content">
          <p className="eyebrow">Next project</p>
          <p className="next-banner-title">{next.title} →</p>
        </div>
      </Link>

      <CtaBand />
    </>
  );
}

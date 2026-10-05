import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { InsightCard, ProjectCard } from "@/components/Cards";
import { formatDate, getInsight, insights } from "@/content/insights";
import { getProject } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const insight = getInsight((await props.params).slug);
  return insight ? { title: insight.title, description: insight.excerpt } : {};
}

export default async function InsightPage(props: PageProps<"/insights/[slug]">) {
  const { slug } = await props.params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const project = insight.project ? getProject(insight.project) : undefined;
  const more = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={<>{insight.type} · <time dateTime={insight.date}>{formatDate(insight.date)}</time></>}
        title={insight.title}
        image={insight.image}
      />

      <section className="section">
        <div className="container article">
          <aside className="article-aside reveal">
            <p className="section-label">Written by</p>
            <p>{insight.author}</p>
            <Link href="/insights" className="link-arrow">All insights</Link>
          </aside>
          <div className="prose prose-lg reveal">
            <p className="lede">{insight.excerpt}</p>
            {insight.body.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
      </section>

      {project && (
        <section className="section section-soft">
          <div className="container split">
            <p className="section-label reveal">Related project</p>
            <div className="related-project">
              <ProjectCard project={project} ratio="ratio-16x10" />
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">More insights</h2>
          </div>
          <div className="card-grid">
            {more.map((i) => <InsightCard key={i.slug} insight={i} />)}
          </div>
        </div>
      </section>
    </>
  );
}

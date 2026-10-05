import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { legal } from "@/content/site";
import { formatDate } from "@/content/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legal).map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const page = legal[(await props.params).slug];
  return page ? { title: page.title } : {};
}

export default async function LegalPage(props: PageProps<"/legal/[slug]">) {
  const { slug } = await props.params;
  const page = legal[slug];
  if (!page) notFound();

  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} image="/images/pages/legal.jpg" />
      <section className="section">
        <div className="container article">
          <aside className="article-aside">
            <p className="section-label">Last updated</p>
            <p>{formatDate(page.updated)}</p>
          </aside>
          <div className="prose">
            {page.body.map((s) => (
              <div key={s.heading}>
                <h3>{s.heading}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

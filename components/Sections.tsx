import Link from "next/link";
import { home } from "@/content/site";
import { getProject, projects } from "@/content/projects";
import { disciplines } from "@/content/expertise";
import { ProjectCard } from "./Cards";
import BgVideo from "./BgVideo";
import Media from "./Media";

export function Intro() {
  return (
    <section className="intro section" id="intro">
      <div className="container intro-grid">
        <p className="section-label reveal">{home.intro.label}</p>
        <div>
          <p className="intro-statement reveal">{home.intro.statement}</p>
          <Link href="/about" className="link-arrow reveal">Our story</Link>
        </div>
      </div>
    </section>
  );
}

export function FeaturedWork() {
  const featured = home.featured.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

  return (
    <section className="work section" id="work">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title reveal">Featured Work</h2>
          <Link href="/projects" className="link-arrow">All projects</Link>
        </div>
        <div className="project-grid">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} ratio="ratio-3x4" />)}
        </div>
      </div>
    </section>
  );
}

export function Spotlight() {
  const project = getProject(home.spotlight.project)!;

  return (
    <section className="spotlight">
      <div className="spotlight-media">
        <BgVideo src={home.spotlight.video} poster={project.images[0]} lazy />
      </div>
      <div className="spotlight-overlay" />
      <div className="container spotlight-content">
        <p className="eyebrow reveal">Spotlight</p>
        <h2 className="spotlight-title reveal">{project.title}</h2>
        <p className="spotlight-text reveal">{home.spotlight.text}</p>
        <Link href={`/projects/${project.slug}`} className="btn btn-light reveal">Explore the project</Link>
      </div>
    </section>
  );
}

export function DisciplineList() {
  return (
    <ul className="discipline-grid">
      {disciplines.map((d, i) => (
        <li key={d.slug}>
          <Link href={`/expertise/${d.slug}`}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            {d.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Expertise() {
  return (
    <section className="expertise section" id="expertise">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title reveal">Expertise</h2>
          <Link href="/expertise" className="link-arrow">Nine disciplines, one team</Link>
        </div>
        <DisciplineList />
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="two-up section">
      <div className="container two-up-grid">
        {home.features.map((f) => (
          <article className="feature reveal" key={f.eyebrow}>
            <Link href={f.link.href} className="feature-link">
              <Media src={f.image} className="ratio-16x10" sizes="(max-width: 640px) 100vw, 50vw" />
              <p className="eyebrow dark">{f.eyebrow}</p>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-text">{f.text}</p>
              <span className="link-arrow">{f.link.label}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Have a project in mind?" }: { title?: string }) {
  return (
    <section className="cta section">
      <div className="container cta-inner">
        <h2 className="cta-title reveal">{title}</h2>
        <div className="cta-actions reveal">
          <Link href="/contact" className="btn">Start a conversation</Link>
          <Link href="/projects" className="btn btn-outline">See our work</Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Project } from "@/content/projects";
import { formatDate, type Insight } from "@/content/insights";
import Media from "./Media";

// `eager` is for cards in the first row of a grid, which can be the page's largest image.

export function ProjectCard({ project, ratio = "ratio-4x3", eager }: { project: Project; ratio?: string; eager?: boolean }) {
  return (
    <article className="project reveal">
      <Link href={`/projects/${project.slug}`}>
        <Media src={project.images[0]} alt={project.title} className={ratio} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" eager={eager} />
        <p className="project-meta">{project.location} · {project.year}</p>
        <h3 className="project-title">{project.title}</h3>
      </Link>
    </article>
  );
}

export function InsightCard({ insight, eager }: { insight: Insight; eager?: boolean }) {
  return (
    <article className="card">
      <Link href={`/insights/${insight.slug}`} className="card-link">
        <Media src={insight.image} alt="" className="ratio-4x3" sizes="(max-width: 640px) 85vw, 440px" eager={eager} />
        <div className="card-meta">
          <span className={`tag${insight.type !== "News" ? " tag-alt" : ""}`}>{insight.type}</span>
          <time dateTime={insight.date}>{formatDate(insight.date)}</time>
        </div>
        <h3 className="card-title">{insight.title}</h3>
      </Link>
    </article>
  );
}

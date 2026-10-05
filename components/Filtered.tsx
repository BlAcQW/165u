"use client";

import { useState } from "react";
import { categories, projects } from "@/content/projects";
import { insights } from "@/content/insights";
import { InsightCard, ProjectCard } from "./Cards";

function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T | "All"; onChange: (v: T | "All") => void }) {
  return (
    <div className="chips" role="group" aria-label="Filter">
      {(["All", ...options] as (T | "All")[]).map((opt) => (
        <button key={opt} className={`chip${opt === value ? " is-active" : ""}`} aria-pressed={opt === value} onClick={() => onChange(opt)}>
          {opt}
        </button>
      ))}
    </div>
  );
}

export function ProjectsBrowser() {
  const [category, setCategory] = useState<(typeof categories)[number] | "All">("All");
  const shown = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <>
      <Chips options={categories} value={category} onChange={setCategory} />
      <p className="result-count">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      <div className="card-grid">
        {shown.map((p, i) => <ProjectCard key={p.slug} project={p} eager={i < 3} />)}
      </div>
    </>
  );
}

const insightTypes = ["News", "Perspective"] as const;

export function InsightsBrowser() {
  const [type, setType] = useState<(typeof insightTypes)[number] | "All">("All");
  const shown = type === "All" ? insights : insights.filter((i) => i.type === type);

  return (
    <>
      <Chips options={insightTypes} value={type} onChange={setType} />
      <div className="card-grid">
        {shown.map((item, i) => <InsightCard key={item.slug} insight={item} eager={i < 3} />)}
      </div>
    </>
  );
}

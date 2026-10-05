import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { projects } from "@/content/projects";
import { insights } from "@/content/insights";
import { disciplines } from "@/content/expertise";
import { legal } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/insights", "/expertise", "/about", "/impact", "/careers", "/contact", "/credits"];

  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path ? 0.8 : 1 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, priority: 0.7 })),
    ...insights.map((i) => ({ url: `${siteUrl}/insights/${i.slug}`, lastModified: i.date, priority: 0.6 })),
    ...disciplines.map((d) => ({ url: `${siteUrl}/expertise/${d.slug}`, priority: 0.6 })),
    ...Object.keys(legal).map((slug) => ({ url: `${siteUrl}/legal/${slug}`, priority: 0.2 })),
  ];
}

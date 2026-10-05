import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { ProjectsBrowser } from "@/components/Filtered";
import { CtaBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Projects",
  description: "Stadiums, arenas, convention centres and masterplans designed by 165Us Holdings.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects"
        text="Stadiums, arenas, convention centres and districts designed for the moments people share."
        image="/images/pages/projects.jpg"
      />
      <section className="section">
        <div className="container">
          <ProjectsBrowser />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

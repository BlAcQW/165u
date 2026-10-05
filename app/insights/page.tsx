import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { InsightsBrowser } from "@/components/Filtered";

export const metadata: Metadata = {
  title: "Insights",
  description: "News and perspectives from the 165Us Holdings studio.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="News & Perspectives"
        text="Studio news, project milestones and our thinking on the future of venues and cities."
        image="/images/pages/insights.jpg"
      />
      <section className="section">
        <div className="container">
          <InsightsBrowser />
        </div>
      </section>
    </>
  );
}

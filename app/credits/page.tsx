import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { imageCredits, videoCredits, type Credit } from "@/content/credits";

export const metadata: Metadata = {
  title: "Image credits",
};

function CreditList({ items }: { items: Credit[] }) {
  return (
    <ul className="credit-list">
      {items.map((c) => (
        <li key={c.file}>
          <span className="credit-desc">{c.description}</span>
          <span className="credit-by">
            {c.author ? (
              <>by <a href={c.authorUrl ?? c.source} target="_blank" rel="noopener noreferrer">{c.author}</a> · </>
            ) : null}
            <a href={c.source} target="_blank" rel="noopener noreferrer">View source</a>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function CreditsPage() {
  return (
    <>
      <PageHero
        eyebrow="Credits"
        title="Image & video credits"
        text="Photography from Unsplash and video from Pexels, used under their free licenses."
        image="/images/pages/legal.jpg"
      />
      <section className="section">
        <div className="container">
          <h2 className="feature-title">Video</h2>
          <CreditList items={videoCredits} />
          <h2 className="feature-title credit-heading">Photography</h2>
          <CreditList items={imageCredits} />
        </div>
      </section>
    </>
  );
}

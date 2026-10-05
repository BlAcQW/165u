import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { brand, contact, offices } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.hero.text,
};

export default function ContactPage() {
  return (
    <>
      <PageHero {...contact.hero} />

      <section className="section">
        <div className="container contact-grid">
          <div className="reveal">
            <h2 className="feature-title">Send us a message</h2>
            <ContactForm />
          </div>
          <aside className="contact-details reveal">
            <div>
              <p className="section-label">Email</p>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </div>
            <div>
              <p className="section-label">Phone</p>
              <a href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
            </div>
            <div>
              <p className="section-label">Careers</p>
              <a href={`mailto:${brand.careersEmail}`}>{brand.careersEmail}</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title reveal">Our studios</h2>
          </div>
          <div className="office-grid">
            {offices.map((o) => (
              <article key={o.city} className="office reveal">
                <h3>{o.city}</h3>
                <p>{o.address}</p>
                <a href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

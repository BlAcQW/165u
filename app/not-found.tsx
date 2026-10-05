import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="page-title">This page has left the building.</h1>
        <p className="page-intro">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="cta-actions">
          <Link href="/" className="btn btn-light">Back to home</Link>
          <Link href="/projects" className="btn btn-outline">See our work</Link>
        </div>
      </div>
    </section>
  );
}

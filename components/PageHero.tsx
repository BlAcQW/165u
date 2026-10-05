import type { ReactNode } from "react";
import BgVideo from "./BgVideo";
import Media from "./Media";

type Props = {
  title: string;
  eyebrow?: ReactNode;
  text?: string;
  image: string;
  video?: string;
  children?: ReactNode;
};

// Dark full-bleed banner that opens every inner page (the header sits transparently on top).
export default function PageHero({ title, eyebrow, text, image, video, children }: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero-media">
        {video ? <BgVideo src={video} poster={image} /> : <Media src={image} eager />}
      </div>
      <div className="hero-overlay" />
      <div className="container page-hero-content">
        {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
        <h1 className="page-title reveal">{title}</h1>
        {text && <p className="page-intro reveal">{text}</p>}
        {children}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster?: string; lazy?: boolean };

// Muted looping background video. `lazy` waits until it is near the viewport before downloading.
export default function BgVideo({ src, poster, lazy = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }
    if (!lazy) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.src = src;
        video.play().catch(() => {});
        io.disconnect();
      },
      { rootMargin: "300px" }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [lazy, src]);

  return (
    <video
      ref={ref}
      className="bg-video"
      src={lazy ? undefined : src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload={lazy ? "none" : "auto"}
      aria-hidden="true"
    />
  );
}

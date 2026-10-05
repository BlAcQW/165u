"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  eager?: boolean; // load immediately — use for images that can appear above the fold
};

// Image box that shows a labelled placeholder if the file doesn't exist in /public.
export default function Media({ src, alt = "", className = "", sizes = "100vw", eager }: Props) {
  const [missing, setMissing] = useState(false);
  const label = src.split("/").pop();

  return (
    <div className={`media ${className}`} data-label={missing ? label : undefined}>
      {!missing && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}

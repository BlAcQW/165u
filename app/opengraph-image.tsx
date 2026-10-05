import { ImageResponse } from "next/og";
import { brand } from "@/content/site";
import { markPath } from "@/components/Logo";

// Link preview image used when the site is shared (WhatsApp, LinkedIn, X, Slack…).
export const alt = `${brand.legalName} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0d0d0d",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="120" height="120" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#e8462b" />
            <path d={markPath} fill="#fff" />
            <circle cx="16" cy="10.8" r="2" fill="#fff" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>{brand.name}</div>
            <div style={{ fontSize: 24, letterSpacing: 10, marginTop: 10, opacity: 0.75, textTransform: "uppercase" }}>
              {brand.descriptor}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 52, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1, maxWidth: 980 }}>
          We shape places where crowds become communities.
        </div>
        <div style={{ display: "flex", height: 8, width: 160, background: "#e8462b" }} />
      </div>
    ),
    size
  );
}

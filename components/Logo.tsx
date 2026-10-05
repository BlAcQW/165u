import { brand } from "@/content/site";

// The mark: a stadium bowl in section — three tiers of seating stepping down to the field,
// with a dot for the crowd ("Us"). Same artwork as app/icon.svg.
export const markPath =
  "M5.5 6.5H10V9.5H12V12.5H14V15.5H18V12.5H20V9.5H22V6.5H26.5V16.5A10.5 10.5 0 0 1 5.5 16.5Z";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--c-accent)" />
      <path d={markPath} fill="#fff" />
      <circle cx="16" cy="10.8" r="2" fill="#fff" />
    </svg>
  );
}

export default function Logo() {
  return (
    <>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-name">{brand.name}</span>
        <span className="logo-descriptor">{brand.descriptor}</span>
      </span>
    </>
  );
}

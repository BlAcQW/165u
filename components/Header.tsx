"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { brand, nav } from "@/content/site";
import { projects } from "@/content/projects";
import { insights } from "@/content/insights";
import { disciplines } from "@/content/expertise";
import Logo from "./Logo";

type Result = { label: string; meta: string; href: string };

const searchIndex: (Result & { haystack: string })[] = [
  ...projects.map((p) => ({ label: p.title, meta: `Project · ${p.location}`, href: `/projects/${p.slug}`, terms: `${p.category} ${p.summary}` })),
  ...insights.map((i) => ({ label: i.title, meta: i.type, href: `/insights/${i.slug}`, terms: i.excerpt })),
  ...disciplines.map((d) => ({ label: d.name, meta: "Expertise", href: `/expertise/${d.slug}`, terms: d.summary })),
  ...[...nav, { label: "Contact", href: "/contact" }].map((n) => ({ label: n.label, meta: "Page", href: n.href, terms: "" })),
].map(({ terms, ...r }) => ({ ...r, haystack: `${r.label} ${r.meta} ${terms}`.toLowerCase() }));

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false); // mobile submenu
  const [query, setQuery] = useState("");
  const [prevPath, setPrevPath] = useState(pathname);
  const lastY = useRef(0);
  const searchInput = useRef<HTMLInputElement>(null);

  // Close overlays whenever the route changes (including back/forward).
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
    setProjectsOpen(false);
  }

  // Close the menu and drop focus so the desktop dropdown doesn't stay open after navigating.
  const onNavigate = () => {
    setMenuOpen(false);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  // Transparent over each page's opening hero, solid after it; hides while scrolling down.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const first = document.querySelector<HTMLElement>("main > :first-child");
      setSolid(y > (first ? first.offsetHeight - 80 : 0));
      setHidden(y > lastY.current && y > 400);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setSearchOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter((r) => q.split(/\s+/).every((word) => r.haystack.includes(word))).slice(0, 8);
  }, [query]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const headerClass = ["site-header", solid && "is-solid", hidden && !menuOpen && !searchOpen && "is-hidden"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label={`${brand.legalName} home`}>
            <Logo />
          </Link>

          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-nav" aria-label="Primary">
            <ul>
              {nav.map((item) =>
                item.href === "/projects" ? (
                  <li key={item.href} className={`has-sub${projectsOpen ? " is-open" : ""}`}>
                    <div className="sub-row">
                      <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined} onClick={onNavigate}>
                        {item.label}
                        <svg className="caret" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </Link>
                      <button
                        className="sub-toggle"
                        aria-label={projectsOpen ? "Hide projects" : "Show projects"}
                        aria-expanded={projectsOpen}
                        aria-controls="projects-submenu"
                        onClick={() => setProjectsOpen((open) => !open)}
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                    <div className="submenu" id="projects-submenu">
                      <ul className="submenu-panel">
                        {projects.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/projects/${p.slug}`} className={pathname === `/projects/${p.slug}` ? "is-current" : undefined} onClick={onNavigate}>
                              <span className="sub-title">{p.title}</span>
                              <span className="sub-meta">{p.category} · {p.location}</span>
                            </Link>
                          </li>
                        ))}
                        <li className="submenu-all">
                          <Link href="/projects" onClick={onNavigate}>All projects →</Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined} onClick={onNavigate}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
              <li>
                <Link href="/contact" className="nav-cta" onClick={onNavigate}>Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="search-overlay">
          <div className="search-backdrop" onClick={() => setSearchOpen(false)} />
          <div className="search-panel">
            <div className="container">
              <form
                className="search-form"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (results[0]) {
                    setSearchOpen(false);
                    router.push(results[0].href);
                  }
                }}
              >
                <input
                  ref={searchInput}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, insights, expertise…"
                  aria-label="Search"
                />
                <button type="button" className="icon-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                  &times;
                </button>
              </form>

              {query.trim() && (
                <ul className="search-results">
                  {results.length === 0 && <li className="search-empty">No results for &ldquo;{query}&rdquo;</li>}
                  {results.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} onClick={() => setSearchOpen(false)}>
                        <span>{r.label}</span>
                        <small>{r.meta}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

# 165Us Holdings — website (Next.js 16)

A multi-page site for an architecture / venue design studio. The people, addresses, phone numbers, projects and most copy are placeholders.

```
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home — background video, film pop-up, news carousel, featured work, spotlight, expertise |
| `/projects` | All projects with category filter |
| `/projects/[slug]` | Project detail — facts, story, gallery, related insights, next project |
| `/insights`, `/insights/[slug]` | News & perspectives list (filterable) and articles |
| `/expertise`, `/expertise/[slug]` | Disciplines and discipline detail with related projects |
| `/about` | Our story — stats, milestones, values, leadership, studios |
| `/impact` | Sustainability, community and reports |
| `/careers` | Perks and open roles (Apply opens an email) |
| `/contact` | Contact form + studio addresses |
| `/legal/privacy`, `/legal/terms`, `/legal/cookies` | Legal placeholders |
| `/credits` | Photo and video credits |

The header search box searches projects, insights and disciplines.

## Where to change things

| What | File |
|---|---|
| Site-wide copy, nav, about, impact, careers, legal, footer | `content/site.ts` |
| Projects | `content/projects.ts` |
| News & perspectives | `content/insights.ts` |
| Disciplines | `content/expertise.ts` |
| Brand colour, fonts, spacing | CSS variables at the top of `app/globals.css` |
| Logo | `components/Logo.tsx` (header & footer), `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` (browser tab & phone home screen) |

Images live in `public/images/…`, videos in `public/video/…`. Replace a file with one of the same name, or point the path in `content/` at a new file. If a file is missing, a labelled grey placeholder is shown.

## Placeholder media — replace before launch

All photos are from **Unsplash** and all videos from **Pexels**. Both licenses allow free commercial use. Credits are listed in `content/credits.ts` and on `/credits`.

**Important:** the project photos show real buildings designed by other firms. They are there only to show the layout. Replace them with the client's own project photography before going live; presenting other architects' buildings as the client's work would be misleading. When all stock media is gone, delete `/credits` and its footer link.

## Contact form

`app/api/contact/route.ts` validates submissions and emails them through [Resend](https://resend.com) when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set. Without them, submissions are accepted and written to the server log only (on Vercel: Project → Logs).

## Deploying to Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. In Vercel, **Add New → Project**, import the repo. Framework, build command and output are detected automatically — no `vercel.json` needed.
3. Under **Environment Variables**, add the keys from `.env.example`:
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` — to receive contact form emails.
   - `NEXT_PUBLIC_SITE_URL` — once a custom domain is connected (until then the Vercel domain is used).
4. Deploy. Every push to the default branch redeploys production; other branches get preview URLs.

Already set up for production:
- `sitemap.xml` and `robots.txt` are generated from the content files.
- A link-preview image (`app/opengraph-image.tsx`) is shown when the site is shared.
- Security headers and one-day caching for `/video` and `/images` are in `next.config.ts`.

**Hosting costs to watch on the free (Hobby) plan:** the videos in `public/video` total ~35 MB and every visitor downloads the 8.6 MB hero video, which counts towards Vercel's monthly bandwidth allowance. Image optimisation also has a monthly quota. For high traffic, move the videos to a video host (e.g. Vercel Blob, Mux, Cloudflare Stream) and point the paths in `content/site.ts` at them.

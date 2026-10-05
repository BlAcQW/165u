// Public URL of the site, used for sitemap, robots.txt and social share previews.
// Set NEXT_PUBLIC_SITE_URL once a custom domain is connected; on Vercel it otherwise
// falls back to the project's production domain (a system environment variable).
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

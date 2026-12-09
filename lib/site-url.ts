/**
 * Single source of truth for the canonical site URL across metadata,
 * JSON-LD structured data, robots.txt, and sitemap.xml.
 *
 * Priority:
 * 1. NEXT_PUBLIC_SITE_URL (recommended — set to your live custom/Vercel domain)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (auto-injected by Vercel on production builds)
 * 3. Fallback default domain
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const withProtocol = /^https?:\/\//i.test(configured)
      ? configured
      : `https://${configured}`;
    return withProtocol.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//i, "").replace(/\/+$/, "")}`;
  }

  return "https://muhammadqasim.dev";
}

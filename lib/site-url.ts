/**
 * Single source of truth for the canonical site URL across metadata,
 * JSON-LD structured data, robots.txt, and sitemap.xml.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const withProtocol = /^https?:\/\//i.test(configured)
      ? configured
      : `https://${configured}`;
    return withProtocol.replace(/\/+$/, "");
  }

  return "https://mrqasimhaleem.site";
}

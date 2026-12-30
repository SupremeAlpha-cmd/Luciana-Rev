/**
 * Canonical site origin, env-aware.
 * Set NEXT_PUBLIC_SITE_URL when the custom domain (luciana-rev.com) is live;
 * until then production falls back to the current Vercel domain so OG tags,
 * canonicals, sitemap and JSON-LD never point at a placeholder.
 */
const FALLBACK = "https://luciana-rev-mauve.vercel.app";

function normalize(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed || trimmed.includes(".example")) return undefined;
  return trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
}

export const siteUrl: string =
  normalize(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalize(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  FALLBACK;

/** Origin of the current deployment (preview-safe, for fetching own assets). */
export const deploymentUrl: string =
  normalize(process.env.VERCEL_URL) ?? siteUrl;

export const absoluteUrl = (path = "/"): string =>
  `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Canonical site origin, env-aware.
 * NEXT_PUBLIC_SITE_URL is set in Vercel Production to https://luciana-rev.com
 * (custom domain live 31 Dec 2026). The fallback is that same domain so OG
 * tags, canonicals, sitemap, robots and JSON-LD never point at the old
 * Vercel preview/production hostname, even if the env var is missing.
 */
const FALLBACK = "https://luciana-rev.com";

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

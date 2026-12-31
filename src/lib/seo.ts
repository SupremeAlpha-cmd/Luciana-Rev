import type { Metadata } from "next";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/site-url";

export const defaultTitle = `${site.name} — ${site.tagline}`;
export const defaultDescription =
  "LUCIANA-REV CHARITY FOUNDATION is a Nigeria-registered charity (CAC 8075036) supporting widows, vulnerable children, women and families through relief, education and empowerment. Giving Hope. Changing Lives.";

export const ogImage = {
  url: "/images/og-luciana-eagle.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
  type: "image/png",
} as const;

/** Per-page metadata with canonical + matching OG/Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_NG",
      url: absoluteUrl(path),
      siteName: site.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

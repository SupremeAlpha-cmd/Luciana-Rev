import { groq } from "next-sanity";
import { client } from "../../sanity/lib/client";
import { newsPosts } from "@/data/news";

/**
 * News data layer. Posts live in Sanity (edited at /studio, login-first);
 * the two seed posts in src/data/news.ts always show alongside CMS posts
 * so publishing a first story never hides existing content.
 */

export type StoryCard = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  excerpt?: string;
  category?: string;
  isFeatured?: boolean;
  mainImage?: { asset?: unknown; alt?: string } | null;
  hasVideo?: boolean;
};

export const CATEGORY_LABELS: Record<string, string> = {
  outreach: "Community Outreach",
  education: "Education & Youth",
  widows: "Widow Support",
  news: "Foundation News",
  partnerships: "Partnerships",
};

const cardQuery = groq`*[_type == "story" && defined(slug.current)] | order(publishedAt desc) {
  _id, title, "slug": slug.current, publishedAt, excerpt, category,
  isFeatured, mainImage, "hasVideo": defined(videoUrl) || defined(videoFile)
}`;

export const storyQuery = groq`*[_type == "story" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, publishedAt, excerpt, category, author,
  isFeatured, mainImage, videoUrl,
  "videoFileUrl": videoFile.asset->url,
  gallery[]{ ..., "url": asset->url },
  body[]{ ..., _type == "videoFile" => { ..., "url": file.asset->url } }
}`;

export async function fetchStoryCards(): Promise<StoryCard[]> {
  let cms: StoryCard[] = [];
  try {
    cms = await client.fetch(cardQuery);
  } catch (error) {
    console.warn("Sanity story fetch failed; showing seed posts only.", error);
  }
  const seed: StoryCard[] = newsPosts
    .filter((post) => !post.draft)
    .map((post) => ({
      _id: `seed-${post.slug}`,
      title: post.title,
      slug: post.slug,
      publishedAt: post.date,
      excerpt: post.excerpt,
      category: "news",
    }));
  const seen = new Set(cms.map((s) => s.slug));
  return [...cms, ...seed.filter((s) => !seen.has(s.slug))].sort(
    (a, b) =>
      new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime(),
  );
}

/** Safe embed URL for a YouTube/Vimeo link, or null for anything else. */
export function videoEmbedUrl(raw?: string | null): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1);
      return /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const id =
        url.searchParams.get("v") ||
        url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/)?.[1];
      return id && /^[\w-]{6,}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.match(/(\d{6,})/)?.[1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

export const formatStoryDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

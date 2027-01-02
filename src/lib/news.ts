import { getPublishedPost, listPublishedPosts } from "@/lib/cms/store";
import { CATEGORIES, type CmsPost } from "@/lib/cms/types";
import { videoEmbedUrl as embedUrl } from "@/lib/cms/core.mjs";

/**
 * News data layer — self-owned CMS (Neon Postgres, edited at /admin,
 * login-first). Before the database is provisioned, public pages show
 * the seed stories from src/data/news.ts; once it exists, the seeds are
 * migrated into it automatically. No Sanity, no TEST BLOG.
 */

export type StoryCard = CmsPost;
export const CATEGORY_LABELS = CATEGORIES;

export async function fetchStoryCards(): Promise<StoryCard[]> {
  return listPublishedPosts();
}

export async function fetchStory(slug: string): Promise<CmsPost | null> {
  return getPublishedPost(slug);
}

/** Safe embed URL for a YouTube/Vimeo link, or null for anything else. */
export function videoEmbedUrl(raw?: string | null): string | null {
  return embedUrl(raw ?? null) as string | null;
}

export const formatStoryDate = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

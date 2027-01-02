import { randomUUID } from "node:crypto";
import { isSafeUrl, slugify, videoEmbedUrl } from "./core.mjs";
import { CATEGORIES, type CmsMedia, type CmsPost, type GalleryItem } from "./types";

export class CmsValidationError extends Error {}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** input[key] when the key was sent (null clears), else the existing value. */
const pick = (input: Record<string, unknown>, key: string, fallback: unknown) =>
  key in input ? input[key] : fallback;

function optionalUrl(v: unknown, label: string): string | null {
  const value = str(v, 2000);
  if (!value) return null;
  if (!isSafeUrl(value)) throw new CmsValidationError(`${label} must be a valid http(s) URL.`);
  return value;
}

/** Validate + normalise a post payload (create or full update). */
export function parsePostInput(
  input: Record<string, unknown>,
  existing?: CmsPost,
): CmsPost {
  const title = str(pick(input, "title", existing?.title), 200);
  if (!title) throw new CmsValidationError("A title is required.");
  const slug = slugify(str(input.slug, 120) || existing?.slug || title);
  if (!slug) throw new CmsValidationError("Could not build a URL slug from the title — set one manually.");

  const category = str(pick(input, "category", existing?.category ?? "news"), 40);
  if (!(category in CATEGORIES))
    throw new CmsValidationError(`Category must be one of: ${Object.keys(CATEGORIES).join(", ")}.`);

  const statusRaw = str(pick(input, "status", existing?.status ?? "draft"), 20);
  if (statusRaw !== "draft" && statusRaw !== "published")
    throw new CmsValidationError("Status must be 'draft' or 'published'.");

  const videoUrl = optionalUrl(pick(input, "videoUrl", existing?.videoUrl), "Video embed URL");
  if (videoUrl && !videoEmbedUrl(videoUrl))
    throw new CmsValidationError("Video embed URL must be a YouTube or Vimeo link. For other videos, upload the file instead.");

  const galleryRaw = (pick(input, "gallery", existing?.gallery ?? []) ?? []) as unknown;
  if (!Array.isArray(galleryRaw) || galleryRaw.length > 40)
    throw new CmsValidationError("Gallery must be a list of at most 40 pictures.");
  const gallery: GalleryItem[] = galleryRaw.map((item, i) => {
    const g = (item ?? {}) as Record<string, unknown>;
    const url = optionalUrl(g.url, `Gallery picture ${i + 1} URL`);
    if (!url) throw new CmsValidationError(`Gallery picture ${i + 1} needs a URL.`);
    return { url, alt: str(g.alt, 300), caption: str(g.caption, 500) };
  });

  let publishedAt: string | null = existing?.publishedAt ?? null;
  if (input.publishedAt !== undefined) {
    if (input.publishedAt === null || input.publishedAt === "") publishedAt = null;
    else {
      const parsed = new Date(String(input.publishedAt));
      if (Number.isNaN(parsed.getTime()))
        throw new CmsValidationError("Published date is not a valid date.");
      publishedAt = parsed.toISOString();
    }
  }
  if (statusRaw === "published" && !publishedAt) publishedAt = new Date().toISOString();

  const now = new Date().toISOString();
  return {
    id: existing?.id ?? randomUUID(),
    slug,
    title,
    excerpt: str(pick(input, "excerpt", existing?.excerpt), 600),
    body: typeof input.body === "string" ? input.body.slice(0, 100_000) : (existing?.body ?? ""),
    category,
    author: str(pick(input, "author", existing?.author), 120),
    status: statusRaw,
    isFeatured: Boolean(pick(input, "isFeatured", existing?.isFeatured ?? false)),
    mainImageUrl: optionalUrl(pick(input, "mainImageUrl", existing?.mainImageUrl), "Main picture URL"),
    mainImageAlt: str(pick(input, "mainImageAlt", existing?.mainImageAlt), 300),
    videoUrl,
    videoFileUrl: optionalUrl(pick(input, "videoFileUrl", existing?.videoFileUrl), "Uploaded video URL"),
    gallery,
    publishedAt,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export function parseMediaInput(
  input: Record<string, unknown>,
  existing?: CmsMedia,
): CmsMedia {
  const url = optionalUrl(pick(input, "url", existing?.url), "Media URL");
  if (!url) throw new CmsValidationError("A media URL is required.");
  const kindRaw = str(pick(input, "kind", existing?.kind ?? "image"), 10);
  if (kindRaw !== "image" && kindRaw !== "video")
    throw new CmsValidationError("Media kind must be 'image' or 'video'.");
  return {
    id: existing?.id ?? randomUUID(),
    url,
    kind: kindRaw,
    alt: str(pick(input, "alt", existing?.alt), 300),
    caption: str(pick(input, "caption", existing?.caption), 500),
    isPublic: Boolean(pick(input, "isPublic", existing?.isPublic ?? true)),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  };
}

export function errorResponse(error: unknown): Response {
  if (error instanceof CmsValidationError)
    return Response.json({ error: error.message }, { status: 400 });
  const message = error instanceof Error ? error.message : "Something went wrong.";
  if (/duplicate key|unique/i.test(message))
    return Response.json(
      { error: "That URL slug is already used by another story. Choose a different slug." },
      { status: 409 },
    );
  if (/not set up yet/i.test(message))
    return Response.json({ error: message }, { status: 503 });
  if (/not found/i.test(message))
    return Response.json({ error: message }, { status: 404 });
  console.error("CMS API error:", error);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}

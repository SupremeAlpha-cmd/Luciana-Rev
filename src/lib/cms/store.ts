import { neon } from "@neondatabase/serverless";
import { promises as fs } from "node:fs";
import path from "node:path";
import { newsPosts } from "@/data/news";
import type { CmsMedia, CmsPost } from "./types";

/**
 * Self-owned CMS storage.
 *
 * Production: Neon Postgres via DATABASE_URL (Vercel Marketplace → Neon
 * adds it automatically). Tables are created on first use and the two
 * seed stories are migrated in once (cms_meta flag), so there is no
 * manual SQL step. Uploaded files live in Vercel Blob (see media routes).
 *
 * No DATABASE_URL (setup not finished): public pages fall back to the
 * seed stories baked into src/data/news.ts and writes return a clear
 * "setup required" error — the site never breaks.
 *
 * Local development only: a JSON file store (.cms-local.json, gitignored)
 * so CRUD can be exercised without a database. It is disabled in
 * production builds.
 */

export class CmsSetupError extends Error {}

const databaseUrl = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const hasDatabase = () => Boolean(databaseUrl());
export const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
export const localStoreEnabled = () =>
  process.env.NODE_ENV !== "production" && !hasDatabase();

export function setupRequired(): string[] {
  const missing: string[] = [];
  if (!hasDatabase() && !localStoreEnabled())
    missing.push(
      "DATABASE_URL is not set — add Neon Postgres in Vercel (Storage → Create Database → Neon) or set DATABASE_URL, then redeploy. See docs/cms.md.",
    );
  if (!hasBlob())
    missing.push(
      "BLOB_READ_WRITE_TOKEN is not set — create a Vercel Blob store (Storage → Create → Blob) to enable picture/video uploads. Pasting image/video URLs still works. See docs/cms.md.",
    );
  if (!process.env.CMS_ADMIN_EMAIL || !(process.env.CMS_ADMIN_PASSWORD || process.env.CMS_ADMIN_PASSWORD_HASH))
    missing.push("CMS_ADMIN_EMAIL and CMS_ADMIN_PASSWORD (or CMS_ADMIN_PASSWORD_HASH) are not set — the admin login is disabled until they are. See docs/cms.md.");
  if (!process.env.CMS_SESSION_SECRET || process.env.CMS_SESSION_SECRET.length < 32)
    missing.push("CMS_SESSION_SECRET is missing or shorter than 32 characters — admin sessions are disabled until it is set. See docs/cms.md.");
  if (!process.env.CMS_API_TOKEN)
    missing.push("CMS_API_TOKEN is not set — Kirasa's programmatic CRUD API is disabled until it is. See docs/cms.md.");
  return missing;
}

/* ------------------------------------------------------------------ */
/* Seed posts (also the public fallback before the database exists)    */
/* ------------------------------------------------------------------ */

export function seedPosts(): CmsPost[] {
  return newsPosts
    .filter((p) => !p.draft)
    .map((p) => ({
      id: `seed-${p.slug}`,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      body: p.body.join("\n\n"),
      category: "news",
      author: "",
      status: "published" as const,
      isFeatured: false,
      mainImageUrl: null,
      mainImageAlt: "",
      videoUrl: null,
      videoFileUrl: null,
      gallery: [],
      publishedAt: new Date(`${p.date}T09:00:00Z`).toISOString(),
      createdAt: new Date(`${p.date}T09:00:00Z`).toISOString(),
      updatedAt: new Date(`${p.date}T09:00:00Z`).toISOString(),
    }));
}

/* ------------------------------------------------------------------ */
/* Neon Postgres                                                       */
/* ------------------------------------------------------------------ */

type Row = Record<string, unknown>;
let schemaReady: Promise<void> | null = null;

function sql() {
  return neon(databaseUrl());
}

async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const db = sql();
      await db.query(`CREATE TABLE IF NOT EXISTS cms_posts (
        id text PRIMARY KEY, slug text UNIQUE NOT NULL, title text NOT NULL,
        excerpt text NOT NULL DEFAULT '', body text NOT NULL DEFAULT '',
        category text NOT NULL DEFAULT 'news', author text NOT NULL DEFAULT '',
        status text NOT NULL DEFAULT 'draft', is_featured boolean NOT NULL DEFAULT false,
        main_image_url text, main_image_alt text NOT NULL DEFAULT '',
        video_url text, video_file_url text,
        gallery jsonb NOT NULL DEFAULT '[]'::jsonb,
        published_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now())`);
      await db.query(`CREATE TABLE IF NOT EXISTS cms_media (
        id text PRIMARY KEY, url text NOT NULL, kind text NOT NULL DEFAULT 'image',
        alt text NOT NULL DEFAULT '', caption text NOT NULL DEFAULT '',
        is_public boolean NOT NULL DEFAULT true,
        created_at timestamptz NOT NULL DEFAULT now())`);
      await db.query(
        `CREATE TABLE IF NOT EXISTS cms_meta (key text PRIMARY KEY, value text NOT NULL)`,
      );
      const seeded = (await db.query(
        `SELECT value FROM cms_meta WHERE key = 'seeded_v1'`,
      )) as Row[];
      if (seeded.length === 0) {
        for (const post of seedPosts()) {
          await db.query(
            `INSERT INTO cms_posts (id, slug, title, excerpt, body, category, author, status, published_at, created_at, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,'published',$8,$8,$8)
             ON CONFLICT (slug) DO NOTHING`,
            [post.id, post.slug, post.title, post.excerpt, post.body, post.category, post.author, post.publishedAt],
          );
        }
        await db.query(
          `INSERT INTO cms_meta (key, value) VALUES ('seeded_v1', now()::text) ON CONFLICT (key) DO NOTHING`,
        );
      }
    })().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}

const iso = (v: unknown): string | null =>
  v == null ? null : v instanceof Date ? v.toISOString() : new Date(String(v)).toISOString();

function rowToPost(r: Row): CmsPost {
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    excerpt: String(r.excerpt ?? ""),
    body: String(r.body ?? ""),
    category: String(r.category ?? "news"),
    author: String(r.author ?? ""),
    status: r.status === "published" ? "published" : "draft",
    isFeatured: Boolean(r.is_featured),
    mainImageUrl: r.main_image_url ? String(r.main_image_url) : null,
    mainImageAlt: String(r.main_image_alt ?? ""),
    videoUrl: r.video_url ? String(r.video_url) : null,
    videoFileUrl: r.video_file_url ? String(r.video_file_url) : null,
    gallery: Array.isArray(r.gallery) ? (r.gallery as CmsPost["gallery"]) : [],
    publishedAt: iso(r.published_at),
    createdAt: iso(r.created_at) ?? new Date().toISOString(),
    updatedAt: iso(r.updated_at) ?? new Date().toISOString(),
  };
}

function rowToMedia(r: Row): CmsMedia {
  return {
    id: String(r.id),
    url: String(r.url),
    kind: r.kind === "video" ? "video" : "image",
    alt: String(r.alt ?? ""),
    caption: String(r.caption ?? ""),
    isPublic: Boolean(r.is_public),
    createdAt: iso(r.created_at) ?? new Date().toISOString(),
  };
}

/* ------------------------------------------------------------------ */
/* Local JSON store (development / local verification only)            */
/* ------------------------------------------------------------------ */

const localFile = () => path.join(process.cwd(), ".cms-local.json");
type LocalData = { posts: CmsPost[]; media: CmsMedia[]; seeded: boolean };

async function readLocal(): Promise<LocalData> {
  try {
    const parsed = JSON.parse(await fs.readFile(localFile(), "utf8")) as LocalData;
    if (Array.isArray(parsed.posts) && Array.isArray(parsed.media)) return parsed;
  } catch {
    /* first run */
  }
  const fresh: LocalData = { posts: seedPosts(), media: [], seeded: true };
  await writeLocal(fresh);
  return fresh;
}
async function writeLocal(data: LocalData): Promise<void> {
  await fs.writeFile(localFile(), JSON.stringify(data, null, 2), "utf8");
}

/* ------------------------------------------------------------------ */
/* Public + admin data API                                             */
/* ------------------------------------------------------------------ */

const byNewest = (a: CmsPost, b: CmsPost) =>
  new Date(b.publishedAt || b.createdAt).getTime() -
  new Date(a.publishedAt || a.createdAt).getTime();

async function allPosts(): Promise<CmsPost[]> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `SELECT * FROM cms_posts ORDER BY COALESCE(published_at, created_at) DESC`,
    )) as Row[];
    return rows.map(rowToPost);
  }
  if (localStoreEnabled()) return (await readLocal()).posts.slice().sort(byNewest);
  throw new CmsSetupError(
    "CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.",
  );
}

/** Published posts for public pages; seed fallback, never throws. */
export async function listPublishedPosts(): Promise<CmsPost[]> {
  try {
    return (await allPosts()).filter((p) => p.status === "published");
  } catch (error) {
    if (!(error instanceof CmsSetupError))
      console.warn("CMS post fetch failed; showing seed posts.", error);
    return seedPosts().sort(byNewest);
  }
}

export async function getPublishedPost(slug: string): Promise<CmsPost | null> {
  const posts = await listPublishedPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

/** Every post including drafts — authenticated callers only. */
export async function listAllPosts(): Promise<CmsPost[]> {
  return allPosts();
}

export async function getPostById(id: string): Promise<CmsPost | null> {
  return (await allPosts()).find((p) => p.id === id) ?? null;
}

export async function createPost(post: CmsPost): Promise<CmsPost> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `INSERT INTO cms_posts (id, slug, title, excerpt, body, category, author, status, is_featured, main_image_url, main_image_alt, video_url, video_file_url, gallery, published_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14::jsonb,$15) RETURNING *`,
      [post.id, post.slug, post.title, post.excerpt, post.body, post.category, post.author, post.status, post.isFeatured, post.mainImageUrl, post.mainImageAlt, post.videoUrl, post.videoFileUrl, JSON.stringify(post.gallery), post.publishedAt],
    )) as Row[];
    return rowToPost(rows[0]);
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    data.posts.push(post);
    await writeLocal(data);
    return post;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

export async function updatePost(post: CmsPost): Promise<CmsPost> {
  const updated = { ...post, updatedAt: new Date().toISOString() };
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `UPDATE cms_posts SET slug=$2, title=$3, excerpt=$4, body=$5, category=$6, author=$7,
         status=$8, is_featured=$9, main_image_url=$10, main_image_alt=$11, video_url=$12,
         video_file_url=$13, gallery=$14::jsonb, published_at=$15, updated_at=now()
       WHERE id=$1 RETURNING *`,
      [post.id, post.slug, post.title, post.excerpt, post.body, post.category, post.author, post.status, post.isFeatured, post.mainImageUrl, post.mainImageAlt, post.videoUrl, post.videoFileUrl, JSON.stringify(post.gallery), post.publishedAt],
    )) as Row[];
    if (!rows[0]) throw new Error("Post not found.");
    return rowToPost(rows[0]);
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    const idx = data.posts.findIndex((p) => p.id === post.id);
    if (idx < 0) throw new Error("Post not found.");
    data.posts[idx] = updated;
    await writeLocal(data);
    return updated;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

export async function deletePost(id: string): Promise<boolean> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `DELETE FROM cms_posts WHERE id=$1 RETURNING id`,
      [id],
    )) as Row[];
    return rows.length > 0;
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    const before = data.posts.length;
    data.posts = data.posts.filter((p) => p.id !== id);
    await writeLocal(data);
    return data.posts.length < before;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

export async function listMedia(publicOnly = false): Promise<CmsMedia[]> {
  try {
    let media: CmsMedia[];
    if (hasDatabase()) {
      await ensureSchema();
      const rows = (await sql().query(
        `SELECT * FROM cms_media ORDER BY created_at DESC`,
      )) as Row[];
      media = rows.map(rowToMedia);
    } else if (localStoreEnabled()) {
      media = (await readLocal()).media.slice().reverse();
    } else if (publicOnly) {
      return [];
    } else {
      throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
    }
    return publicOnly ? media.filter((m) => m.isPublic) : media;
  } catch (error) {
    if (publicOnly) {
      console.warn("CMS media fetch failed; gallery shows fallback.", error);
      return [];
    }
    throw error;
  }
}

export async function createMedia(media: CmsMedia): Promise<CmsMedia> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `INSERT INTO cms_media (id, url, kind, alt, caption, is_public) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [media.id, media.url, media.kind, media.alt, media.caption, media.isPublic],
    )) as Row[];
    return rowToMedia(rows[0]);
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    data.media.push(media);
    await writeLocal(data);
    return media;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

export async function updateMedia(media: CmsMedia): Promise<CmsMedia> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `UPDATE cms_media SET url=$2, kind=$3, alt=$4, caption=$5, is_public=$6 WHERE id=$1 RETURNING *`,
      [media.id, media.url, media.kind, media.alt, media.caption, media.isPublic],
    )) as Row[];
    if (!rows[0]) throw new Error("Media not found.");
    return rowToMedia(rows[0]);
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    const idx = data.media.findIndex((m) => m.id === media.id);
    if (idx < 0) throw new Error("Media not found.");
    data.media[idx] = media;
    await writeLocal(data);
    return media;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

export async function deleteMedia(id: string): Promise<CmsMedia | null> {
  if (hasDatabase()) {
    await ensureSchema();
    const rows = (await sql().query(
      `DELETE FROM cms_media WHERE id=$1 RETURNING *`,
      [id],
    )) as Row[];
    return rows[0] ? rowToMedia(rows[0]) : null;
  }
  if (localStoreEnabled()) {
    const data = await readLocal();
    const found = data.media.find((m) => m.id === id) ?? null;
    data.media = data.media.filter((m) => m.id !== id);
    await writeLocal(data);
    return found;
  }
  throw new CmsSetupError("CMS database is not set up yet (DATABASE_URL missing). See docs/cms.md.");
}

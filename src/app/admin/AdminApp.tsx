"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { upload } from "@vercel/blob/client";

/* ------------------------------------------------------------------ types */

export type Category =
  | "outreach"
  | "education"
  | "widows"
  | "news"
  | "partnerships";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "outreach", label: "Community Outreach" },
  { value: "education", label: "Education & Youth" },
  { value: "widows", label: "Widow Support" },
  { value: "news", label: "Foundation News" },
  { value: "partnerships", label: "Partnerships" },
];

export interface GalleryItem {
  url: string;
  alt: string;
  caption: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string;
  author: string | null;
  status: "draft" | "published";
  isFeatured: boolean;
  mainImageUrl: string | null;
  mainImageAlt: string | null;
  videoUrl: string | null;
  videoFileUrl: string | null;
  gallery: GalleryItem[];
  publishedAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface MediaItem {
  id: string;
  url: string;
  kind: "image" | "video";
  alt: string;
  caption: string;
  isPublic: boolean;
  createdAt: string | null;
}

/** Alias matching the API contract's name for a media record. */
export type Media = MediaItem;

export interface CmsStatus {
  database: boolean;
  blob: boolean;
  localStore: boolean;
  setupRequired: string[];
}

interface EditorState {
  id: string | null;
  title: string;
  slug: string;
  category: string;
  author: string;
  excerpt: string;
  body: string;
  mainImageUrl: string;
  mainImageAlt: string;
  videoUrl: string;
  videoFileUrl: string;
  gallery: GalleryItem[];
  isFeatured: boolean;
  /** datetime-local value, "" when unset. */
  publishedAt: string;
  status: "draft" | "published";
}

type PickerTarget =
  | { type: "main" }
  | { type: "videoFile" }
  | { type: "gallery"; index: number };

interface Toast {
  kind: "success" | "error";
  message: string;
}

/* ---------------------------------------------------------------- helpers */

const MUTATION_HEADERS = { "x-cms-request": "1" } as const;
const SERVER_UPLOAD_LIMIT = 4 * 1024 * 1024;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function errorFromPayload(payload: unknown, fallback: string): string {
  if (isRecord(payload) && typeof payload.error === "string" && payload.error.trim()) {
    return payload.error;
  }
  return fallback;
}

/**
 * Same-origin JSON fetch. Mutations always carry the x-cms-request header.
 * Throws an Error whose message is the API's own {error} text when present,
 * so setup/write failures are shown plainly rather than hidden.
 */
async function apiJson(
  url: string,
  init?: { method?: string; body?: unknown },
): Promise<unknown> {
  const method = init?.method ?? "GET";
  const isMutation = method !== "GET";
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        ...(isMutation ? MUTATION_HEADERS : {}),
        ...(init?.body !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
      },
      body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
    });
  } catch {
    throw new Error(
      "Could not reach the CMS service. Check your connection and try again.",
    );
  }
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      errorFromPayload(
        payload,
        `Request failed (${response.status}). Please try again.`,
      ),
    );
  }
  return payload;
}

function parseGallery(value: unknown): GalleryItem[] {
  if (!Array.isArray(value)) return [];
  const items: GalleryItem[] = [];
  for (const entry of value) {
    if (isRecord(entry) && typeof entry.url === "string" && entry.url.trim()) {
      items.push({
        url: entry.url,
        alt: asString(entry.alt),
        caption: asString(entry.caption),
      });
    }
  }
  return items;
}

function parsePost(value: unknown): Post | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  return {
    id: value.id,
    slug: asString(value.slug),
    title: asString(value.title),
    excerpt: asNullableString(value.excerpt),
    body: asString(value.body),
    category: asString(value.category) || "news",
    author: asNullableString(value.author),
    status: value.status === "published" ? "published" : "draft",
    isFeatured: value.isFeatured === true,
    mainImageUrl: asNullableString(value.mainImageUrl),
    mainImageAlt: asNullableString(value.mainImageAlt),
    videoUrl: asNullableString(value.videoUrl),
    videoFileUrl: asNullableString(value.videoFileUrl),
    gallery: parseGallery(value.gallery),
    publishedAt: asNullableString(value.publishedAt),
    createdAt: asNullableString(value.createdAt),
    updatedAt: asNullableString(value.updatedAt),
  };
}

function guessKindFromUrl(url: string): "image" | "video" {
  return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(url) ? "video" : "image";
}

function parseMedia(value: unknown): MediaItem | null {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  const url = asString(value.url);
  if (!url) return null;
  return {
    id: value.id,
    url,
    kind:
      value.kind === "video" || value.kind === "image"
        ? value.kind
        : guessKindFromUrl(url),
    alt: asString(value.alt),
    caption: asString(value.caption),
    isPublic: value.isPublic === true,
    createdAt: asNullableString(value.createdAt),
  };
}

function parseStatus(value: unknown): CmsStatus {
  const record = isRecord(value) ? value : {};
  return {
    database: record.database === true,
    blob: record.blob === true,
    localStore: record.localStore === true,
    setupRequired: Array.isArray(record.setupRequired)
      ? record.setupRequired.filter(
          (entry): entry is string => typeof entry === "string" && !!entry.trim(),
        )
      : [],
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function categoryLabel(value: string): string {
  return CATEGORIES.find((category) => category.value === value)?.label ?? value;
}

function formatDate(iso: string | null): string {
  if (!iso) return "No date set";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** ISO string -> value for <input type="datetime-local"> in local time. */
function toDatetimeLocal(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (part: number) => String(part).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

function fromDatetimeLocal(value: string): string | null {
  if (!value.trim()) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function emptyEditor(): EditorState {
  return {
    id: null,
    title: "",
    slug: "",
    category: "news",
    author: "",
    excerpt: "",
    body: "",
    mainImageUrl: "",
    mainImageAlt: "",
    videoUrl: "",
    videoFileUrl: "",
    gallery: [],
    isFeatured: false,
    publishedAt: "",
    status: "draft",
  };
}

function editorFromPost(post: Post): EditorState {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    category: post.category,
    author: post.author ?? "",
    excerpt: post.excerpt ?? "",
    body: post.body,
    mainImageUrl: post.mainImageUrl ?? "",
    mainImageAlt: post.mainImageAlt ?? "",
    videoUrl: post.videoUrl ?? "",
    videoFileUrl: post.videoFileUrl ?? "",
    gallery: post.gallery.map((item) => ({ ...item })),
    isFeatured: post.isFeatured,
    publishedAt: toDatetimeLocal(post.publishedAt),
    status: post.status,
  };
}

/* ------------------------------------------------------------ shared styles */

const inputClass =
  "w-full min-w-0 min-h-[52px] rounded-xl border border-border-base bg-surface px-4 py-3 text-base text-text-main placeholder:text-text-muted/70 outline-none transition-colors focus:border-[#d0992c]";
const labelClass = "mb-2 block text-sm font-bold text-text-main";
const helpClass = "mt-2 break-words text-sm leading-relaxed text-text-muted";
const primaryBtn =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d0992c] px-5 py-2 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white disabled:cursor-not-allowed disabled:opacity-60";
const secondaryBtn =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-base bg-surface px-5 py-2 text-base font-bold text-[#241038] transition-colors hover:border-[#d0992c] hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-60 dark:text-[#f7f4fc]";
const smallBtn =
  "inline-flex min-h-[48px] items-center justify-center rounded-full border border-border-base bg-surface px-4 py-2 text-sm font-bold text-[#241038] transition-colors hover:border-[#d0992c] hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-60 dark:text-[#f7f4fc]";
const dangerBtn =
  "inline-flex min-h-[48px] items-center justify-center rounded-full border border-red-300 bg-surface px-4 py-2 text-sm font-bold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/40";
const uploadLabelClass =
  "inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-border-base bg-surface px-4 py-2 text-sm font-bold text-[#241038] transition-colors hover:border-[#d0992c] hover:bg-surface-alt focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#d0992c] dark:text-[#f7f4fc]";
const cardClass =
  "min-w-0 rounded-2xl border border-border-base bg-surface p-4 shadow-[0_10px_28px_rgba(36,16,56,0.07)] sm:p-5";


/* -------------------------------------------------------------- media card */

function MediaCard({
  item,
  busy,
  copied,
  onSaveDetails,
  onTogglePublic,
  onDelete,
  onCopy,
}: {
  item: MediaItem;
  busy: boolean;
  copied: boolean;
  onSaveDetails: (item: MediaItem, alt: string, caption: string) => void;
  onTogglePublic: (item: MediaItem) => void;
  onDelete: (item: MediaItem) => void;
  onCopy: (item: MediaItem) => void;
}) {
  const [alt, setAlt] = useState(item.alt);
  const [caption, setCaption] = useState(item.caption);
  const dirty = alt !== item.alt || caption !== item.caption;

  return (
    <article className={`${cardClass} flex flex-col gap-4`}>
      <div className="min-w-0 overflow-hidden rounded-xl bg-[#f3ecfb] dark:bg-[#110820]">
        {item.kind === "video" ? (
          <video
            src={item.url}
            controls
            preload="metadata"
            className="aspect-video w-full min-w-0 bg-black object-contain"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.url}
            alt={item.alt || "Uploaded picture"}
            loading="lazy"
            className="aspect-video w-full min-w-0 object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#f3ecfb] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#241038] dark:bg-[#2b184a] dark:text-[#f3c86a]">
          {item.kind === "video" ? "Video" : "Picture"}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${
            item.isPublic
              ? "bg-[#d0992c] text-[#241038]"
              : "bg-surface-alt text-text-muted"
          }`}
        >
          {item.isPublic ? "In public gallery" : "Not in gallery"}
        </span>
        <span className="text-sm text-text-muted">
          {formatDate(item.createdAt)}
        </span>
      </div>

      <p className="min-w-0 break-all text-sm text-text-muted">{item.url}</p>

      <div className="min-w-0">
        <label htmlFor={`media-alt-${item.id}`} className={labelClass}>
          Alt text (describes the {item.kind === "video" ? "video" : "picture"})
        </label>
        <input
          id={`media-alt-${item.id}`}
          type="text"
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
          placeholder="e.g. Volunteers packing food parcels"
          className={inputClass}
        />
      </div>

      <div className="min-w-0">
        <label htmlFor={`media-caption-${item.id}`} className={labelClass}>
          Caption
        </label>
        <input
          id={`media-caption-${item.id}`}
          type="text"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Shown under the picture or video"
          className={inputClass}
        />
      </div>

      <div className="mt-auto flex min-w-0 flex-wrap gap-2">
        <button
          type="button"
          disabled={busy || !dirty}
          onClick={() => onSaveDetails(item, alt, caption)}
          className={smallBtn}
        >
          {busy ? "Working…" : "Save details"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onTogglePublic(item)}
          aria-pressed={item.isPublic}
          className={smallBtn}
        >
          {item.isPublic ? "Remove from gallery" : "Show in gallery"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onCopy(item)}
          className={smallBtn}
        >
          {copied ? "URL copied" : "Copy URL"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(item)}
          className={dangerBtn}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------- admin */

export function AdminApp({ email }: { email: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<"stories" | "media">("stories");
  const [status, setStatus] = useState<CmsStatus | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [editor, setEditor] = useState<EditorState | null>(null);
  const [savingAs, setSavingAs] = useState<"draft" | "published" | null>(null);
  const [picker, setPicker] = useState<PickerTarget | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Media-tab forms
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadFileKey, setUploadFileKey] = useState(0);
  const [uploadAlt, setUploadAlt] = useState("");
  const [uploadCaption, setUploadCaption] = useState("");
  const [uploadPublic, setUploadPublic] = useState(true);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [registerUrl, setRegisterUrl] = useState("");
  const [registerKind, setRegisterKind] = useState<"image" | "video">("image");
  const [registerAlt, setRegisterAlt] = useState("");
  const [registerCaption, setRegisterCaption] = useState("");
  const [registerPublic, setRegisterPublic] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const showToast = useCallback((kind: Toast["kind"], message: string) => {
    setToast({ kind, message });
  }, []);

  const loadAll = useCallback(async (): Promise<string | null> => {
    const errors: string[] = [];
    const [statusResult, postsResult, mediaResult] = await Promise.allSettled([
      apiJson("/api/cms/status/"),
      apiJson("/api/cms/posts/"),
      apiJson("/api/cms/media/"),
    ]);
    if (statusResult.status === "fulfilled") {
      setStatus(parseStatus(statusResult.value));
    } else {
      errors.push(
        statusResult.reason instanceof Error
          ? statusResult.reason.message
          : "Could not load CMS status.",
      );
    }
    if (postsResult.status === "fulfilled") {
      const list =
        isRecord(postsResult.value) && Array.isArray(postsResult.value.posts)
          ? postsResult.value.posts
          : [];
      setPosts(
        list
          .map(parsePost)
          .filter((post): post is Post => post !== null),
      );
    } else {
      errors.push(
        postsResult.reason instanceof Error
          ? postsResult.reason.message
          : "Could not load stories.",
      );
    }
    if (mediaResult.status === "fulfilled") {
      const list =
        isRecord(mediaResult.value) && Array.isArray(mediaResult.value.media)
          ? mediaResult.value.media
          : [];
      setMedia(
        list
          .map(parseMedia)
          .filter((item): item is MediaItem => item !== null),
      );
    } else {
      errors.push(
        mediaResult.reason instanceof Error
          ? mediaResult.reason.message
          : "Could not load pictures and videos.",
      );
    }
    const message = errors.length ? errors.join(" ") : null;
    setLoadError(message);
    return message;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await loadAll();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [loadAll]);

  /* ------------------------------------------------------------- uploads */

  const uploadAndRegister = useCallback(
    async (
      file: File,
      details: { alt: string; caption: string; isPublic: boolean },
    ): Promise<MediaItem> => {
      const kind: "image" | "video" = file.type.startsWith("video/")
        ? "video"
        : "image";
      try {
        let created: MediaItem | null = null;
        if (status?.blob) {
          const blob = await upload(`cms/${Date.now()}-${file.name}`, file, {
            access: "public",
            handleUploadUrl: "/api/cms/media/upload-token/",
          });
          const payload = await apiJson("/api/cms/media/", {
            method: "POST",
            body: {
              url: blob.url,
              kind,
              alt: details.alt,
              caption: details.caption,
              isPublic: details.isPublic,
            },
          });
          created = isRecord(payload) ? parseMedia(payload.media) : null;
        } else {
          if (file.size > SERVER_UPLOAD_LIMIT) {
            throw new Error(
              `“${file.name}” is ${formatFileSize(file.size)}, over the 4 MB upload limit. ` +
                "Use a smaller or compressed file, or for video paste a YouTube/Vimeo link instead.",
            );
          }
          const formData = new FormData();
          formData.append("file", file);
          formData.append("alt", details.alt);
          formData.append("caption", details.caption);
          formData.append("isPublic", String(details.isPublic));
          let response: Response;
          try {
            response = await fetch("/api/cms/media/upload/", {
              method: "POST",
              headers: { ...MUTATION_HEADERS },
              body: formData,
            });
          } catch {
            throw new Error(
              "Could not reach the upload service. Check your connection and try again.",
            );
          }
          const payload: unknown = await response.json().catch(() => null);
          if (!response.ok) {
            throw new Error(
              errorFromPayload(
                payload,
                `Upload failed (${response.status}). Please try again.`,
              ),
            );
          }
          created = isRecord(payload) ? parseMedia(payload.media) : null;
        }
        if (!created) {
          throw new Error("The upload finished but the CMS returned no media record.");
        }
        const saved = created;
        setMedia((previous) => [
          saved,
          ...previous.filter((item) => item.id !== saved.id),
        ]);
        return saved;
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Upload failed.";
        if (/too large|413|payload|exceed|size limit/i.test(message)) {
          throw new Error(
            `${message} Try a smaller or compressed file, or for video paste a YouTube/Vimeo link instead.`,
          );
        }
        throw new Error(message);
      }
    },
    [status?.blob],
  );

  /* ------------------------------------------------------------ sign out */

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await apiJson("/api/cms/auth/logout/", { method: "POST", body: {} });
      router.refresh();
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Sign-out failed.",
      );
      setSigningOut(false);
    }
  }

  /* --------------------------------------------------------- story actions */

  async function handleTogglePublish(post: Post) {
    const nextStatus = post.status === "published" ? "draft" : "published";
    setBusyId(post.id);
    try {
      await apiJson(`/api/cms/posts/${encodeURIComponent(post.id)}/`, {
        method: "PATCH",
        body: { status: nextStatus },
      });
      await loadAll();
      showToast(
        "success",
        nextStatus === "published"
          ? `“${post.title || "Untitled story"}” is now published.`
          : `“${post.title || "Untitled story"}” is back to draft.`,
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not update the story.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeletePost(post: Post) {
    const confirmed = window.confirm(
      `Delete “${post.title || "Untitled story"}”? This cannot be undone.`,
    );
    if (!confirmed) return;
    setBusyId(post.id);
    try {
      await apiJson(`/api/cms/posts/${encodeURIComponent(post.id)}/`, {
        method: "DELETE",
      });
      if (editor?.id === post.id) setEditor(null);
      await loadAll();
      showToast("success", "Story deleted.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not delete the story.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveStory(
    event: FormEvent<HTMLFormElement>,
    asStatus: "draft" | "published",
  ) {
    event.preventDefault();
    if (!editor || savingAs) return;
    const title = editor.title.trim();
    if (!title) {
      showToast("error", "Give the story a title before saving.");
      return;
    }
    const slug = slugify(editor.slug.trim() || title);
    if (!slug) {
      showToast(
        "error",
        "The web address (slug) could not be made from that title. Type one using letters and hyphens.",
      );
      return;
    }
    const fields = {
      title,
      slug,
      excerpt: editor.excerpt.trim() || null,
      body: editor.body,
      category: editor.category,
      author: editor.author.trim() || null,
      status: asStatus,
      isFeatured: editor.isFeatured,
      mainImageUrl: editor.mainImageUrl.trim() || null,
      mainImageAlt: editor.mainImageAlt.trim() || null,
      videoUrl: editor.videoUrl.trim() || null,
      videoFileUrl: editor.videoFileUrl.trim() || null,
      gallery: editor.gallery
        .filter((item) => item.url.trim())
        .map((item) => ({
          url: item.url.trim(),
          alt: item.alt.trim(),
          caption: item.caption.trim(),
        })),
      publishedAt: fromDatetimeLocal(editor.publishedAt),
    };
    setSavingAs(asStatus);
    try {
      if (editor.id) {
        await apiJson(`/api/cms/posts/${encodeURIComponent(editor.id)}/`, {
          method: "PATCH",
          body: fields,
        });
      } else {
        await apiJson("/api/cms/posts/", { method: "POST", body: fields });
      }
      setEditor(null);
      setPicker(null);
      const refreshError = await loadAll();
      showToast(
        refreshError ? "error" : "success",
        refreshError
          ? `Story saved, but the list could not refresh: ${refreshError}`
          : asStatus === "published"
            ? `“${title}” published.`
            : `“${title}” saved as a draft.`,
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error
          ? error.message
          : "Could not save the story. Your text is still in the form.",
      );
    } finally {
      setSavingAs(null);
    }
  }

  /* --------------------------------------------------- editor media helpers */

  function patchEditor(patch: Partial<EditorState>) {
    setEditor((previous) => (previous ? { ...previous, ...patch } : previous));
  }

  function patchGallery(index: number, patch: Partial<GalleryItem>) {
    setEditor((previous) =>
      previous
        ? {
            ...previous,
            gallery: previous.gallery.map((item, itemIndex) =>
              itemIndex === index ? { ...item, ...patch } : item,
            ),
          }
        : previous,
    );
  }

  async function handleEditorUpload(
    event: ChangeEvent<HTMLInputElement>,
    field: string,
    apply: (item: MediaItem) => void,
    alt: string,
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploadingField(field);
    try {
      const item = await uploadAndRegister(file, {
        alt,
        caption: "",
        isPublic: false,
      });
      apply(item);
      showToast("success", `Uploaded “${file.name}”.`);
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Upload failed.",
      );
    } finally {
      setUploadingField(null);
    }
  }

  function handlePickMedia(item: MediaItem) {
    if (!picker) return;
    if (picker.type === "main") {
      patchEditor({
        mainImageUrl: item.url,
        mainImageAlt: editor?.mainImageAlt.trim() ? editor.mainImageAlt : item.alt,
      });
    } else if (picker.type === "videoFile") {
      patchEditor({ videoFileUrl: item.url });
    } else {
      const existing = editor?.gallery[picker.index];
      patchGallery(picker.index, {
        url: item.url,
        alt: existing?.alt.trim() ? existing.alt : item.alt,
        caption: existing?.caption.trim() ? existing.caption : item.caption,
      });
    }
    setPicker(null);
    showToast("success", "Media added to the story. Save to keep it.");
  }


  /* ---------------------------------------------------------- media actions */

  async function handleMediaUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploadingMedia) return;
    if (!uploadFile) {
      showToast("error", "Choose a picture or video file first.");
      return;
    }
    setUploadingMedia(true);
    try {
      const item = await uploadAndRegister(uploadFile, {
        alt: uploadAlt.trim(),
        caption: uploadCaption.trim(),
        isPublic: uploadPublic,
      });
      setUploadFile(null);
      setUploadFileKey((key) => key + 1);
      setUploadAlt("");
      setUploadCaption("");
      showToast(
        "success",
        item.kind === "video" ? "Video uploaded." : "Picture uploaded.",
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Upload failed.",
      );
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleRegisterByUrl(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (registering) return;
    const url = registerUrl.trim();
    if (!url) {
      showToast("error", "Paste the picture or video URL first.");
      return;
    }
    setRegistering(true);
    try {
      const payload = await apiJson("/api/cms/media/", {
        method: "POST",
        body: {
          url,
          kind: registerKind,
          alt: registerAlt.trim(),
          caption: registerCaption.trim(),
          isPublic: registerPublic,
        },
      });
      const created = isRecord(payload) ? parseMedia(payload.media) : null;
      if (created) {
        setMedia((previous) => [
          created,
          ...previous.filter((item) => item.id !== created.id),
        ]);
      } else {
        await loadAll();
      }
      setRegisterUrl("");
      setRegisterAlt("");
      setRegisterCaption("");
      showToast("success", "Media added from URL.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not add that URL.",
      );
    } finally {
      setRegistering(false);
    }
  }

  async function handleSaveMediaDetails(
    item: MediaItem,
    alt: string,
    caption: string,
  ) {
    setBusyId(item.id);
    try {
      await apiJson(`/api/cms/media/${encodeURIComponent(item.id)}/`, {
        method: "PATCH",
        body: { alt: alt.trim(), caption: caption.trim() },
      });
      await loadAll();
      showToast("success", "Alt text and caption saved.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not save those details.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleMediaPublic(item: MediaItem) {
    setBusyId(item.id);
    try {
      await apiJson(`/api/cms/media/${encodeURIComponent(item.id)}/`, {
        method: "PATCH",
        body: { isPublic: !item.isPublic },
      });
      await loadAll();
      showToast(
        "success",
        item.isPublic
          ? "Removed from the public gallery."
          : "Now showing in the public gallery.",
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not update the gallery setting.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteMedia(item: MediaItem) {
    const confirmed = window.confirm(
      `Delete this ${item.kind === "video" ? "video" : "picture"}? Stories already using its URL will lose it. This cannot be undone.`,
    );
    if (!confirmed) return;
    setBusyId(item.id);
    try {
      await apiJson(`/api/cms/media/${encodeURIComponent(item.id)}/`, {
        method: "DELETE",
      });
      await loadAll();
      showToast("success", "Media deleted.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Could not delete that media.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleCopyMediaUrl(item: MediaItem) {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      showToast("success", "URL copied. Paste it wherever you need it.");
    } catch {
      showToast("error", `Copy this URL manually: ${item.url}`);
    }
  }

  /* ---------------------------------------------------------------- render */

  const pickerItems =
    picker?.type === "videoFile"
      ? media.filter((item) => item.kind === "video")
      : media.filter((item) => item.kind === "image");

  return (
    <div className="min-h-svh w-full min-w-0 bg-[#fbf9fd] text-[#1a1520] dark:bg-[#0c0617] dark:text-[#f7f4fc]">
      <header className="sticky top-0 z-40 w-full min-w-0 bg-[#241038] text-white shadow-[0_10px_28px_rgba(36,16,56,0.25)]">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-eagle.png"
              alt=""
              width={48}
              height={41}
              className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-0.5"
            />
            <div className="min-w-0">
              <p className="break-words text-lg font-extrabold leading-tight">
                Luciana-Rev CMS
              </p>
              <p className="min-w-0 break-all text-sm text-[#d9cdee]">{email}</p>
            </div>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#46306e] px-4 py-2 text-sm font-bold text-white transition-colors hover:border-[#d0992c] hover:text-[#f3c86a]"
            >
              View site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#d0992c] px-4 py-2 text-sm font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        {status && status.setupRequired.length > 0 ? (
          <section
            aria-label="Setup still required"
            className="mb-6 min-w-0 rounded-2xl border border-[#d0992c] bg-[#fef5e1] p-4 text-[#241038] dark:bg-[#2a1c05] dark:text-[#fde6b3] sm:p-5"
          >
            <h2 className="break-words text-lg font-extrabold">
              Setup still required
            </h2>
            <p className="mt-1 break-words text-base leading-relaxed">
              The CMS is not fully connected yet, so saving may fail until
              these are sorted:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              {status.setupRequired.map((item) => (
                <li key={item} className="min-w-0 break-words text-base">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div aria-live="polite" className="sticky top-24 z-30 min-w-0">
          {toast ? (
            <div
              role={toast.kind === "error" ? "alert" : "status"}
              className={`mb-6 flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 ${
                toast.kind === "error"
                  ? "border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                  : "border-[#d0992c] bg-[#f3ecfb] text-[#241038] dark:bg-[#160c28] dark:text-[#f3c86a]"
              }`}
            >
              <p className="min-w-0 flex-1 break-words text-base font-semibold">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss message"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-current px-4 py-2 text-sm font-bold"
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>

        {loadError && !loading ? (
          <div className="mb-6 flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
            <p className="min-w-0 flex-1 break-words text-base font-semibold">
              Some CMS data could not load: {loadError}
            </p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                void loadAll().finally(() => setLoading(false));
              }}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-current px-4 py-2 text-sm font-bold"
            >
              Try again
            </button>
          </div>
        ) : null}

        <div
          role="tablist"
          aria-label="CMS sections"
          className="mb-6 flex min-w-0 flex-wrap gap-2 border-b border-border-base"
        >
          {(
            [
              { value: "stories", label: "Stories" },
              { value: "media", label: "Pictures & Videos" },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={tab === item.value}
              onClick={() => setTab(item.value)}
              className={`inline-flex min-h-[48px] items-center justify-center border-b-4 px-4 py-2 text-base font-extrabold transition-colors ${
                tab === item.value
                  ? "border-[#d0992c] text-[#241038] dark:text-[#f7f4fc]"
                  : "border-transparent text-text-muted hover:text-[#241038] dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p aria-live="polite" className="break-words py-10 text-center text-base text-text-muted">
            Loading stories, pictures and videos…
          </p>
        ) : tab === "stories" ? (
          editor ? (
            renderEditor()
          ) : (
            <section aria-label="Stories" className="min-w-0">
              <div className="mb-5 flex min-w-0 flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="break-words text-2xl font-extrabold text-[#241038] dark:text-[#f7f4fc]">
                    Stories
                  </h2>
                  <p className="mt-1 break-words text-base text-text-muted">
                    {posts.length === 0
                      ? "No stories yet."
                      : `${posts.length} ${posts.length === 1 ? "story" : "stories"} in the CMS.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditor(emptyEditor());
                    setPicker(null);
                  }}
                  className={primaryBtn}
                >
                  New story
                </button>
              </div>

              {posts.length === 0 ? (
                <div className={`${cardClass} py-10 text-center`}>
                  <p className="break-words text-lg font-bold text-[#241038] dark:text-[#f7f4fc]">
                    No stories yet
                  </p>
                  <p className="mx-auto mt-2 max-w-md break-words text-base text-text-muted">
                    Write the first story about the foundation&apos;s work.
                    You can save it as a draft and publish when it is ready.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEditor(emptyEditor())}
                    className={`${primaryBtn} mt-5`}
                  >
                    Write a story
                  </button>
                </div>
              ) : (
                <ul className="grid min-w-0 grid-cols-1 gap-4">
                  {posts.map((post) => (
                    <li key={post.id} className={cardClass}>
                      <div className="flex min-w-0 flex-wrap items-start gap-4">
                        {post.mainImageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={post.mainImageUrl}
                            alt={post.mainImageAlt || ""}
                            loading="lazy"
                            className="h-24 w-full min-w-0 shrink-0 rounded-xl object-cover sm:w-36"
                          />
                        ) : null}
                        <div className="min-w-0 flex-1">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${
                                post.status === "published"
                                  ? "bg-[#d0992c] text-[#241038]"
                                  : "bg-[#f3ecfb] text-[#241038] dark:bg-[#2b184a] dark:text-[#d9cdee]"
                              }`}
                            >
                              {post.status === "published" ? "Published" : "Draft"}
                            </span>
                            {post.isFeatured ? (
                              <span className="rounded-full bg-[#241038] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#f3c86a]">
                                Featured
                              </span>
                            ) : null}
                            <span className="break-words text-sm font-semibold text-text-muted">
                              {categoryLabel(post.category)}
                            </span>
                            <span className="break-words text-sm text-text-muted">
                              {post.status === "published"
                                ? `Published ${formatDate(post.publishedAt ?? post.createdAt)}`
                                : `Created ${formatDate(post.createdAt)}`}
                            </span>
                          </div>
                          <h3 className="mt-2 break-words text-xl font-extrabold text-[#241038] dark:text-[#f7f4fc]">
                            {post.title || "Untitled story"}
                          </h3>
                          {post.excerpt ? (
                            <p className="mt-1 break-words text-base leading-relaxed text-text-muted">
                              {post.excerpt}
                            </p>
                          ) : null}
                          <p className="mt-1 min-w-0 break-all text-sm text-text-muted">
                            /{post.slug}
                            {post.author ? ` · by ${post.author}` : ""}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 flex min-w-0 flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => {
                            setEditor(editorFromPost(post));
                            setPicker(null);
                          }}
                          className={smallBtn}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => void handleTogglePublish(post)}
                          className={smallBtn}
                        >
                          {busyId === post.id
                            ? "Working…"
                            : post.status === "published"
                              ? "Unpublish"
                              : "Publish"}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => void handleDeletePost(post)}
                          className={dangerBtn}
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        ) : (
          renderMediaTab()
        )}
      </main>
    </div>
  );


  /* ------------------------------------------------------------ editor view */

  function renderPicker() {
    if (!picker) return null;
    const wantsVideo = picker.type === "videoFile";
    return (
      <section
        aria-label={wantsVideo ? "Choose a video" : "Choose a picture"}
        className="min-w-0 rounded-2xl border border-[#d0992c] bg-[#f3ecfb] p-4 dark:bg-[#160c28]"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h3 className="min-w-0 flex-1 break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
            {wantsVideo ? "Choose a video" : "Choose a picture"}
          </h3>
          <button
            type="button"
            onClick={() => setPicker(null)}
            className={smallBtn}
          >
            Close
          </button>
        </div>
        {pickerItems.length === 0 ? (
          <div className="mt-3 min-w-0">
            <p className="break-words text-base text-text-muted">
              No {wantsVideo ? "videos" : "pictures"} in the library yet.
              Upload one here with the upload button, or add media first in
              Pictures &amp; Videos — your story text stays as it is.
            </p>
            <button
              type="button"
              onClick={() => setTab("media")}
              className={`${smallBtn} mt-3`}
            >
              Go to Pictures &amp; Videos
            </button>
          </div>
        ) : (
          <ul className="mt-4 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pickerItems.map((item) => (
              <li key={item.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => handlePickMedia(item)}
                  className="block min-h-[48px] w-full min-w-0 overflow-hidden rounded-xl border border-border-base bg-surface text-left transition-colors hover:border-[#d0992c]"
                >
                  {item.kind === "video" ? (
                    <video
                      src={item.url}
                      preload="metadata"
                      muted
                      className="aspect-video w-full min-w-0 bg-black object-contain"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.url}
                      alt={item.alt || "Library picture"}
                      loading="lazy"
                      className="aspect-video w-full min-w-0 object-cover"
                    />
                  )}
                  <span className="block min-w-0 break-words px-3 py-2 text-sm font-semibold text-text-main">
                    {item.caption || item.alt || item.url}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  function renderEditor() {
    if (!editor) return null;
    const knownCategory = CATEGORIES.some(
      (category) => category.value === editor.category,
    );
    return (
      <section aria-label={editor.id ? "Edit story" : "New story"} className="min-w-0">
        <div className="mb-5 flex min-w-0 flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="break-words text-2xl font-extrabold text-[#241038] dark:text-[#f7f4fc]">
              {editor.id ? "Edit story" : "New story"}
            </h2>
            <p className="mt-1 break-words text-base text-text-muted">
              Currently {editor.status === "published" ? "published" : "a draft"}.
              Save as a draft to keep working, or publish when it is ready.
            </p>
          </div>
          <button
            type="button"
            disabled={savingAs !== null}
            onClick={() => {
              setEditor(null);
              setPicker(null);
            }}
            className={secondaryBtn}
          >
            Cancel
          </button>
        </div>

        <form
          className="grid min-w-0 grid-cols-1 gap-6"
          onSubmit={(event) => {
            const submitter = (event.nativeEvent as SubmitEvent).submitter;
            const value = submitter?.getAttribute("value");
            const asStatus =
              value === "published" || value === "draft"
                ? value
                : editor.status;
            void handleSaveStory(event, asStatus);
          }}
        >
          <div className={`${cardClass} grid min-w-0 grid-cols-1 gap-5`}>
            <div className="min-w-0">
              <label htmlFor="story-title" className={labelClass}>
                Title
              </label>
              <input
                id="story-title"
                type="text"
                required
                value={editor.title}
                onChange={(event) => patchEditor({ title: event.target.value })}
                placeholder="e.g. Food parcels reach 200 families in Benin City"
                className={inputClass}
              />
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="story-slug" className={labelClass}>
                  Web address (slug)
                </label>
                <input
                  id="story-slug"
                  type="text"
                  value={editor.slug}
                  onChange={(event) => patchEditor({ slug: event.target.value })}
                  placeholder={
                    editor.title.trim()
                      ? slugify(editor.title)
                      : "Made from the title if left blank"
                  }
                  className={inputClass}
                />
                <p className={helpClass}>
                  Leave blank and it is made from the title. Letters, numbers
                  and hyphens only.
                </p>
              </div>
              <div className="min-w-0">
                <label htmlFor="story-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="story-category"
                  value={editor.category}
                  onChange={(event) =>
                    patchEditor({ category: event.target.value })
                  }
                  className={inputClass}
                >
                  {!knownCategory ? (
                    <option value={editor.category}>{editor.category}</option>
                  ) : null}
                  {CATEGORIES.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <label htmlFor="story-author" className={labelClass}>
                  Author
                </label>
                <input
                  id="story-author"
                  type="text"
                  value={editor.author}
                  onChange={(event) => patchEditor({ author: event.target.value })}
                  placeholder="e.g. Luciana-Rev Media Team"
                  className={inputClass}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="story-published-at" className={labelClass}>
                  Published date (optional)
                </label>
                <input
                  id="story-published-at"
                  type="datetime-local"
                  value={editor.publishedAt}
                  onChange={(event) =>
                    patchEditor({ publishedAt: event.target.value })
                  }
                  className={inputClass}
                />
                <p className={helpClass}>
                  Leave blank to use the time you publish.
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor="story-excerpt" className={labelClass}>
                Short summary (excerpt)
              </label>
              <textarea
                id="story-excerpt"
                rows={3}
                value={editor.excerpt}
                onChange={(event) => patchEditor({ excerpt: event.target.value })}
                placeholder="One or two sentences shown in story lists and search results."
                className={`${inputClass} leading-relaxed`}
              />
            </div>

            <label
              htmlFor="story-featured"
              className="flex min-h-[48px] min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-border-base bg-surface-alt px-4 py-3"
            >
              <input
                id="story-featured"
                type="checkbox"
                checked={editor.isFeatured}
                onChange={(event) =>
                  patchEditor({ isFeatured: event.target.checked })
                }
                className="h-6 w-6 shrink-0 accent-[#d0992c]"
              />
              <span className="min-w-0 break-words text-base font-bold text-text-main">
                Featured story
                <span className="block text-sm font-medium text-text-muted">
                  Highlight this story where featured stories are shown.
                </span>
              </span>
            </label>
          </div>

          <div className={`${cardClass} grid min-w-0 grid-cols-1 gap-5`}>
            <div className="min-w-0">
              <label htmlFor="story-body" className={labelClass}>
                Story text
              </label>
              <textarea
                id="story-body"
                rows={16}
                value={editor.body}
                onChange={(event) => patchEditor({ body: event.target.value })}
                placeholder="Write the story here…"
                className={`${inputClass} leading-relaxed`}
              />
            </div>
            <div className="min-w-0 rounded-xl bg-[#f3ecfb] p-4 dark:bg-[#110820]">
              <h3 className="break-words text-base font-extrabold text-[#241038] dark:text-[#f7f4fc]">
                Formatting help
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-6 text-base leading-relaxed text-text-muted">
                <li className="break-words">Leave a blank line between paragraphs.</li>
                <li className="break-words">
                  Start a line with <code className="break-all font-bold">## </code>{" "}
                  for a heading, <code className="break-all font-bold">### </code>{" "}
                  for a subheading.
                </li>
                <li className="break-words">
                  Start a line with <code className="break-all font-bold">&gt; </code>{" "}
                  for a quote.
                </li>
                <li className="break-words">
                  Start lines with <code className="break-all font-bold">- </code>{" "}
                  for a list.
                </li>
                <li className="break-words">
                  Wrap words in <code className="break-all font-bold">**double stars**</code>{" "}
                  to make them <strong>bold</strong>.
                </li>
                <li className="break-words">
                  Link like{" "}
                  <code className="break-all font-bold">[link text](https://example.org)</code>.
                </li>
                <li className="break-words">
                  Add a picture inside the story with{" "}
                  <code className="break-all font-bold">![description](image-url)</code>{" "}
                  — copy a URL from Pictures &amp; Videos.
                </li>
                <li className="break-words">
                  Put a YouTube or Vimeo link alone on its own line and it
                  becomes an embedded video.
                </li>
              </ul>
            </div>
          </div>

          <div className={`${cardClass} grid min-w-0 grid-cols-1 gap-5`}>
            <h3 className="break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
              Main picture
            </h3>
            {editor.mainImageUrl.trim() ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={editor.mainImageUrl.trim()}
                alt={editor.mainImageAlt || "Main picture preview"}
                className="aspect-video w-full min-w-0 rounded-xl object-cover"
              />
            ) : null}
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="story-main-image-url" className={labelClass}>
                  Main picture URL
                </label>
                <input
                  id="story-main-image-url"
                  type="url"
                  inputMode="url"
                  value={editor.mainImageUrl}
                  onChange={(event) =>
                    patchEditor({ mainImageUrl: event.target.value })
                  }
                  placeholder="https://…"
                  className={inputClass}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="story-main-image-alt" className={labelClass}>
                  Main picture alt text
                </label>
                <input
                  id="story-main-image-alt"
                  type="text"
                  value={editor.mainImageAlt}
                  onChange={(event) =>
                    patchEditor({ mainImageAlt: event.target.value })
                  }
                  placeholder="Describe the picture for screen readers"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-wrap gap-2">
              <label className={uploadLabelClass}>
                {uploadingField === "main" ? "Uploading…" : "Upload picture"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  disabled={uploadingField !== null}
                  onChange={(event) =>
                    void handleEditorUpload(
                      event,
                      "main",
                      (item) =>
                        patchEditor({
                          mainImageUrl: item.url,
                          mainImageAlt: editor.mainImageAlt.trim()
                            ? editor.mainImageAlt
                            : item.alt,
                        }),
                      editor.mainImageAlt.trim(),
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setPicker(picker?.type === "main" ? null : { type: "main" })
                }
                aria-expanded={picker?.type === "main"}
                className={smallBtn}
              >
                Pick from media
              </button>
              {editor.mainImageUrl ? (
                <button
                  type="button"
                  onClick={() => patchEditor({ mainImageUrl: "" })}
                  className={smallBtn}
                >
                  Remove picture
                </button>
              ) : null}
            </div>
            {picker?.type === "main" ? renderPicker() : null}
          </div>

          <div className={`${cardClass} grid min-w-0 grid-cols-1 gap-5`}>
            <h3 className="break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
              Video
            </h3>
            <div className="min-w-0">
              <label htmlFor="story-video-url" className={labelClass}>
                Video embed URL (YouTube or Vimeo)
              </label>
              <input
                id="story-video-url"
                type="url"
                inputMode="url"
                value={editor.videoUrl}
                onChange={(event) => patchEditor({ videoUrl: event.target.value })}
                placeholder="https://www.youtube.com/watch?v=…"
                className={inputClass}
              />
              <p className={helpClass}>
                Best for long videos: upload to YouTube or Vimeo, then paste
                the link here.
              </p>
            </div>
            <div className="min-w-0">
              <label htmlFor="story-video-file-url" className={labelClass}>
                Uploaded video URL
              </label>
              <input
                id="story-video-file-url"
                type="url"
                inputMode="url"
                value={editor.videoFileUrl}
                onChange={(event) =>
                  patchEditor({ videoFileUrl: event.target.value })
                }
                placeholder="https://…/video.mp4"
                className={inputClass}
              />
            </div>
            {editor.videoFileUrl.trim() ? (
              <video
                src={editor.videoFileUrl.trim()}
                controls
                preload="metadata"
                className="aspect-video w-full min-w-0 rounded-xl bg-black object-contain"
              />
            ) : null}
            <div className="flex min-w-0 flex-wrap gap-2">
              <label className={uploadLabelClass}>
                {uploadingField === "videoFile" ? "Uploading…" : "Upload video"}
                <input
                  type="file"
                  accept="video/*"
                  className="sr-only"
                  disabled={uploadingField !== null}
                  onChange={(event) =>
                    void handleEditorUpload(
                      event,
                      "videoFile",
                      (item) => patchEditor({ videoFileUrl: item.url }),
                      editor.title.trim(),
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setPicker(
                    picker?.type === "videoFile" ? null : { type: "videoFile" },
                  )
                }
                aria-expanded={picker?.type === "videoFile"}
                className={smallBtn}
              >
                Pick from media
              </button>
              {editor.videoFileUrl ? (
                <button
                  type="button"
                  onClick={() => patchEditor({ videoFileUrl: "" })}
                  className={smallBtn}
                >
                  Remove uploaded video
                </button>
              ) : null}
            </div>
            {picker?.type === "videoFile" ? renderPicker() : null}
          </div>

          <div className={`${cardClass} grid min-w-0 grid-cols-1 gap-5`}>
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
                  Gallery pictures
                </h3>
                <p className="mt-1 break-words text-base text-text-muted">
                  Extra pictures shown with this story.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  patchEditor({
                    gallery: [
                      ...editor.gallery,
                      { url: "", alt: "", caption: "" },
                    ],
                  })
                }
                className={smallBtn}
              >
                Add picture
              </button>
            </div>

            {editor.gallery.length === 0 ? (
              <p className="break-words rounded-xl bg-surface-alt px-4 py-3 text-base text-text-muted">
                No gallery pictures yet. Use “Add picture” to add one.
              </p>
            ) : (
              editor.gallery.map((item, index) => (
                <fieldset
                  key={index}
                  className="grid min-w-0 grid-cols-1 gap-4 rounded-2xl border border-border-base p-4"
                >
                  <legend className="px-2 text-sm font-extrabold uppercase tracking-wide text-[#b57f1d] dark:text-[#f3c86a]">
                    Gallery picture {index + 1}
                  </legend>
                  {item.url.trim() ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.url.trim()}
                      alt={item.alt || `Gallery picture ${index + 1} preview`}
                      loading="lazy"
                      className="aspect-video w-full min-w-0 rounded-xl object-cover"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <label htmlFor={`gallery-url-${index}`} className={labelClass}>
                      Picture URL
                    </label>
                    <input
                      id={`gallery-url-${index}`}
                      type="url"
                      inputMode="url"
                      value={item.url}
                      onChange={(event) =>
                        patchGallery(index, { url: event.target.value })
                      }
                      placeholder="https://…"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor={`gallery-alt-${index}`} className={labelClass}>
                        Alt text
                      </label>
                      <input
                        id={`gallery-alt-${index}`}
                        type="text"
                        value={item.alt}
                        onChange={(event) =>
                          patchGallery(index, { alt: event.target.value })
                        }
                        placeholder="Describe the picture"
                        className={inputClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <label
                        htmlFor={`gallery-caption-${index}`}
                        className={labelClass}
                      >
                        Caption
                      </label>
                      <input
                        id={`gallery-caption-${index}`}
                        type="text"
                        value={item.caption}
                        onChange={(event) =>
                          patchGallery(index, { caption: event.target.value })
                        }
                        placeholder="Shown under the picture"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-wrap gap-2">
                    <label className={uploadLabelClass}>
                      {uploadingField === `gallery-${index}`
                        ? "Uploading…"
                        : "Upload picture"}
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={uploadingField !== null}
                        onChange={(event) =>
                          void handleEditorUpload(
                            event,
                            `gallery-${index}`,
                            (uploaded) =>
                              patchGallery(index, {
                                url: uploaded.url,
                                alt: item.alt.trim() ? item.alt : uploaded.alt,
                              }),
                            item.alt.trim(),
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setPicker(
                          picker?.type === "gallery" && picker.index === index
                            ? null
                            : { type: "gallery", index },
                        )
                      }
                      aria-expanded={
                        picker?.type === "gallery" && picker.index === index
                      }
                      className={smallBtn}
                    >
                      Pick from media
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        patchEditor({
                          gallery: editor.gallery.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        });
                        setPicker(null);
                      }}
                      className={dangerBtn}
                    >
                      Remove
                    </button>
                  </div>
                  {picker?.type === "gallery" && picker.index === index
                    ? renderPicker()
                    : null}
                </fieldset>
              ))
            )}
          </div>

          <div className="flex min-w-0 flex-wrap gap-3">
            <button
              type="submit"
              value="draft"
              disabled={savingAs !== null}
              className={secondaryBtn}
            >
              {savingAs === "draft" ? "Saving draft…" : "Save draft"}
            </button>
            <button
              type="submit"
              value="published"
              disabled={savingAs !== null}
              className={primaryBtn}
            >
              {savingAs === "published" ? "Publishing…" : "Publish"}
            </button>
            <button
              type="button"
              disabled={savingAs !== null}
              onClick={() => {
                setEditor(null);
                setPicker(null);
              }}
              className={secondaryBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    );
  }

  /* ------------------------------------------------------------- media tab */

  function renderMediaTab() {
    return (
      <section aria-label="Pictures and videos" className="min-w-0">
        <div className="mb-5 min-w-0">
          <h2 className="break-words text-2xl font-extrabold text-[#241038] dark:text-[#f7f4fc]">
            Pictures &amp; Videos
          </h2>
          <p className="mt-1 break-words text-base text-text-muted">
            Upload media, add it by URL, and choose what shows in the public
            gallery.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
          <form onSubmit={(event) => void handleMediaUpload(event)} className={`${cardClass} grid min-w-0 grid-cols-1 content-start gap-5`}>
            <h3 className="break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
              Upload a picture or video
            </h3>
            <div className="min-w-0">
              <label htmlFor="media-upload-file" className={labelClass}>
                File
              </label>
              <input
                key={uploadFileKey}
                id="media-upload-file"
                type="file"
                accept="image/*,video/*"
                onChange={(event) =>
                  setUploadFile(event.target.files?.[0] ?? null)
                }
                className={`${inputClass} file:mr-3 file:min-h-[40px] file:rounded-full file:border-0 file:bg-[#241038] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white`}
              />
              <p className={helpClass}>
                {uploadFile
                  ? `${uploadFile.name} · ${formatFileSize(uploadFile.size)}`
                  : status?.blob
                    ? "Large videos are better on YouTube or Vimeo — paste that link into the story instead."
                    : "Files up to 4 MB. For larger videos, use a YouTube or Vimeo link in the story instead."}
              </p>
            </div>
            <div className="min-w-0">
              <label htmlFor="media-upload-alt" className={labelClass}>
                Alt text
              </label>
              <input
                id="media-upload-alt"
                type="text"
                value={uploadAlt}
                onChange={(event) => setUploadAlt(event.target.value)}
                placeholder="Describe it for screen readers"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="media-upload-caption" className={labelClass}>
                Caption
              </label>
              <input
                id="media-upload-caption"
                type="text"
                value={uploadCaption}
                onChange={(event) => setUploadCaption(event.target.value)}
                placeholder="Shown under the picture or video"
                className={inputClass}
              />
            </div>
            <label
              htmlFor="media-upload-public"
              className="flex min-h-[48px] min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-border-base bg-surface-alt px-4 py-3"
            >
              <input
                id="media-upload-public"
                type="checkbox"
                checked={uploadPublic}
                onChange={(event) => setUploadPublic(event.target.checked)}
                className="h-6 w-6 shrink-0 accent-[#d0992c]"
              />
              <span className="min-w-0 break-words text-base font-bold text-text-main">
                Show in public gallery
              </span>
            </label>
            <button type="submit" disabled={uploadingMedia} className={primaryBtn}>
              {uploadingMedia ? "Uploading…" : "Upload"}
            </button>
          </form>

          <form onSubmit={(event) => void handleRegisterByUrl(event)} className={`${cardClass} grid min-w-0 grid-cols-1 content-start gap-5`}>
            <h3 className="break-words text-lg font-extrabold text-[#241038] dark:text-[#f7f4fc]">
              Add by URL
            </h3>
            <div className="min-w-0">
              <label htmlFor="media-register-url" className={labelClass}>
                Picture or video URL
              </label>
              <input
                id="media-register-url"
                type="url"
                inputMode="url"
                required
                value={registerUrl}
                onChange={(event) => {
                  setRegisterUrl(event.target.value);
                  setRegisterKind(guessKindFromUrl(event.target.value));
                }}
                placeholder="https://…"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="media-register-kind" className={labelClass}>
                Type
              </label>
              <select
                id="media-register-kind"
                value={registerKind}
                onChange={(event) =>
                  setRegisterKind(event.target.value === "video" ? "video" : "image")
                }
                className={inputClass}
              >
                <option value="image">Picture</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="media-register-alt" className={labelClass}>
                Alt text
              </label>
              <input
                id="media-register-alt"
                type="text"
                value={registerAlt}
                onChange={(event) => setRegisterAlt(event.target.value)}
                placeholder="Describe it for screen readers"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="media-register-caption" className={labelClass}>
                Caption
              </label>
              <input
                id="media-register-caption"
                type="text"
                value={registerCaption}
                onChange={(event) => setRegisterCaption(event.target.value)}
                placeholder="Shown under the picture or video"
                className={inputClass}
              />
            </div>
            <label
              htmlFor="media-register-public"
              className="flex min-h-[48px] min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-border-base bg-surface-alt px-4 py-3"
            >
              <input
                id="media-register-public"
                type="checkbox"
                checked={registerPublic}
                onChange={(event) => setRegisterPublic(event.target.checked)}
                className="h-6 w-6 shrink-0 accent-[#d0992c]"
              />
              <span className="min-w-0 break-words text-base font-bold text-text-main">
                Show in public gallery
              </span>
            </label>
            <button type="submit" disabled={registering} className={primaryBtn}>
              {registering ? "Adding…" : "Add media"}
            </button>
          </form>
        </div>

        <h3 className="mb-4 mt-8 break-words text-xl font-extrabold text-[#241038] dark:text-[#f7f4fc]">
          Media library
          <span className="ml-2 text-base font-semibold text-text-muted">
            {media.length} {media.length === 1 ? "item" : "items"}
          </span>
        </h3>
        {media.length === 0 ? (
          <div className={`${cardClass} py-10 text-center`}>
            <p className="break-words text-lg font-bold text-[#241038] dark:text-[#f7f4fc]">
              No pictures or videos yet
            </p>
            <p className="mx-auto mt-2 max-w-md break-words text-base text-text-muted">
              Upload your first picture above, or add one by URL. Media you
              mark for the public gallery will appear on the site.
            </p>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.map((item) => (
              <MediaCard
                key={`${item.id}-${item.alt}-${item.caption}`}
                item={item}
                busy={busyId === item.id}
                copied={copiedId === item.id}
                onSaveDetails={(target, alt, caption) =>
                  void handleSaveMediaDetails(target, alt, caption)
                }
                onTogglePublic={(target) => void handleToggleMediaPublic(target)}
                onDelete={(target) => void handleDeleteMedia(target)}
                onCopy={(target) => void handleCopyMediaUrl(target)}
              />
            ))}
          </div>
        )}
      </section>
    );
  }
}

export default AdminApp;

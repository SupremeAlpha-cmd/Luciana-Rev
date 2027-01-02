import { put } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";
import { requireActor, unauthorized } from "@/lib/cms/auth";
import { createMedia, hasBlob, localStoreEnabled } from "@/lib/cms/store";
import { errorResponse, parseMediaInput } from "@/lib/cms/validate";

export const dynamic = "force-dynamic";

/**
 * Server-side multipart upload (Kirasa's API route + admin fallback).
 * Vercel functions cap request bodies at ~4.5MB, so this route accepts
 * files up to 4MB. The admin UI uses Blob client uploads for larger
 * files (see upload-token); big videos are best as YouTube/Vimeo embeds.
 */
const MAX_BYTES = 4 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export async function POST(request: Request) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return Response.json({ error: "Attach a picture or video file." }, { status: 400 });
    }
    const kind = IMAGE_TYPES.includes(file.type)
      ? "image"
      : VIDEO_TYPES.includes(file.type)
        ? "video"
        : null;
    if (!kind) {
      return Response.json(
        { error: "Only JPG, PNG, WebP, GIF, AVIF pictures or MP4, WebM, MOV videos can be uploaded." },
        { status: 400 },
      );
    }
    if (file.size > MAX_BYTES) {
      return Response.json(
        {
          error:
            "That file is over 4MB. Upload it from the admin Pictures & Videos tab (direct-to-storage upload), shrink it, or use a YouTube/Vimeo link for video.",
        },
        { status: 413 },
      );
    }
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(-80) || "upload";
    const pathname = `cms/${Date.now()}-${safeName}`;
    let url: string;
    if (hasBlob()) {
      const blob = await put(pathname, file, {
        access: "public",
        contentType: file.type,
        addRandomSuffix: true,
      });
      url = blob.url;
    } else if (localStoreEnabled()) {
      const dir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(dir, { recursive: true });
      const localName = `${Date.now()}-${safeName}`;
      await fs.writeFile(path.join(dir, localName), Buffer.from(await file.arrayBuffer()));
      url = `/uploads/${localName}`;
    } else {
      return Response.json(
        {
          error:
            "File uploads are not set up yet — create a Vercel Blob store (Storage → Create → Blob), then redeploy. Pasting a picture/video URL works meanwhile. See docs/cms.md.",
        },
        { status: 503 },
      );
    }
    const media = await createMedia(
      parseMediaInput({
        url,
        kind,
        alt: String(form.get("alt") || ""),
        caption: String(form.get("caption") || ""),
        isPublic: String(form.get("isPublic") ?? "true") !== "false",
      }),
    );
    return Response.json({ media }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

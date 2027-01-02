import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { requireActor, unauthorized } from "@/lib/cms/auth";
import { hasBlob } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

/**
 * Issues short-lived Blob client-upload tokens so the admin browser can
 * upload pictures/videos straight to Vercel Blob (no 4.5MB function cap;
 * we allow up to 100MB for video). Only signed-in admins / API-token
 * holders get a token — checked before every token is generated.
 * The admin UI registers the returned URL via POST /api/cms/media/.
 */
export async function POST(request: Request) {
  if (!hasBlob()) {
    return Response.json(
      { error: "Vercel Blob is not set up yet (BLOB_READ_WRITE_TOKEN missing). See docs/cms.md." },
      { status: 503 },
    );
  }
  const body = (await request.json()) as HandleUploadBody;
  // The completion callback comes from Vercel Blob, not the browser, and
  // carries no session — it is verified by Blob's own signing inside
  // handleUpload. We register media from the admin UI instead, so the
  // callback is a no-op; token generation is what needs our auth.
  if (body.type === "blob.generate-client-token") {
    // No x-cms-request header here: the Blob client SDK owns this fetch.
    // The session cookie is SameSite=Lax, so cross-site POSTs arrive
    // without it and are rejected below.
    const actor = await requireActor(request);
    if (!actor) return unauthorized();
  }
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: [
          "image/jpeg",
          "image/png",
          "image/webp",
          "image/gif",
          "image/avif",
          "video/mp4",
          "video/webm",
          "video/quicktime",
        ],
        maximumSizeInBytes: 100 * 1024 * 1024,
        addRandomSuffix: true,
      }),
      onUploadCompleted: async () => {
        /* media row is created by the admin UI after upload */
      },
    });
    return Response.json(result);
  } catch (error) {
    console.error("Blob upload-token error:", error);
    return Response.json({ error: "Upload could not be authorised." }, { status: 400 });
  }
}

import { requireActor, unauthorized } from "@/lib/cms/auth";
import { createMedia, listMedia } from "@/lib/cms/store";
import { errorResponse, parseMediaInput } from "@/lib/cms/validate";

export const dynamic = "force-dynamic";

/** Authenticated: all media. ?public=1: public gallery only. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get("public") === "1") {
    return Response.json({ media: await listMedia(true) });
  }
  const actor = await requireActor(request);
  if (!actor) return unauthorized();
  try {
    return Response.json({ media: await listMedia(false) });
  } catch (error) {
    return errorResponse(error);
  }
}

/** Register a picture/video by URL (uploaded to Blob first, or external). */
export async function POST(request: Request) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const input = (await request.json()) as Record<string, unknown>;
    const media = await createMedia(parseMediaInput(input));
    return Response.json({ media }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

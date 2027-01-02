import { requireActor, unauthorized } from "@/lib/cms/auth";
import { createPost, listAllPosts, listPublishedPosts } from "@/lib/cms/store";
import { errorResponse, parsePostInput } from "@/lib/cms/validate";

export const dynamic = "force-dynamic";

/** Authenticated: every post incl. drafts. ?public=1: published only. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get("public") === "1") {
    return Response.json({ posts: await listPublishedPosts() });
  }
  const actor = await requireActor(request);
  if (!actor) return unauthorized();
  try {
    return Response.json({ posts: await listAllPosts() });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const input = (await request.json()) as Record<string, unknown>;
    const post = await createPost(parsePostInput(input));
    return Response.json({ post }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

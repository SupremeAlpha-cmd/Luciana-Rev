import { requireActor, unauthorized } from "@/lib/cms/auth";
import { deletePost, getPostById, updatePost } from "@/lib/cms/store";
import { errorResponse, parsePostInput } from "@/lib/cms/validate";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Props) {
  const actor = await requireActor(request);
  if (!actor) return unauthorized();
  try {
    const post = await getPostById((await params).id);
    if (!post) return Response.json({ error: "Post not found." }, { status: 404 });
    return Response.json({ post });
  } catch (error) {
    return errorResponse(error);
  }
}

/** Partial update: send only changed fields (e.g. {status:"published"}). */
export async function PATCH(request: Request, { params }: Props) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const existing = await getPostById((await params).id);
    if (!existing) return Response.json({ error: "Post not found." }, { status: 404 });
    const input = (await request.json()) as Record<string, unknown>;
    const post = await updatePost(parsePostInput(input, existing));
    return Response.json({ post });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Props) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const deleted = await deletePost((await params).id);
    if (!deleted) return Response.json({ error: "Post not found." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

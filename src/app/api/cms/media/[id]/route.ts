import { del } from "@vercel/blob";
import { requireActor, unauthorized } from "@/lib/cms/auth";
import { deleteMedia, hasBlob, listMedia, updateMedia } from "@/lib/cms/store";
import { errorResponse, parseMediaInput } from "@/lib/cms/validate";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const { id } = await params;
    const existing = (await listMedia(false)).find((m) => m.id === id);
    if (!existing) return Response.json({ error: "Media not found." }, { status: 404 });
    const input = (await request.json()) as Record<string, unknown>;
    const media = await updateMedia(parseMediaInput(input, existing));
    return Response.json({ media });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Props) {
  const actor = await requireActor(request, { mutation: true });
  if (!actor) return unauthorized();
  try {
    const deleted = await deleteMedia((await params).id);
    if (!deleted) return Response.json({ error: "Media not found." }, { status: 404 });
    // Best-effort: remove the underlying Blob file too. External URLs and
    // local-dev files are left alone; a failed cleanup never blocks delete.
    if (hasBlob() && /\.public\.blob\.vercel-storage\.com\//.test(deleted.url)) {
      try {
        await del(deleted.url);
      } catch (error) {
        console.warn("Blob cleanup failed for", deleted.url, error);
      }
    }
    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

import { requireActor, unauthorized } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const actor = await requireActor(request);
  if (!actor) return unauthorized();
  return Response.json({ ok: true, kind: actor.kind, email: actor.email ?? null });
}

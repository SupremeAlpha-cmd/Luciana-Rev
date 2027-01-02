import { requireActor, unauthorized } from "@/lib/cms/auth";
import { hasBlob, hasDatabase, localStoreEnabled, setupRequired } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

/** Setup state for the admin banner. Booleans only — never secret values. */
export async function GET(request: Request) {
  const actor = await requireActor(request);
  if (!actor) return unauthorized();
  return Response.json({
    database: hasDatabase(),
    blob: hasBlob(),
    localStore: localStoreEnabled(),
    setupRequired: setupRequired(),
  });
}

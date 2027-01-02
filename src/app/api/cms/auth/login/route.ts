import {
  adminConfigured,
  checkAdminCredentials,
  clearLoginAttempts,
  createSession,
  loginThrottled,
} from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return Response.json(
      {
        error:
          "Admin login is not set up yet. Javin: set CMS_ADMIN_EMAIL, CMS_ADMIN_PASSWORD and CMS_SESSION_SECRET in Vercel, then redeploy (docs/cms.md).",
      },
      { status: 503 },
    );
  }
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (loginThrottled(ip)) {
    return Response.json(
      { error: "Too many sign-in attempts. Wait 15 minutes and try again." },
      { status: 429 },
    );
  }
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = String(body.email || "");
  const password = String(body.password || "");
  if (!checkAdminCredentials(email, password)) {
    return Response.json(
      { error: "Email or password is incorrect." },
      { status: 401 },
    );
  }
  clearLoginAttempts(ip);
  await createSession(email.trim().toLowerCase());
  return Response.json({ ok: true, email: email.trim().toLowerCase() });
}

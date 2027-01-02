import { cookies } from "next/headers";
import { safeEqual, signSession, verifyPassword, verifySession } from "./core.mjs";

/**
 * Two ways in, both env-based, neither ever in code or chat:
 *  1. Human admin — CMS_ADMIN_EMAIL + CMS_ADMIN_PASSWORD(_HASH) at /admin,
 *     signed httpOnly session cookie (CMS_SESSION_SECRET, 7 days).
 *  2. Kirasa / programmatic — Authorization: Bearer <CMS_API_TOKEN>.
 *     Javin sets the token in Vercel env; Kirasa keeps the same value in
 *     the Secure Vault. Rotate by changing both.
 */

export const SESSION_COOKIE = "luciana_cms_session";
const SESSION_DAYS = 7;

export type Actor = { kind: "admin" | "api"; email?: string };

const sessionSecret = () => process.env.CMS_SESSION_SECRET || "";
export const adminConfigured = () =>
  Boolean(
    process.env.CMS_ADMIN_EMAIL &&
      (process.env.CMS_ADMIN_PASSWORD || process.env.CMS_ADMIN_PASSWORD_HASH) &&
      sessionSecret().length >= 32,
  );

export function checkAdminCredentials(email: string, password: string): boolean {
  if (!adminConfigured()) return false;
  const emailOk = safeEqual(
    String(email || "").trim().toLowerCase(),
    String(process.env.CMS_ADMIN_EMAIL).trim().toLowerCase(),
  );
  const passwordOk = verifyPassword(password, {
    hash: process.env.CMS_ADMIN_PASSWORD_HASH,
    plain: process.env.CMS_ADMIN_PASSWORD,
  });
  return emailOk && passwordOk;
}

export async function createSession(email: string): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 24 * 60 * 60;
  const token = signSession({ sub: email, role: "admin", exp }, sessionSecret());
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function sessionActor(): Promise<Actor | null> {
  if (sessionSecret().length < 32) return null;
  const jar = await cookies();
  const payload = verifySession(jar.get(SESSION_COOKIE)?.value, sessionSecret());
  if (!payload || payload.role !== "admin") return null;
  return { kind: "admin", email: String(payload.sub || "") };
}

function bearerActor(request: Request): Actor | null {
  const expected = process.env.CMS_API_TOKEN || "";
  if (expected.length < 24) return null;
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  return safeEqual(match[1].trim(), expected) ? { kind: "api" } : null;
}

/**
 * Resolve the caller for a CMS API route, or null when unauthenticated.
 * Cookie-authenticated mutations must also carry the x-cms-request header
 * and a same-origin Origin/Referer (CSRF defence; Bearer calls are exempt
 * because browsers never attach them automatically).
 */
export async function requireActor(
  request: Request,
  { mutation = false }: { mutation?: boolean } = {},
): Promise<Actor | null> {
  const api = bearerActor(request);
  if (api) return api;
  const admin = await sessionActor();
  if (!admin) return null;
  if (mutation) {
    if (request.headers.get("x-cms-request") !== "1") return null;
    const origin = request.headers.get("origin") || request.headers.get("referer") || "";
    if (origin) {
      try {
        if (new URL(origin).host !== new URL(request.url).host) return null;
      } catch {
        return null;
      }
    }
  }
  return admin;
}

export const unauthorized = () =>
  Response.json({ error: "Unauthorised. Sign in at /admin/ or send a valid CMS API token." }, { status: 401 });

/* Simple in-memory login throttle (per serverless instance). */
const attempts = new Map<string, { count: number; resetAt: number }>();
export function loginThrottled(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}
export function clearLoginAttempts(key: string): void {
  attempts.delete(key);
}

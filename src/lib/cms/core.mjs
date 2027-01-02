// Pure CMS helpers shared by the Next.js app and the node:test suite.
// No secrets live here — every credential arrives via environment variables.
import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";

/** @param {string} value */
export function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");
}

/**
 * Safe embed URL for a YouTube/Vimeo link, or null for anything else.
 * @param {string | null | undefined} raw
 * @returns {string | null}
 */
export function videoEmbedUrl(raw) {
  if (!raw) return null;
  try {
    const url = new URL(String(raw).trim());
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1);
      return /^[\w-]{6,}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const id =
        url.searchParams.get("v") ||
        url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/)?.[1];
      return id && /^[\w-]{6,}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.match(/(\d{6,})/)?.[1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

/** Constant-time string comparison (hashes first so length never leaks). */
export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || !a || !b) return false;
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Verify an admin password against env config.
 * Preferred: CMS_ADMIN_PASSWORD_HASH = "scrypt:<saltHex>:<hashHex>"
 * (see docs/cms.md for the one-line generator). A plain
 * CMS_ADMIN_PASSWORD in Vercel env is also accepted for a simpler setup.
 */
export function verifyPassword(password, { hash, plain } = {}) {
  if (typeof password !== "string" || !password) return false;
  if (hash) {
    const parts = String(hash).split(":");
    if (parts.length !== 3 || parts[0] !== "scrypt") return false;
    try {
      const expected = Buffer.from(parts[2], "hex");
      const actual = scryptSync(password, Buffer.from(parts[1], "hex"), expected.length);
      return expected.length > 0 && timingSafeEqual(actual, expected);
    } catch {
      return false;
    }
  }
  if (plain) return safeEqual(password, plain);
  return false;
}

const b64url = (buf) => Buffer.from(buf).toString("base64url");

/** Sign a session payload: base64url(json).base64url(hmac-sha256). */
export function signSession(payload, secret) {
  const body = b64url(JSON.stringify(payload));
  const sig = createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${sig}`;
}

/** Verify + decode a session token. Returns payload or null. */
export function verifySession(token, secret, nowSeconds = Math.floor(Date.now() / 1000)) {
  if (!token || !secret || typeof token !== "string") return null;
  const [body, sig, extra] = token.split(".");
  if (!body || !sig || extra) return null;
  const expected = createHmac("sha256", secret).update(body).digest("base64url");
  if (!safeEqual(sig, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload || typeof payload.exp !== "number" || payload.exp <= nowSeconds) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Only http(s) or site-relative URLs may be stored for media/links. */
export function isSafeUrl(raw) {
  if (typeof raw !== "string" || !raw.trim()) return false;
  const value = raw.trim();
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

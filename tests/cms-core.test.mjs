import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import test from "node:test";
import {
  isSafeUrl,
  safeEqual,
  signSession,
  slugify,
  verifyPassword,
  verifySession,
  videoEmbedUrl,
} from "../src/lib/cms/core.mjs";

test("slugify", () => {
  assert.equal(slugify("Widows' Outreach — December 2026!"), "widows-outreach-december-2026");
  assert.equal(slugify("  Café Hope  "), "cafe-hope");
  assert.equal(slugify(""), "");
});

test("video embeds: YouTube/Vimeo only", () => {
  assert.equal(
    videoEmbedUrl("https://www.youtube.com/watch?v=abcdefghijk"),
    "https://www.youtube-nocookie.com/embed/abcdefghijk",
  );
  assert.equal(videoEmbedUrl("https://youtu.be/abcdefghijk"), "https://www.youtube-nocookie.com/embed/abcdefghijk");
  assert.equal(videoEmbedUrl("https://vimeo.com/123456789"), "https://player.vimeo.com/video/123456789");
  assert.equal(videoEmbedUrl("https://evil.example/embed/abcdefghijk"), null);
  assert.equal(videoEmbedUrl("javascript:alert(1)"), null);
  assert.equal(videoEmbedUrl("not a url"), null);
});

test("safeEqual + password verification (plain and scrypt hash)", () => {
  assert.equal(safeEqual("token-abc", "token-abc"), true);
  assert.equal(safeEqual("token-abc", "token-abd"), false);
  assert.equal(safeEqual("", ""), false);
  assert.equal(verifyPassword("correct horse", { plain: "correct horse" }), true);
  assert.equal(verifyPassword("wrong", { plain: "correct horse" }), false);
  const salt = Buffer.from("0123456789abcdef");
  const hash = `scrypt:${salt.toString("hex")}:${scryptSync("correct horse", salt, 64).toString("hex")}`;
  assert.equal(verifyPassword("correct horse", { hash }), true);
  assert.equal(verifyPassword("wrong", { hash }), false);
  assert.equal(verifyPassword("correct horse", {}), false);
});

test("session sign/verify, tamper + expiry rejected", () => {
  const secret = "x".repeat(40);
  const now = Math.floor(Date.now() / 1000);
  const token = signSession({ sub: "a@b.c", role: "admin", exp: now + 3600 }, secret);
  assert.equal(verifySession(token, secret, now)?.sub, "a@b.c");
  assert.equal(verifySession(token, "y".repeat(40), now), null);
  assert.equal(verifySession(`${token}x`, secret, now), null);
  assert.equal(verifySession(token, secret, now + 7200), null);
  assert.equal(verifySession("garbage", secret, now), null);
  assert.equal(verifySession(null, secret, now), null);
});

test("isSafeUrl", () => {
  assert.equal(isSafeUrl("https://example.com/a.jpg"), true);
  assert.equal(isSafeUrl("/uploads/a.jpg"), true);
  assert.equal(isSafeUrl("//evil.example/a.jpg"), false);
  assert.equal(isSafeUrl("javascript:alert(1)"), false);
  assert.equal(isSafeUrl("data:image/png;base64,AAAA"), false);
});

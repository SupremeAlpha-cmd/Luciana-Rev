/**
 * CMS API integration test — run against a local server with TEST env:
 *
 *   CMS_ADMIN_EMAIL=test@example.com CMS_ADMIN_PASSWORD=test-password-123 \
 *   CMS_SESSION_SECRET=$(node -e "console.log('x'.repeat(40))") \
 *   CMS_API_TOKEN=test-api-token-0123456789abcdef npm run dev
 *
 *   CMS_TEST_BASE=http://localhost:3000 \
 *   CMS_ADMIN_EMAIL=test@example.com CMS_ADMIN_PASSWORD=test-password-123 \
 *   CMS_API_TOKEN=test-api-token-0123456789abcdef node scripts/test-cms-api.mjs
 *
 * Verifies: unauthenticated requests are rejected, wrong token/password
 * are rejected, token CRUD for posts + media + upload, cookie login,
 * publish/unpublish visibility, and cleanup of everything it creates.
 */
const base = (process.env.CMS_TEST_BASE || "http://localhost:3000").replace(/\/$/, "");
const token = process.env.CMS_API_TOKEN || "";
const email = process.env.CMS_ADMIN_EMAIL || "";
const password = process.env.CMS_ADMIN_PASSWORD || "";
if (!token || !email || !password) {
  console.error("Set CMS_API_TOKEN, CMS_ADMIN_EMAIL, CMS_ADMIN_PASSWORD (test values).");
  process.exit(2);
}
const auth = { Authorization: `Bearer ${token}` };
let passed = 0;
function check(name, condition, extra = "") {
  if (!condition) throw new Error(`FAIL: ${name} ${extra}`);
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}
const json = async (res) => ({ status: res.status, body: await res.json().catch(() => ({})) });

/* Unauthenticated + wrong credentials are rejected */
for (const [name, init] of [
  ["GET posts unauthenticated", {}],
  ["GET posts wrong token", { headers: { Authorization: "Bearer wrong-token-wrong-token-wrong" } }],
]) {
  const r = await json(await fetch(`${base}/api/cms/posts/`, init));
  check(`${name} -> 401`, r.status === 401, JSON.stringify(r));
}
{
  const r = await json(await fetch(`${base}/api/cms/posts/`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Should not exist" }),
  }));
  check("POST post unauthenticated -> 401", r.status === 401);
  const bad = await json(await fetch(`${base}/api/cms/auth/login/`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: "definitely-wrong" }),
  }));
  check("login wrong password -> 401", bad.status === 401);
  const pub = await json(await fetch(`${base}/api/cms/posts/?public=1`));
  check("public posts readable without token", pub.status === 200 && Array.isArray(pub.body.posts));
  check("no TEST BLOG in public posts", !pub.body.posts.some((p) => /test blog/i.test(p.title)));
}

/* Token CRUD: post lifecycle */
const created = await json(await fetch(`${base}/api/cms/posts/`, {
  method: "POST",
  headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "CMS integration test story",
    category: "news",
    excerpt: "Created by scripts/test-cms-api.mjs",
    body: "First paragraph.\n\n## Heading\n\nSecond paragraph with **bold**.",
    videoUrl: "https://www.youtube.com/watch?v=abcdefghijk",
    status: "draft",
  }),
}));
check("create draft post -> 201", created.status === 201, JSON.stringify(created.body));
const postId = created.body.post.id;
const slug = created.body.post.slug;
check("slug auto-built", slug === "cms-integration-test-story", slug);

{
  const pub = await json(await fetch(`${base}/api/cms/posts/?public=1`));
  check("draft hidden from public", !pub.body.posts.some((p) => p.id === postId));
  const badVideo = await json(await fetch(`${base}/api/cms/posts/`, {
    method: "POST", headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Bad video", videoUrl: "https://evil.example/v/1" }),
  }));
  check("non-YouTube/Vimeo embed rejected -> 400", badVideo.status === 400);
}

const published = await json(await fetch(`${base}/api/cms/posts/${postId}/`, {
  method: "PATCH", headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ status: "published" }),
}));
check("publish post", published.status === 200 && published.body.post.status === "published" && Boolean(published.body.post.publishedAt));
{
  const page = await fetch(`${base}/news/${slug}/`);
  const html = await page.text();
  check("published post page renders", page.status === 200 && html.includes("CMS integration test story"));
  check("video embed is youtube-nocookie", html.includes("youtube-nocookie.com/embed/abcdefghijk"));
}
const unpublished = await json(await fetch(`${base}/api/cms/posts/${postId}/`, {
  method: "PATCH", headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ status: "draft", title: "CMS integration test story (edited)" }),
}));
check("unpublish + edit post", unpublished.body.post.status === "draft" && unpublished.body.post.title.endsWith("(edited)"));

/* Token CRUD: media register + upload + edit */
const media = await json(await fetch(`${base}/api/cms/media/`, {
  method: "POST", headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ url: "/images/hero.jpg", kind: "image", alt: "Test", caption: "Before", isPublic: false }),
}));
check("register media by URL -> 201", media.status === 201, JSON.stringify(media.body));
const mediaId = media.body.media.id;
const mediaEdit = await json(await fetch(`${base}/api/cms/media/${mediaId}/`, {
  method: "PATCH", headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({ caption: "After" }),
}));
check("edit media caption", mediaEdit.body.media.caption === "After");

const png = Buffer.from(
  "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c6360000000020001e221bc330000000049454e44ae426082",
  "hex",
);
const form = new FormData();
form.append("file", new Blob([png], { type: "image/png" }), "test-pixel.png");
form.append("alt", "Test pixel");
form.append("isPublic", "false");
const upload = await json(await fetch(`${base}/api/cms/media/upload/`, {
  method: "POST", headers: auth, body: form,
}));
check("upload picture -> 201", upload.status === 201, JSON.stringify(upload.body));
const uploadId = upload.body.media.id;

/* Cookie login + CSRF guard */
const login = await fetch(`${base}/api/cms/auth/login/`, {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
check("admin login -> 200", login.status === 200);
const cookie = (login.headers.get("set-cookie") || "").split(";")[0];
check("session cookie is httpOnly", /httponly/i.test(login.headers.get("set-cookie") || ""));
{
  const me = await json(await fetch(`${base}/api/cms/auth/me/`, { headers: { Cookie: cookie } }));
  check("cookie session recognised", me.status === 200 && me.body.kind === "admin");
  const noCsrf = await json(await fetch(`${base}/api/cms/posts/${postId}/`, {
    method: "PATCH", headers: { Cookie: cookie, "Content-Type": "application/json" },
    body: JSON.stringify({ excerpt: "csrf attempt" }),
  }));
  check("cookie mutation without CSRF header -> 401", noCsrf.status === 401);
  const adminPage = await (await fetch(`${base}/admin/`, { headers: { Cookie: cookie } })).text();
  check("admin page shows editor when signed in", /Stories|Pictures/.test(adminPage));
  const anonPage = await (await fetch(`${base}/admin/`)).text();
  check("admin page is login-only when signed out", /Authorised editors only/.test(anonPage) && !/New story/.test(anonPage));
}

/* Cleanup */
for (const [name, url] of [
  ["delete uploaded media", `${base}/api/cms/media/${uploadId}/`],
  ["delete registered media", `${base}/api/cms/media/${mediaId}/`],
  ["delete post", `${base}/api/cms/posts/${postId}/`],
]) {
  const r = await json(await fetch(url, { method: "DELETE", headers: auth }));
  check(name, r.status === 200 && r.body.ok === true);
}
console.log(`\nAll ${passed} CMS API checks passed.`);

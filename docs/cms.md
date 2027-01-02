# Luciana-Rev CMS (self-owned — no Sanity)

News stories, pictures and videos are managed by a CMS built into this
site. There is no third-party CMS account to lose access to: content
lives in **Neon Postgres**, uploaded files in **Vercel Blob**, editors
sign in at **https://luciana-rev.com/admin/**, and Kirasa gets
programmatic CRUD through a token-authenticated API.

- **Human admin:** `/admin/` — login-first. Signed-out visitors see only
  the sign-in form; no editor is ever rendered before auth.
- **Kirasa / API:** `Authorization: Bearer <CMS_API_TOKEN>` (below).
- **Public:** `/news/`, `/news/<slug>/`, `/gallery/` (public media).
- Old `/studio/` links redirect to `/admin/`. The Sanity "TEST BLOG"
  post is gone with Sanity itself — nothing reads from Sanity any more.
- The two original seed stories migrate into the database automatically
  the first time it is connected. Until then, public pages show those
  seed stories and the admin shows exactly what setup is missing — the
  site never breaks.

## Javin setup (one time, ~10 minutes)

Do these in the Vercel dashboard for the Luciana-Rev project. Never put
any of these values in chat, code, or GitHub.

### 1. Database (Neon Postgres)

Vercel → project → **Storage** → **Create Database** → **Neon** →
create and connect it to this project. Vercel adds `DATABASE_URL`
automatically. (Or create a free project at neon.tech and paste its
connection string as `DATABASE_URL` in Settings → Environment
Variables.) Tables and seed stories are created on first use — no SQL
to run.

### 2. File storage (Vercel Blob)

Vercel → project → **Storage** → **Create** → **Blob** → create a
**public** store and connect it. Vercel adds `BLOB_READ_WRITE_TOKEN`
automatically. This enables picture/video uploads. Without it,
editors can still paste image/video URLs and YouTube/Vimeo links.

### 3. Admin login + Kirasa token (environment variables)

Vercel → project → **Settings → Environment Variables** → add for
**Production** (and Preview if you want to test there):

| Variable | Value |
| --- | --- |
| `CMS_ADMIN_EMAIL` | The email the editor signs in with, e.g. the foundation Gmail. |
| `CMS_ADMIN_PASSWORD` | A strong password **you invent and keep** — this is the /admin password. |
| `CMS_SESSION_SECRET` | A long random string (32+ characters). Generate one below. |
| `CMS_API_TOKEN` | A long random string (32+ characters) — this is Kirasa's CRUD token. Generate one below, set it here, and give the same value to Kirasa through the Secure Vault (never chat). |

Generate random values on your own machine:

```bash
node -e "console.log(require('crypto').randomBytes(36).toString('base64url'))"
```

Run it twice — once for `CMS_SESSION_SECRET`, once for `CMS_API_TOKEN`.

Optional, stronger: instead of `CMS_ADMIN_PASSWORD`, set
`CMS_ADMIN_PASSWORD_HASH` so even the env store never holds the plain
password. Generate it locally (type the password when prompted by your
shell history-free method of choice):

```bash
node -e "const c=require('crypto');const s=c.randomBytes(16);const p=process.argv[1];console.log('scrypt:'+s.toString('hex')+':'+c.scryptSync(p,s,64).toString('hex'))" 'YOUR-PASSWORD-HERE'
```

### 4. Redeploy, then sign in

Deployments → ⋯ → **Redeploy** (env changes need a fresh deploy).
Then open **https://luciana-rev.com/admin/** and sign in with
`CMS_ADMIN_EMAIL` / your password. The setup banner disappears once
database + Blob are connected. Publish a test story, check `/news/`,
then delete the test.

### Rotating credentials

- Editor password: change `CMS_ADMIN_PASSWORD` (or the hash) → redeploy.
- Kirasa token: change `CMS_API_TOKEN` → redeploy → update Kirasa's
  Secure Vault copy. The old token stops working immediately.
- Sessions: changing `CMS_SESSION_SECRET` signs everyone out.

## Editor guide

**Stories tab** — New story / Edit / Publish / Unpublish / Delete.
Drafts are invisible on the public site. Fields: title, URL slug
(auto-filled), category, author, excerpt (shows on cards + search),
body, main picture (upload or pick from media), video (YouTube/Vimeo
link **or** uploaded file), picture gallery, featured flag, publish
date.

Body formatting (plain text, light markup):

- Blank line = new paragraph
- `## Heading`, `### Smaller heading`, `> Quote`, `- list item`
- `**bold**`, `*italic*`, `[link text](https://…)`
- `![caption](image-url)` on its own line = inline picture
- A YouTube/Vimeo link alone on a line = embedded video

**Pictures & Videos tab** — upload files (direct to Blob, up to 100MB),
or register by URL. Tick "show in public gallery" to put an item on
`/gallery/`; unticked items are still usable inside stories. Edit
alt text/captions, copy URLs, delete (also removes the Blob file).

Limits: pictures JPG/PNG/WebP/GIF/AVIF; videos MP4/WebM/MOV. For long
videos prefer YouTube/Vimeo embeds — they stream better and cost no
storage. Always add alt text and beneficiary consent before publishing
pictures of people.

## Kirasa API (programmatic CRUD)

Base: `https://luciana-rev.com/api/cms/` — every route needs
`Authorization: Bearer <CMS_API_TOKEN>`. Unauthenticated requests get
`401`. The token lives in Vercel env + Kirasa's Secure Vault only.

```bash
export CMS_API_TOKEN=…   # from Secure Vault, never committed

# Who am I / setup state (booleans only, no secrets)
curl -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/auth/me/
curl -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/status/

# List all posts (incl. drafts) / create a draft
curl -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/posts/
curl -X POST -H "Authorization: Bearer $CMS_API_TOKEN" -H "Content-Type: application/json" \
  https://luciana-rev.com/api/cms/posts/ -d '{
    "title": "December outreach", "category": "outreach",
    "excerpt": "…", "body": "First paragraph.\n\n## What happened\n\n…",
    "mainImageUrl": "https://…/photo.jpg", "mainImageAlt": "…",
    "videoUrl": "https://www.youtube.com/watch?v=…",
    "gallery": [{"url": "https://…/1.jpg", "alt": "…", "caption": "…"}],
    "status": "draft" }'

# Edit / publish / unpublish / delete (PATCH is partial)
curl -X PATCH -H "Authorization: Bearer $CMS_API_TOKEN" -H "Content-Type: application/json" \
  https://luciana-rev.com/api/cms/posts/<id>/ -d '{"status":"published"}'
curl -X PATCH …/api/cms/posts/<id>/ -d '{"status":"draft"}'
curl -X DELETE -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/posts/<id>/

# Pictures & videos: list, register by URL, upload file (≤4MB), edit, delete
curl -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/media/
curl -X POST -H "Authorization: Bearer $CMS_API_TOKEN" -H "Content-Type: application/json" \
  https://luciana-rev.com/api/cms/media/ \
  -d '{"url":"https://…/photo.jpg","kind":"image","alt":"…","caption":"…","isPublic":true}'
curl -X POST -H "Authorization: Bearer $CMS_API_TOKEN" \
  -F file=@photo.jpg -F alt="…" -F caption="…" -F isPublic=true \
  https://luciana-rev.com/api/cms/media/upload/
curl -X PATCH …/api/cms/media/<id>/ -d '{"caption":"New caption","isPublic":false}'
curl -X DELETE -H "Authorization: Bearer $CMS_API_TOKEN" https://luciana-rev.com/api/cms/media/<id>/
```

Post fields: `title` (required), `slug` (auto from title), `excerpt`,
`body`, `category` (`outreach|education|widows|news|partnerships`),
`author`, `status` (`draft|published`), `isFeatured`, `mainImageUrl`,
`mainImageAlt`, `videoUrl` (YouTube/Vimeo only), `videoFileUrl`,
`gallery[]`, `publishedAt` (ISO; defaults to now on publish).
Public reads without a token: `GET /api/cms/posts/?public=1`,
`GET /api/cms/media/?public=1` (published/public only).

Upload note: the multipart route is capped at 4MB by Vercel's function
body limit. Larger files: upload in the admin UI (direct-to-Blob, up to
100MB), or register an already-hosted URL. Video embeds have no limit.

## Architecture

- `src/lib/cms/store.ts` — Neon Postgres (auto-schema + one-time seed
  migration); seed fallback before setup; JSON file store in local dev
  only (`.cms-local.json`, gitignored, disabled in production).
- `src/lib/cms/auth.ts` + `core.mjs` — scrypt/plain password check,
  HMAC-signed httpOnly session cookie (7 days, SameSite=Lax), Bearer
  API token, CSRF header+origin check on cookie mutations, login
  throttle (10 attempts / 15 min per IP per instance).
- `src/app/api/cms/**` — REST CRUD + Blob upload routes.
- `src/app/admin/` — login-first admin UI. `src/app/news/**`,
  `src/app/gallery/` — public pages in site style.
- Tests: `npm test` (auth/slug/embed units) and
  `node scripts/test-cms-api.mjs` against a running server with test
  env (unauthenticated-rejected + full CRUD). See that file's header.

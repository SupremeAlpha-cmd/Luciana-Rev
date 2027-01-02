# Luciana-Rev CMS — posting news, pictures and videos

The CMS is **Sanity**, already wired into the site. Editors work at:

**https://luciana-rev.com/studio/**

Login-first: Sanity requires an invited account before any editor is
shown. There is no public or pre-login editor, and drafts are never
visible on the website until published.

## Posting a story (editor guide)

1. Open `/studio/` and sign in.
2. **News & Stories → +** (create).
3. Fill in:
   - **Title**, then click **Generate** for the web address (slug).
   - **Category** and **Excerpt** (the short summary on cards).
   - **Main picture** — upload, set the focal point (hotspot), and
     write alternative text describing the picture.
   - **Video** — paste a YouTube/Vimeo link (preferred), or upload a
     short MP4/WebM clip.
   - **Body Content** — write the story; use **+** to insert pictures
     or videos between paragraphs.
   - **Picture gallery** — extra pictures shown at the end of the post.
4. Click **Publish**. The post appears on `/news/` immediately
   (no redeploy needed).
5. To edit later: open the story, change, **Publish** again.
   To remove: **⋯ → Delete** (or Unpublish to keep a draft).

### Pictures and video tips

- Pictures are stored on Sanity's CDN and resized automatically —
  upload the original, don't pre-shrink.
- Always write **alternative text**: it helps blind visitors and
  search engines.
- Long videos belong on YouTube (unlisted is fine) with the link
  pasted in — direct uploads are for short clips, and they cost
  visitors mobile data.
- Only YouTube/Vimeo links embed; other video links are rejected in
  the editor so nothing broken can publish.

## One-time setup (Javin)

The Sanity project already exists (`zw6fa5ys`, dataset `production`)
and the live site already reads from it. Remaining steps:

1. **Confirm who owns the Sanity project.** Sign in at
   https://www.sanity.io/manage and confirm project `zw6fa5ys` is
   under an account the foundation controls. If it belongs to a
   developer's personal account, transfer it or create a foundation
   project and set the env vars below.
2. **Invite editors:** sanity.io/manage → project → Members → Invite.
   Give foundation editors the **Editor** role (not Administrator).
   Each editor signs in at `/studio/` with their own account.
3. **CORS origins:** sanity.io/manage → project → API → CORS origins.
   Add `https://luciana-rev.com` (allow credentials) so the Studio
   works on the live domain. Add `http://localhost:3000` for local
   development if needed.
4. **Delete the test post:** the dataset currently contains a
   published "TEST BLOG" story, which is live on `/news/` today.
   Delete it in the Studio (News & Stories → TEST BLOG → ⋯ → Delete).
5. **Env vars (optional):** defaults are built in. To point at a
   different project, set in Vercel and redeploy:
   `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`,
   `NEXT_PUBLIC_SANITY_API_VERSION`. No write token is needed on the
   website — it only reads published content.

## How it works

- Schema: `sanity/schemaTypes/story.ts` (title, slug, category,
  excerpt, main picture, video link/file, gallery, rich body with
  inline pictures/videos).
- Studio: `sanity.config.ts`, mounted at `/studio`
  (`src/app/studio/[[...tool]]/`).
- Public pages: `/news/` and `/news/<slug>/` render CMS posts in site
  style; the two seed posts in `src/data/news.ts` always show
  alongside CMS posts so existing content never disappears.
- Images: Sanity image CDN with hotspot cropping
  (`sanity/lib/image.ts`).
- Video embeds are restricted to YouTube (privacy-enhanced
  youtube-nocookie) and Vimeo, parsed in `src/lib/news.ts`.

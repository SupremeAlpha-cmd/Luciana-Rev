import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, formatStoryDate, type StoryCard } from "@/lib/news";

/** Server-rendered news grid — published CMS stories, newest first. */
export function NewsGrid({ stories }: { stories: StoryCard[] }) {
  if (stories.length === 0) {
    return (
      <p className="mx-auto mt-12 max-w-xl text-center text-base leading-relaxed text-text-muted">
        No stories published yet. Check back soon — updates from our projects
        and the communities we serve will appear here.
      </p>
    );
  }
  return (
    <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map((post) => {
        const hasVideo = Boolean(post.videoUrl || post.videoFileUrl);
        return (
          <Link
            key={post.id}
            href={`/news/${post.slug}/`}
            className="elevation-1 glass-card group flex min-w-0 flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:shadow-md"
          >
            {post.mainImageUrl ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-100/50 dark:bg-primary-950/50">
                <Image
                  src={post.mainImageUrl}
                  alt={post.mainImageAlt || post.title}
                  fill
                  sizes="(max-width:640px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {hasVideo ? (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#241038]/85 px-3 py-1 text-xs font-bold text-white">
                    ▶ Video
                  </span>
                ) : null}
              </div>
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#241038] px-6 text-center">
                <span className="font-display text-lg italic leading-snug text-[#f3c86a]">
                  Giving Hope. Changing Lives.
                </span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-gold-700 dark:text-gold-400">
                {post.category ? <span>{CATEGORY_LABELS[post.category] ?? post.category}</span> : null}
                {post.isFeatured ? (
                  <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-gold-800 dark:bg-gold-500/20 dark:text-gold-300">
                    Featured
                  </span>
                ) : null}
              </p>
              <h3 className="mt-2 break-words font-display text-xl font-semibold leading-snug text-primary-950 transition-colors group-hover:text-primary-700 dark:text-white dark:group-hover:text-gold-300">
                {post.title}
              </h3>
              {post.excerpt ? (
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
                  {post.excerpt}
                </p>
              ) : (
                <span className="flex-1" />
              )}
              <p className="mt-4 flex items-center justify-between gap-3">
                {post.publishedAt ? (
                  <time dateTime={post.publishedAt} className="text-sm text-text-muted">
                    {formatStoryDate(post.publishedAt)}
                  </time>
                ) : (
                  <span />
                )}
                <span className="inline-flex min-h-[48px] items-center text-sm font-bold text-gold-700 dark:text-gold-400">
                  Read more →
                </span>
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

import { videoEmbedUrl } from "@/lib/news";

/** Responsive 16:9 video — YouTube/Vimeo embed or uploaded file. */
export function StoryVideo({
  embedUrl,
  fileUrl,
  caption,
  title,
}: {
  embedUrl?: string | null;
  fileUrl?: string | null;
  caption?: string;
  title: string;
}) {
  const embed = videoEmbedUrl(embedUrl);
  if (!embed && !fileUrl) return null;
  return (
    <figure className="my-8">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-border-base bg-[#241038] dark:border-white/10">
        {embed ? (
          <iframe
            src={embed}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <video
            src={fileUrl ?? undefined}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full"
          />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm text-text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

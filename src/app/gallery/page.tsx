import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { listMedia } from "@/lib/cms/store";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs and videos from the activities, projects and community programmes of LUCIANA-REV CHARITY FOUNDATION.",
  path: "/gallery/",
});

export default async function GalleryPage() {
  const media = await listMedia(true);
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Gallery"
          title="See Our Work"
          description="Photographs and videos from our activities, projects and community programmes."
        />

        {media.length === 0 ? (
          <div className="mx-auto mt-12 max-w-5xl text-center">
            <div className="elevation-1 glass-card rounded-3xl p-8 sm:p-12">
              <h3 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
                Gallery Coming Soon
              </h3>
              <p className="mt-4 text-text-muted">
                We are currently compiling photographs and videos from our latest
                community projects.
              </p>
              <p className="mt-3 text-sm font-medium italic text-text-muted">
                Note: All photographs and stories involving beneficiaries will be shared
                respectfully and with appropriate consent.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {media.map((item) => (
                <figure key={item.id} className="min-w-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-base bg-[#241038] dark:border-white/10">
                    {item.kind === "video" ? (
                      <video
                        src={item.url}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={item.alt || item.caption || "Gallery video"}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.alt || item.caption || "Luciana-Rev gallery picture"}
                        fill
                        sizes="(max-width:640px) 50vw, 340px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  {item.caption ? (
                    <figcaption className="mt-2 break-words text-sm text-text-muted">
                      {item.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-xl text-center text-sm font-medium italic text-text-muted">
              All photographs and stories involving beneficiaries are shared respectfully
              and with appropriate consent.
            </p>
          </>
        )}
      </div>
    </main>
  );
}

import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs and videos from the activities, projects and community programmes of LUCIANA-REV CHARITY FOUNDATION.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Gallery"
          title="See Our Work"
          description="Photographs and videos from our activities, projects and community programmes."
        />

        <div className="mx-auto mt-12 max-w-5xl text-center">
          <div className="elevation-1 glass-card rounded-3xl p-12">
            <h3 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
              Gallery Coming Soon
            </h3>
            <p className="mt-4 text-text-muted">
              We are currently compiling photographs and videos from our latest
              community projects. 
            </p>
            <p className="mt-3 font-medium italic text-sm text-text-muted">
              Note: All photographs and stories involving beneficiaries will be shared respectfully and with appropriate consent.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
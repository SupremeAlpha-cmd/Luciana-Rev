import { SectionHeading } from "@/components/SectionHeading";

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
          <div className="rounded-md border border-primary-200 bg-mist p-12 elevation-1">
            <h3 className="font-display text-2xl font-semibold text-primary-900">
              Gallery Coming Soon
            </h3>
            <p className="mt-4 text-ink/70">
              We are currently compiling photographs and videos from our latest
              community projects. 
            </p>
            <p className="mt-2 text-ink/70 font-semibold italic text-sm">
              Note: All photographs and stories involving beneficiaries will be shared respectfully and with appropriate consent.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
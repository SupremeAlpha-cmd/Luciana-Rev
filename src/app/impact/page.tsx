import { SectionHeading } from "@/components/SectionHeading";

export default function ImpactPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Impact"
          title="Every Act of Kindness Matters"
        />

        <div className="prose-site mx-auto mt-12 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-ink/80">
            We believe impact is not only measured by numbers.
          </p>
          
          <div className="my-12 space-y-4 font-display text-2xl font-semibold italic text-primary-800">
            <p>It is measured by the widow who receives hope.</p>
            <p>The child who gets an opportunity to learn.</p>
            <p>The family that receives help during a difficult period.</p>
            <p>The woman who learns a skill and starts building her own livelihood.</p>
            <p>The community that discovers that it has not been forgotten.</p>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-ink/80">
            As our programmes develop, we will publish verified information about
            our projects and the people reached.
          </p>
          
          <div className="mt-8 rounded-md bg-mist p-6 border border-primary-200">
            <p className="font-bold text-primary-900 mb-0">
              We will never publish made-up numbers. Our impact figures will be
              based on our actual work.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
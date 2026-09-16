import { PageIntro } from "@/components/PageIntro";
import { values } from "@/data/values";

export default function ValuesPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="Our Values"
      >
        <p>What we stand for — the principles that shape everything we do.</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-primary-100 bg-mist p-6 sm:p-8"
              >
                <h2 className="font-display text-xl font-semibold text-primary-900">
                  {value.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink/75">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
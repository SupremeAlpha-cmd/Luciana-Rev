import { PageIntro } from "@/components/PageIntro";
import { values } from "@/data/values";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Values",
  description:
    "What LUCIANA-REV CHARITY FOUNDATION stands for — the principles that shape everything we do.",
  path: "/about/values/",
});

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
                className="elevation-1 glass-card rounded-2xl p-6 sm:p-8"
              >
                <h2 className="font-display text-xl font-semibold text-primary-950 dark:text-white">
                  {value.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-muted">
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
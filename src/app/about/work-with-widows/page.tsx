import { CTABanner } from "@/components/CTABanner";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work with Widows",
  description:
    "Standing with widows — compassion rather than judgement, from LUCIANA-REV CHARITY FOUNDATION.",
  path: "/about/work-with-widows/",
});

export default function WorkWithWidowsPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="Our Work with Widows"
      >
        <p>Standing with widows — compassion rather than judgement.</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site prose-site max-w-4xl">
          <p>
            At LUCIANA-REV CHARITY FOUNDATION, widows are an important part of
            our mission.
          </p>
          <p>
            We recognise that losing a spouse can create emotional, financial
            and social challenges, particularly when a woman is responsible for
            children or other family members.
          </p>
          <p>
            We want to stand beside widows with compassion rather than
            judgement.
          </p>
          <p>
            Our goal is not simply to give temporary assistance. Where possible,
            we want to help widows move towards independence through skills,
            education, livelihood opportunities, mentoring and practical
            support.
          </p>
          <div className="elevation-1 glass-card rounded-2xl p-8 text-center">
            <p className="font-display text-2xl font-semibold italic text-gold-700 dark:text-gold-400">
              Every widow has a story. Every widow deserves dignity. Every widow
              deserves hope.
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
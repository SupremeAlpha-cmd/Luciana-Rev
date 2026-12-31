import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

const steps = [
  {
    number: "1",
    title: "Listen",
    text: "Listen to the needs of communities.",
  },
  {
    number: "2",
    title: "Identify",
    text: "Identify genuine areas of need.",
  },
  {
    number: "3",
    title: "Develop",
    text: "Develop practical programmes.",
  },
  {
    number: "4",
    title: "Partner",
    text: "Work with appropriate partners.",
  },
  {
    number: "5",
    title: "Resource",
    text: "Use available resources responsibly.",
  },
  {
    number: "6",
    title: "Monitor",
    text: "Monitor the outcomes of our projects.",
  },
  {
    number: "7",
    title: "Learn",
    text: "Learn from our experiences.",
  },
  {
    number: "8",
    title: "Improve",
    text: "Continue improving our services.",
  },
];

export const metadata = pageMetadata({
  title: "How We Work",
  description:
    "Compassion with responsibility — how LUCIANA-REV CHARITY FOUNDATION listens to communities, identifies genuine need and monitors outcomes.",
  path: "/about/how-we-work/",
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="How We Work"
      >
        <p>Compassion with responsibility. Good intentions must be matched
        with responsible action.</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site">
          <ol className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li
                key={step.number}
                className="elevation-1 glass-card rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-800 font-display text-lg font-bold text-gold-400 shadow-sm dark:bg-primary-700">
                  {step.number}
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-primary-950 dark:text-white">
                  {step.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-3xl text-center text-lg text-text-muted">
            Our goal is to create support that is meaningful, respectful and
            sustainable.
          </p>
        </div>
      </section>

      <section className="bg-surface-alt py-14 sm:py-16">
        <div className="container-site prose-site max-w-4xl">
          <h2>Transparency &amp; Accountability</h2>
          <p>Your trust matters.</p>
          <p>
            We understand that people who donate or partner with us want to know
            that their support is being used responsibly. We are committed to
            developing strong systems for financial responsibility, project
            monitoring and accountability.
          </p>
          <p>As the foundation grows, we intend to publish appropriate information about:</p>
          <ul>
            <li>Projects completed.</li>
            <li>Funds raised.</li>
            <li>How donations are used.</li>
            <li>Community programmes.</li>
            <li>Partnerships.</li>
            <li>Annual activities and achievements.</li>
          </ul>
          <p>
            We believe transparency builds trust, and trust is essential to
            meaningful charitable work.
          </p>
        </div>
      </section>
    </>
  );
}
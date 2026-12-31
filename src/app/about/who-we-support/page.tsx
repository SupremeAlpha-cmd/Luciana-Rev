import { CTABanner } from "@/components/CTABanner";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

const groups = [
  {
    title: "Widows and Vulnerable Women",
    text: "Many widows face financial hardship, social isolation and responsibility for their families.",
    body: [
      "We aim to provide compassionate support while creating opportunities for women to develop skills, access resources and become more self-reliant.",
    ],
  },
  {
    title: "Children",
    text: "Every child deserves safety, care, education and the opportunity to develop their potential.",
    body: [
      "Our future programmes may include educational support, essential supplies, wellbeing initiatives and community-based support for vulnerable children.",
    ],
  },
  {
    title: "Families Experiencing Poverty",
    text: "We aim to support families facing difficult circumstances.",
    body: [
      "We do this through practical assistance, referrals, empowerment and community support.",
    ],
  },
  {
    title: "Vulnerable Individuals",
    text: "We seek to identify people who may be facing serious hardship.",
    body: [
      "We aim to connect them with appropriate support wherever possible.",
    ],
  },
  {
    title: "Communities",
    text: "We believe that helping individuals is important, but strengthening communities can create longer-lasting change.",
    body: [
      "Our community development efforts work alongside people to identify needs and develop practical solutions.",
    ],
  },
];

export const metadata = pageMetadata({
  title: "Who We Support",
  description:
    "Reaching people who need help most — widows, children, families and communities supported by LUCIANA-REV CHARITY FOUNDATION.",
  path: "/about/who-we-support/",
});

export default function WhoWeSupportPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="Who We Support"
      >
        <p>Reaching people who need help most.</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-5xl space-y-6">
            {groups.map((group) => (
              <article
                key={group.title}
                className="elevation-1 glass-card rounded-2xl p-6 sm:p-8"
              >
                <h2 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
                  {group.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-muted">
                  {group.text}
                </p>
                <p className="mt-2 text-base leading-relaxed text-text-muted">
                  {group.body[0]}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-lg text-text-muted">
            Our work aims to reach the people who need it most — with dignity,
            compassion and respect.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
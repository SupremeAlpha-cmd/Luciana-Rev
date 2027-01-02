import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "LUCIANA-REV CHARITY FOUNDATION is a Nigeria-registered charity (CAC 8075036, incorporated 14 November 2024) serving widows, vulnerable children, women and families through relief and empowerment.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="About Us"
          title="Who We Are"
        />

        {/* Founder story entry */}
        <Link
          href="/about/founder/"
          className="group mx-auto mt-12 flex max-w-3xl flex-col gap-6 rounded-3xl bg-[#241038] p-8 text-white transition-colors hover:bg-[#2e1a4d] sm:flex-row sm:items-center sm:p-10"
        >
          <Image
            src="/images/logo-eagle.png"
            alt=""
            width={160}
            height={137}
            className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
          />
          <span>
            <span className="text-xs font-extrabold uppercase tracking-[.22em] text-[#d0992c]">
              About the founder
            </span>
            <span className="mt-2 block font-display text-2xl font-semibold leading-snug sm:text-3xl">
              The story behind Luciana-Rev
            </span>
            <span className="mt-3 block text-base leading-relaxed text-white/75">
              Behind every vision is a story — a journey of pain, resilience,
              faith and a determination to make a difference. &ldquo;My past
              does not define me, and my pain will not be wasted.&rdquo;
            </span>
            <span className="mt-4 inline-flex min-h-[48px] items-center text-base font-extrabold text-[#f3c86a] underline decoration-[#d0992c] decoration-2 underline-offset-4">
              Read her story →
            </span>
          </span>
        </Link>
        <div className="prose-site mx-auto mt-12 max-w-3xl">
          <p>
            <strong>LUCIANA-REV CHARITY FOUNDATION</strong> is a registered corporate
            body in Nigeria, incorporated through the Corporate Affairs Commission.
          </p>
          <ul className="!list-none !pl-0 space-y-1 font-medium text-text-main">
            <li>Registration Number: 8075036</li>
            <li>Date of Registration: 14 November 2024</li>
          </ul>
          <p className="mt-6">
            Our foundation exists to serve people who are experiencing poverty,
            vulnerability, hardship and social disadvantage.
          </p>
          <p>
            We believe charity should not only provide immediate relief. It should
            also help people regain confidence, develop skills, access
            opportunities and become more independent.
          </p>
          <p>Our approach is therefore based on two important principles:</p>
          <ul>
            <li>
              <strong>Relief</strong> — helping people through immediate
              difficulties.
            </li>
            <li>
              <strong>Empowerment</strong> — helping people build a more secure
              future.
            </li>
          </ul>
          <p>
            We want to build a foundation known for compassion, integrity,
            accountability and meaningful impact.
          </p>

          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">OUR VISION</h2>
          <h3 className="text-center !mt-2">A World Where No One Is Forgotten</h3>
          <p className="mt-6">
            Our vision is to see communities where vulnerable people are treated
            with dignity and given opportunities to thrive.
          </p>
          <p>We dream of a future where:</p>
          <ul>
            <li>Widows are supported and empowered.</li>
            <li>Children are protected and given opportunities to learn.</li>
            <li>Families facing poverty can access practical support.</li>
            <li>Vulnerable people can develop skills and become self-reliant.</li>
            <li>Communities can work together to overcome hardship.</li>
            <li>People in crisis can find hope and encouragement.</li>
            <li>
              Individuals and organisations around the world can come together to
              make a difference.
            </li>
          </ul>
          <p>
            Our long-term vision is to develop an organisation capable of
            creating positive change both in Nigeria and, through appropriate
            partnerships and development, in communities internationally.
          </p>

          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">OUR MISSION</h2>
          <h3 className="text-center !mt-2">Compassion in Action</h3>
          <p className="mt-6">
            Our mission is to identify people and communities facing hardship and
            provide practical, compassionate and sustainable support.
          </p>
          <p>We aim to:</p>
          <ul>
            <li>Support vulnerable families.</li>
            <li>Provide assistance to widows and vulnerable women.</li>
            <li>Support children and young people.</li>
            <li>Encourage education and skills development.</li>
            <li>Promote health and wellbeing.</li>
            <li>Provide emergency and humanitarian assistance where possible.</li>
            <li>Empower people towards financial independence.</li>
            <li>Support community development.</li>
            <li>Encourage volunteering and community participation.</li>
            <li>
              Build partnerships that increase our ability to serve people in need.
            </li>
          </ul>

          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">OUR VALUES</h2>
          <h3 className="text-center !mt-2">What We Stand For</h3>
          <div className="mt-8 space-y-6">
            {[
              {
                title: "Compassion",
                desc: "We treat every person with kindness, understanding and dignity.",
              },
              {
                title: "Dignity",
                desc: "We believe people experiencing poverty should never lose their dignity or sense of worth.",
              },
              {
                title: "Integrity",
                desc: "We are committed to honesty, responsibility and responsible use of resources.",
              },
              {
                title: "Empowerment",
                desc: "We want people not only to receive help but also to have opportunities to build better lives.",
              },
              {
                title: "Equality",
                desc: "We believe support should be provided fairly and without discrimination.",
              },
              {
                title: "Accountability",
                desc: "We aim to be transparent with our supporters, partners, volunteers and the communities we serve.",
              },
              {
                title: "Community",
                desc: "We believe lasting change happens when people work together.",
              },
              {
                title: "Hope",
                desc: "We believe difficult circumstances do not have to determine a person’s future.",
              },
            ].map((value) => (
              <div key={value.title} className="elevation-1 glass-card rounded-xl p-5">
                <h4 className="font-display text-lg font-semibold text-primary-950 dark:text-white">
                  {value.title}
                </h4>
                <p className="!mb-0 mt-1 text-text-muted">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
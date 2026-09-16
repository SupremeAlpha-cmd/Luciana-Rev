import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Welcome"
            title="Welcome to LUCIANA-REV CHARITY FOUNDATION"
            description="Giving Hope. Changing Lives."
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-ink/80">
            <p>
              At LUCIANA-REV CHARITY FOUNDATION, we believe that every person
              deserves dignity, compassion, hope and an opportunity to build a
              better future.
            </p>
            <p>
              We are committed to supporting vulnerable individuals, families,
              widows, children and communities facing hardship. Through
              compassion, practical support, empowerment and community
              development, we seek to bring hope to people who need it most.
            </p>
            <p>
              Our work is rooted in love, dignity, service and the belief that
              small acts of kindness can create lasting change.
            </p>
            <p>
              Our vision goes beyond borders. We aspire to develop partnerships
              with individuals, organisations, churches, businesses, volunteers
              and communities around the world so that together we can reach
              more people in need.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-primary-900 sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              To provide compassionate support, empowerment and opportunities for
              vulnerable people and communities, helping individuals move from
              hardship towards hope, dignity and self-reliance.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/donate/" variant="primary" size="lg">
              Donate Now
            </ButtonLink>
            <ButtonLink href="/get-involved/" variant="outlinePrimary" size="lg">
              Become a Volunteer
            </ButtonLink>
            <ButtonLink href="/programmes/" variant="outlinePrimary" size="lg">
              Our Programmes
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
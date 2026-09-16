import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";

export default function GetInvolvedPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Get Involved"
          title="You Can Make A Difference"
          description="You do not have to be wealthy to make a difference. Your time, skills, resources, encouragement or partnership can help someone who is going through a difficult season."
        />

        <div className="mx-auto mt-16 max-w-4xl space-y-16">
          {/* Donate Section */}
          <section className="flex flex-col items-center justify-between gap-8 rounded-md bg-primary-950 p-8 text-center sm:flex-row sm:text-left md:p-12 elevation-2">
            <div className="max-w-xl text-white">
              <h2 className="font-display text-3xl font-semibold">Donate</h2>
              <p className="mt-4 text-white/80">
                Your donation can help provide practical support to vulnerable
                people and communities.
              </p>
            </div>
            <div className="shrink-0">
              <ButtonLink href="/donate/" variant="white" size="lg">
                Donate Now
              </ButtonLink>
            </div>
          </section>

          {/* Volunteer Section */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-primary-900">
              Volunteer
            </h2>
            <p className="mt-4 text-lg text-ink/80">
              We welcome people who want to use their time and skills to support
              our work.
            </p>
            <div className="mt-8 rounded-md border border-primary-200 bg-mist p-8 elevation-1">
              <h3 className="font-semibold text-primary-900">
                Volunteers may be able to assist with:
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                {[
                  "Community projects",
                  "Fundraising",
                  "Events",
                  "Administrative support",
                  "Skills training",
                  "Outreach",
                  "Communications",
                  "Professional services",
                ].map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2 text-sm text-ink/80"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                    {role}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/contact/" variant="primary">
                  Become a Volunteer
                </ButtonLink>
              </div>
            </div>
          </section>

          {/* Partner With Us Section */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-primary-900">
              Partner With Us
            </h2>
            <p className="mt-4 text-lg text-ink/80">
              We welcome organisations and individuals who share our commitment to
              helping vulnerable people.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact/" variant="outlinePrimary">
                Become a Partner
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get Involved",
  description:
    "You can make a difference — donate, volunteer or partner with LUCIANA-REV CHARITY FOUNDATION.",
  path: "/get-involved/",
});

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
          <section className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-white/10 bg-primary-950 p-8 text-center sm:flex-row sm:text-left md:p-12 elevation-2">
            <div className="max-w-xl text-white">
              <h2 className="font-display text-3xl font-semibold">Donate</h2>
              <p className="mt-4 text-white/90">
                Your donation can help provide practical support to vulnerable
                people and communities.
              </p>
            </div>
            <div className="shrink-0">
              <ButtonLink href="/donate/" variant="gold" size="lg">
                Donate Now
              </ButtonLink>
            </div>
          </section>

          {/* Volunteer Section */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-primary-950 dark:text-white">
              Volunteer
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              We welcome people who want to use their time and skills to support
              our work.
            </p>
            <div className="elevation-1 glass-card mt-8 rounded-3xl p-8">
              <h3 className="font-semibold text-primary-950 dark:text-white">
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
                    className="flex items-center gap-2 text-sm font-medium text-text-main"
                  >
                    <span className="h-2 w-2 rounded-full bg-gold-500 shrink-0" />
                    {role}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/volunteer/" variant="primary">
                  Become a Volunteer
                </ButtonLink>
              </div>
            </div>
          </section>

          {/* Partner With Us Section */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-primary-950 dark:text-white">
              Partner With Us
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              We welcome organisations and individuals who share our commitment to
              helping vulnerable people.
            </p>
            <div className="mt-8">
              <ButtonLink href="/partner/" variant="outlinePrimary">
                Become a Partner
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
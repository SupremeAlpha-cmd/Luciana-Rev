import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { founder } from "@/data/founder";

export const metadata = pageMetadata({
  title: "About the Founder",
  description:
    "The story behind Luciana-Rev Charity Foundation: a journey of pain, resilience, faith and a determination to make a difference. “My past does not define me, and my pain will not be wasted.”",
  path: "/about/founder/",
});

/**
 * Founder story, supplied by the foundation and published faithfully.
 * No name/photo supplied yet — the eagle arch panel carries the design
 * until `founder.photo` / `founder.name` are set in src/data/founder.ts.
 */
export default function FounderPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#241038] text-white">
        <div className="container-site grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#d0992c]">
              About the founder
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">
              The story behind{" "}
              <em className="text-[#f3c86a]">Luciana-Rev</em> Charity
              Foundation
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Behind every vision is a story, and behind Luciana-Rev Charity
              Foundation is a journey of pain, resilience, faith and a
              determination to make a difference.
            </p>
            {founder.name ? (
              <p className="mt-6 text-base font-bold">
                {founder.name}
                <span className="block text-sm font-semibold text-[#f3c86a]">
                  {founder.role}
                </span>
              </p>
            ) : null}
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/5] rounded-t-[999px] rounded-b-3xl bg-[#2e1a4d]">
              {founder.photo ? (
                <Image
                  src={founder.photo.src}
                  alt={founder.photo.alt}
                  fill
                  priority
                  sizes="(max-width:1024px) 384px, 460px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
                  <Image
                    src="/images/logo-eagle.png"
                    alt=""
                    width={224}
                    height={191}
                    priority
                    className="h-40 w-40 object-contain sm:h-48 sm:w-48"
                  />
                  <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b9a8d4]">
                    Giving Hope. Changing Lives.
                    <span className="mt-1 block text-[#f3c86a]">
                      Restoring Human Dignity.
                    </span>
                  </p>
                </div>
              )}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-3xl border border-[#d0992c]/50"
            />
          </div>
        </div>
      </section>

      {/* Her journey */}
      <section className="bg-[#fbf9fd] py-14 dark:bg-[#0c0617] sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b57f1d]">
              Her journey
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#241038] dark:text-white sm:text-4xl">
              She refused to let her circumstances be the final definition of
              her life
            </h2>
            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#3d3350] dark:text-white/80 sm:text-[17px]">
              <p>
                The founder&rsquo;s journey has not been an easy one. Having
                experienced difficult circumstances growing up and living in
                her home country, she understands what it means to face
                disappointment, humiliation, emotional pain and situations
                that can make a person question their worth and future.
              </p>
              <p>
                Despite the challenges, painful experiences and personal
                struggles she encountered, she refused to allow her
                circumstances to become the final definition of her life. She
                continued to hold on to hope, believing that life could still
                have a greater purpose.
              </p>
              <p>
                Her experiences opened her heart to the struggles of others,
                particularly vulnerable individuals, disadvantaged families,
                women, children and people who feel forgotten, rejected or
                left behind by society.
              </p>
              <p>
                With a background in auxiliary training and a heart for
                service, she developed a strong desire to contribute
                positively to the lives of others. She believes that everyone
                deserves dignity, compassion, encouragement and an
                opportunity to live a better life, regardless of their
                background or circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The vision */}
      <section className="bg-[#f3ecfb] py-14 dark:bg-[#160c28] sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b57f1d]">
              The vision
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#241038] dark:text-white sm:text-4xl">
              Painful experiences, turned into purposeful action
            </h2>
            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#3d3350] dark:text-white/80 sm:text-[17px]">
              <p>
                This vision became the inspiration behind Luciana-Rev Charity
                Foundation. The foundation was established with the desire to
                bring hope, support and positive transformation to individuals
                and communities facing difficult circumstances. Its mission
                is to stand alongside vulnerable people, provide meaningful
                assistance, encourage personal development and help restore
                dignity and confidence.
              </p>
              <p>
                For the founder, this charity is more than an organisation. It
                represents a commitment to turn painful experiences into
                purposeful action, to give hope where there is despair and to
                remind people that their present circumstances do not have to
                determine their future.
              </p>
              <p>
                She believes that no one should be made to feel worthless
                because of their past, poverty, background or challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Her message */}
      <section className="bg-[#241038] py-14 text-white sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <Image
              src="/images/logo-eagle.png"
              alt=""
              width={112}
              height={96}
              className="mx-auto h-20 w-20 object-contain"
            />
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[.22em] text-[#d0992c]">
              Her message is simple
            </p>
            <blockquote className="mt-6 font-display text-2xl font-medium italic leading-[1.5] text-[#f7f4fc] sm:text-[32px] sm:leading-[1.45]">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
            <cite className="mt-8 block text-sm font-bold not-italic tracking-[.04em] text-[#b9a8d4]">
              — {founder.name ? `${founder.name}, ` : ""}FOUNDER,
              LUCIANA-REV CHARITY FOUNDATION
            </cite>
          </div>
        </div>
      </section>

      {/* Today + CTA */}
      <section className="bg-[#fbf9fd] py-14 dark:bg-[#0c0617] sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-base leading-[1.8] text-[#3d3350] dark:text-white/80 sm:text-[17px]">
              Today, through Luciana-Rev Charity Foundation, the founder is
              committed to building a legacy of compassion, restoration,
              empowerment and hope.
            </p>
            <p className="mt-6 font-display text-2xl font-semibold leading-snug text-[#241038] dark:text-white sm:text-3xl">
              {founder.closing}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/donate/"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[#d0992c] px-8 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white"
              >
                Donate now
              </Link>
              <Link
                href="/partner/"
                className="inline-flex min-h-[52px] items-center rounded-full border border-[#b9a8d4] px-8 text-base font-bold text-[#241038] transition-colors hover:bg-[#f3ecfb] dark:text-white dark:hover:bg-white/10"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

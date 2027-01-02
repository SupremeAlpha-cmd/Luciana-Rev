import Image from "next/image";
import Link from "next/link";
import { founder } from "@/data/founder";

/**
 * Homepage founder teaser. Until a founder photo is supplied the eagle
 * medallion carries the panel — no placeholder, no invented portrait.
 * When `founder.photo` is set in src/data/founder.ts it replaces the
 * medallion in the same arch frame.
 */
export function FounderTeaser() {
  return (
    <section className="bg-[#f7f4fc] py-14 dark:bg-[#110820] sm:py-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/5] rounded-t-[999px] rounded-b-3xl bg-[#241038]">
            {founder.photo ? (
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                fill
                sizes="(max-width:1024px) 384px, 480px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
                <Image
                  src="/images/logo-eagle.png"
                  alt=""
                  width={224}
                  height={191}
                  className="h-36 w-36 object-contain sm:h-44 sm:w-44"
                />
                <p className="font-display text-xl italic leading-snug text-[#f3c86a]">
                  &ldquo;My past does not define me, and my pain will not be
                  wasted.&rdquo;
                </p>
              </div>
            )}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-3xl border border-[#d0992c]/50"
          />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b57f1d]">
            About the founder
          </p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-[1.1] text-[#241038] dark:text-white sm:text-5xl">
            The story behind{" "}
            <em className="text-[#b57f1d]">Luciana-Rev</em>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3d3350] dark:text-white/75 sm:text-lg">
            Behind every vision is a story, and behind Luciana-Rev Charity
            Foundation is a journey of pain, resilience, faith and a
            determination to make a difference.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3d3350] dark:text-white/75">
            Having experienced difficult circumstances growing up, our founder
            understands what it means to face disappointment and situations
            that can make a person question their worth and future — and she
            refused to allow her circumstances to become the final definition
            of her life.
          </p>
          {founder.name ? (
            <p className="mt-5 text-base font-bold text-[#241038] dark:text-white">
              {founder.name}
              <span className="block text-sm font-semibold text-[#b57f1d]">
                {founder.role}
              </span>
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/about/founder/"
              className="inline-flex min-h-[52px] items-center rounded-full bg-[#241038] px-8 text-base font-extrabold text-white transition-colors hover:bg-[#b57f1d] dark:bg-[#d0992c] dark:text-[#241038] dark:hover:bg-[#b57f1d] dark:hover:text-white"
            >
              Read her story →
            </Link>
            <Link
              href="/donate/"
              className="inline-flex min-h-[52px] items-center rounded-full border border-[#b9a8d4] px-8 text-base font-bold text-[#241038] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/10"
            >
              Stand with her work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

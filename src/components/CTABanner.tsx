import { ButtonLink } from "./Button";

export function CTABanner() {
  return (
    <section className="bg-primary-800 py-16 sm:py-20">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="h-10 w-10 text-gold-400"
          fill="currentColor"
        >
          <path d="M24 36s-10-6.8-10-13.4c0-2.6 2.1-4.6 4.6-4.6 1.8 0 3.4 1 4.2 2.5h2.4c.8-1.5 2.4-2.5 4.2-2.5 2.5 0 4.6 2 4.6 4.6 0 6.6-10 13.4-10 13.4z" />
        </svg>
        <div>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Give today. Help someone tomorrow. Change a life.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Your generosity can help us reach someone who needs food, education,
            skills, encouragement or practical support.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href="/donate/" variant="gold" size="lg">
            Donate Now
          </ButtonLink>
          <ButtonLink href="/volunteer/" variant="outlineWhite" size="lg">
            Become a Volunteer
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
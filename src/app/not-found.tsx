import Link from "next/link";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <p className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
        Error 404
      </p>
      <h1 className="font-display text-4xl font-semibold text-primary-900 sm:text-5xl">
        Page not found
      </h1>
      <p className="max-w-md text-lg text-ink/70">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <ButtonLink href="/" variant="purple" size="lg">
          Back to Home
        </ButtonLink>
        <Link
          href="/contact/"
          className="inline-flex items-center rounded-full border-2 border-primary-700 px-8 py-4 text-base font-semibold text-primary-700 transition-colors hover:bg-primary-50"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
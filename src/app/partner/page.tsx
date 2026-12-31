import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

const partners = [
  "International charitable organisations",
  "Community organisations",
  "Businesses",
  "Churches and faith-based organisations",
  "Foundations",
  "Volunteers",
  "Professionals",
  "Donors and philanthropists",
  "Community leaders",
];

export const metadata = pageMetadata({
  title: "Partner With Us",
  description:
    "Partner with LUCIANA-REV CHARITY FOUNDATION — we welcome organisations and individuals who share our commitment to helping vulnerable people.",
  path: "/partner/",
});

export default function PartnerPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get Involved"
        title="Partner With Us"
      >
        <p>
          We welcome organisations and individuals who share our commitment to
          helping vulnerable people.
        </p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="prose-site">
            <p>
              Partnership lies at the heart of our vision. As our capacity
              grows, we hope to collaborate with:
            </p>
            <ul>
              {partners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
            <p>
              Together, we can reach further, serve better and create greater
              impact.
            </p>
          </div>
          <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-primary-800 to-primary-950 p-8 text-white elevation-2 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">
              Let&apos;s talk
            </h2>
            <p className="mt-3 text-white/90">
              If your organisation or church shares our commitment to
              supporting vulnerable communities, we would love to hear from
              you.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-primary-950 transition-all hover:bg-gold-400 hover:shadow-md"
              >
                Contact Us
              </Link>
              <Link
                href="/donate/"
                className="rounded-xl border-2 border-white/80 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Support Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
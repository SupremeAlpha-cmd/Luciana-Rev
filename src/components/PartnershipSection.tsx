import Link from "next/link";
import { projects } from "@/data/projects";

export const partnerTypes = [
  { title: "Corporate & CSR", line: "Sponsor a project, match employee giving, or fund a programme as part of your social responsibility." },
  { title: "Churches & faith groups", line: "Stand with widows, children and families through giving, volunteering and community outreach." },
  { title: "Schools", line: "Partner on education support, school supplies and opportunities for vulnerable children." },
  { title: "NGOs & community groups", line: "Combine reach and local knowledge so help gets to the people who need it most." },
  { title: "Diaspora champions", line: "Give from wherever you are and rally others abroad behind a named project at home." },
  { title: "In-kind & professional", line: "Offer goods, skills or professional services — building, health, teaching, legal, media and more." },
];

export function PartnershipSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-[#241038] py-14 text-white sm:py-20">
      <div className="container-site">
        <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#d0992c]">Partnership</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            We&apos;re open for <em className="text-[#d0992c]">partnership</em>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/75">
            Some work is bigger than one gift. Partner with us to build a
            school, an orphanage, a hospital and a workshop — and to stand
            with the people they will serve.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnerTypes.map((t) => (
            <article key={t.title} className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur">
              <h3 className="font-display text-xl font-semibold">{t.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/70">{t.line}</p>
            </article>
          ))}
        </div>

        {!compact && (
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Projects open for partnership">
            {projects.map((p) => (
              <Link key={p.slug} href={`/partner/?project=${p.slug}`}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#b9a8d4]/50 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10">
                {p.title}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/partner/" className="inline-flex min-h-[52px] items-center rounded-full bg-[#d0992c] px-8 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white">
            Partner with us →
          </Link>
          <Link href="/donate/" className="inline-flex min-h-[52px] items-center rounded-full border border-white/40 px-8 text-base font-bold text-white transition-colors hover:bg-white/10">
            Donate instead
          </Link>
        </div>
      </div>
    </section>
  );
}

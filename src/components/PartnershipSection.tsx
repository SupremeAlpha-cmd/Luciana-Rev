import Link from "next/link";
import {
  Buildings,
  Church,
  GraduationCap,
  UsersThree,
  GlobeHemisphereWest,
  HandHeart,
  BookOpen,
  HouseLine,
  FirstAid,
  Hammer,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { projects } from "@/data/projects";

export type PartnerType = {
  slug: string;
  title: string;
  line: string;
  /** What this partner typically brings — no promised benefits. */
  brings: string;
  /** Ongoing projects this type most naturally stands behind. */
  projectSlugs: string[];
  icon: Icon;
  accent: string;
};

export const partnerTypes: PartnerType[] = [
  {
    slug: "corporate-csr",
    title: "Corporate & CSR",
    line: "Sponsor a project, match employee giving, or fund a programme as part of your social responsibility.",
    brings: "Funding, matched giving, staff volunteering",
    projectSlugs: ["school", "workshop"],
    icon: Buildings,
    accent: "#d0992c",
  },
  {
    slug: "churches-faith",
    title: "Churches & faith groups",
    line: "Stand with widows, children and families through giving, volunteering and community outreach.",
    brings: "Giving, volunteers, outreach, prayer",
    projectSlugs: ["orphanage", "hospital"],
    icon: Church,
    accent: "#b9a8d4",
  },
  {
    slug: "schools",
    title: "Schools",
    line: "Partner on education support, school supplies and opportunities for vulnerable children.",
    brings: "Supplies, mentoring, shared learning",
    projectSlugs: ["school"],
    icon: GraduationCap,
    accent: "#f3c86a",
  },
  {
    slug: "ngos-community",
    title: "NGOs & community groups",
    line: "Combine reach and local knowledge so help gets to the people who need it most.",
    brings: "Local knowledge, referrals, joint programmes",
    projectSlugs: ["hospital", "orphanage"],
    icon: UsersThree,
    accent: "#9f75cf",
  },
  {
    slug: "diaspora-champions",
    title: "Diaspora champions",
    line: "Give from wherever you are and rally others abroad behind a named project at home.",
    brings: "Regular giving, fundraising, advocacy abroad",
    projectSlugs: ["school", "orphanage", "hospital", "workshop"],
    icon: GlobeHemisphereWest,
    accent: "#e5dcf4",
  },
  {
    slug: "in-kind-professional",
    title: "In-kind & professional",
    line: "Offer goods, skills or professional services — building, health, teaching, legal, media and more.",
    brings: "Goods, skills, professional time",
    projectSlugs: ["workshop", "hospital"],
    icon: HandHeart,
    accent: "#c48418",
  },
];

export const projectIcons: Record<string, Icon> = {
  school: BookOpen,
  orphanage: HouseLine,
  hospital: FirstAid,
  workshop: Hammer,
};

const projectTitle = (slug: string) =>
  projects.find((p) => p.slug === slug)?.title.replace("Building a ", "").replace("Building an ", "") ?? slug;

export function PartnershipSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-[#241038] py-12 text-white sm:py-20">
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
          {partnerTypes.map((t) => {
            const Icon = t.icon;
            return (
              <article
                key={t.slug}
                className="flex flex-col rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur"
                style={{ borderTop: `3px solid ${t.accent}` }}
              >
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${t.accent}26`, color: t.accent }}
                  aria-hidden="true"
                >
                  <Icon size={26} weight="duotone" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">{t.title}</h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-white/70">{t.line}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  <span className="font-bold text-white/85">You bring:</span> {t.brings}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  <span className="font-bold text-white/85">Stand behind:</span>{" "}
                  {t.projectSlugs.map(projectTitle).join(" · ")}
                </p>
                <Link
                  href={`/partner/?type=${t.slug}#partner-enquiry`}
                  className="mt-4 inline-flex min-h-[48px] items-center text-base font-extrabold underline decoration-2 underline-offset-4"
                  style={{ color: t.accent, textDecorationColor: t.accent }}
                >
                  Partner as {t.title.toLowerCase()} →
                </Link>
              </article>
            );
          })}
        </div>

        {!compact && (
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Projects open for partnership">
            {projects.map((p) => {
              const Icon = projectIcons[p.slug];
              return (
                <Link key={p.slug} href={`/partner/?project=${p.slug}#partner-enquiry`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#b9a8d4]/50 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10">
                  {Icon ? <Icon size={18} weight="duotone" aria-hidden="true" /> : null}
                  {p.title}
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link href="/partner/" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#d0992c] px-8 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white">
            Partner with us →
          </Link>
          <Link href="/donate/" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-8 text-base font-bold text-white transition-colors hover:bg-white/10">
            Donate instead
          </Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PartnershipSection, projectIcons } from "@/components/PartnershipSection";
import { PartnerEnquiryForm } from "@/components/PartnerEnquiryForm";
import { projects, isProjectSlug } from "@/data/projects";

export const metadata = pageMetadata({
  title: "Partner With Us",
  description:
    "We're open for partnership. Corporate and CSR, churches, schools, NGOs, diaspora champions and in-kind partners can help Luciana-Rev build a school, an orphanage, a hospital and a workshop.",
  path: "/partner/",
});

const steps = [
  { title: "1. Enquiry", line: "Tell us who you are and how you'd like to partner using the form below." },
  { title: "2. Conversation", line: "We talk through the project, what you can offer, and what a good partnership looks like." },
  { title: "3. Agreement & updates", line: "We agree the scope in writing and keep you updated as the work progresses." },
];

export default async function PartnerPage({ searchParams }: { searchParams: Promise<{ project?: string; type?: string }> }) {
  const params = await searchParams;
  return (
    <>
      <section className="bg-[#f7f4fc] py-14 dark:bg-[#0c0617] sm:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b57f1d]">Get involved · Partnership</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-[#241038] dark:text-white sm:text-6xl">
              We&apos;re open for <em className="text-[#b57f1d]">partnership</em>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#3d3350] dark:text-white/75 sm:text-lg">
              Businesses, churches, schools, NGOs, diaspora champions and
              skilled professionals — there is a place for you in this work.
              Partner on a named project, or stand with the foundation as a whole.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#partner-enquiry" className="inline-flex min-h-[52px] items-center rounded-full bg-[#b57f1d] px-8 text-base font-extrabold text-white transition-colors hover:bg-[#241038]">
                Partner with us →
              </a>
              <Link href="/donate/" className="inline-flex min-h-[52px] items-center rounded-full border border-[#b9a8d4] px-8 text-base font-bold text-[#241038] transition-colors hover:bg-white dark:text-white dark:hover:bg-white/10">
                Donate
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[16/10] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl sm:aspect-[4/5]">
            <Image src="/images/hero-children.jpg" alt="Children supported through Luciana-Rev" fill priority sizes="(max-width:1024px) 100vw, 480px" className="object-cover object-top" />
          </div>
        </div>
      </section>

      <PartnershipSection compact />

      <section className="bg-white py-14 dark:bg-[#150a28] sm:py-20">
        <div className="container-site">
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#b57f1d]">Sponsor a project</p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-[#241038] dark:text-white">Ongoing Projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p) => (
              <article key={p.slug} className="overflow-hidden rounded-3xl border border-[#b9a8d4]/40 bg-[#f7f4fc] dark:border-white/10 dark:bg-white/5">
                <div className="relative aspect-[4/3]"><Image src={p.image} alt={p.alt} fill sizes="(max-width:640px) 100vw, 300px" className="object-cover" /></div>
                <div className="p-5">
                  <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.18em] text-[#b57f1d]">
                    {(() => { const Icon = projectIcons[p.slug]; return Icon ? <Icon size={18} weight="duotone" aria-hidden="true" /> : null; })()}
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#241038] dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#3d3350] dark:text-white/70">{p.line}</p>
                  <Link href={`/partner/?project=${p.slug}#partner-enquiry`} className="mt-3 inline-flex min-h-[48px] items-center text-base font-bold text-[#241038] underline decoration-[#b57f1d] decoration-2 underline-offset-4 dark:text-white">
                    Partner on this →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {steps.map((s) => (
              <article key={s.title} className="rounded-3xl border border-[#b9a8d4]/40 bg-[#f7f4fc] p-6 dark:border-white/10 dark:bg-white/5">
                <h3 className="font-display text-xl font-semibold text-[#241038] dark:text-white">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3d3350] dark:text-white/70">{s.line}</p>
              </article>
            ))}
          </div>

          <div id="partner-enquiry" className="mx-auto mt-14 max-w-3xl scroll-mt-24">
            <PartnerEnquiryForm initialProject={isProjectSlug(params.project) ? params.project : "general"} initialType={params.type} />
          </div>
        </div>
      </section>
    </>
  );
}

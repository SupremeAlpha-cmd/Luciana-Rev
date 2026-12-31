import { headers } from "next/headers";
import { pageMetadata } from "@/lib/seo";
import { DonateExperience } from "@/components/DonateExperience";
import { currencyForCountry } from "@/lib/currency";
import { isProjectSlug } from "@/data/projects";

export const metadata = pageMetadata({
  title: "Donate",
  description:
    "Donate securely to LUCIANA-REV CHARITY FOUNDATION via Flutterwave in naira, dollars or pounds. Support building a school, an orphanage, a hospital and a workshop.",
  path: "/donate/",
});

export default async function DonatePage({ searchParams }: { searchParams: Promise<{ frequency?: string; project?: string }> }) {
  const params = await searchParams;
  const country = (await headers()).get("x-vercel-ip-country");
  const detected = currencyForCountry(country);
  return (
    <main>
      <DonateExperience
        initialCurrency={detected ?? "NGN"}
        currencyDetected={Boolean(detected)}
        initialFrequency={params.frequency === "monthly" ? "monthly" : "once"}
        initialProject={isProjectSlug(params.project) ? params.project : "general"}
      />
    </main>
  );
}

import type { Metadata } from "next";
import { DonationOutcome, type DonationOutcomeKind } from "@/components/DonationOutcome";
import { isValidDonation, verifyTransaction } from "@/lib/flutterwave";
import { formatMoney, isCurrency } from "@/lib/currency";
import { donorEmailConfigured } from "@/lib/donor-email";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Donation status",
  alternates: { canonical: "/donate/callback/" },
  robots: { index: false, follow: false },
};

export default async function DonateCallback({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; tx_ref?: string; transaction_id?: string }>;
}) {
  const params = await searchParams;
  const tx = params.transaction_id ? await verifyTransaction(params.transaction_id) : null;

  // Success is only claimed after server-side verification with Flutterwave.
  const verified = params.status === "successful" && isValidDonation(tx, params.tx_ref);
  const cancelled = params.status === "cancelled" || params.status === "canceled";
  const pending =
    !verified &&
    (params.status === "pending" ||
      params.status === "processing" ||
      tx?.status === "pending" ||
      // Redirect says successful but verification has not confirmed it yet.
      params.status === "successful");

  const kind: DonationOutcomeKind = verified ? "success" : pending ? "pending" : "failed";
  const amount = tx ? Number(tx.amount) : NaN;
  const amountLabel =
    kind !== "failed" && Number.isFinite(amount) && amount > 0
      ? formatMoney(amount, isCurrency(tx?.currency) ? tx.currency : "NGN")
      : undefined;

  return (
    <DonationOutcome
      kind={kind}
      cancelled={cancelled}
      amountLabel={amountLabel}
      reference={tx?.tx_ref ?? params.tx_ref}
      thankYouEmail={donorEmailConfigured()}
    />
  );
}

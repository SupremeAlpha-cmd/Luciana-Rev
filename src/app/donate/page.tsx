import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string; frequency?: string }>;
}) {
  const params = await searchParams;
  const amount = Number(params.amount);
  const hasAmount = Number.isFinite(amount) && amount > 0;
  const frequency = params.frequency === "monthly" ? "monthly" : "one-time";
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Donate"
          title="Give Hope Today"
          description="Your generosity can help us reach someone who needs food, education, skills, encouragement or practical support."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-start">
          <div className="prose-site">
            <p>Every contribution matters.</p>
            <p>
              Whether your gift is large or small, your support can become part
              of something bigger.
            </p>
            <p className="font-display text-2xl font-semibold italic text-gold-700 dark:text-gold-400 my-8">
              Give today. Help someone tomorrow. Change a life.
            </p>
            
            <h3 className="mt-12">Donation options</h3>
            <ul>
              <li>One-time donations.</li>
              <li>Monthly donations.</li>
              <li>Corporate giving.</li>
              <li>Fundraising partnerships.</li>
            </ul>
          </div>

          <div className="elevation-2 glass-card rounded-3xl p-6 sm:p-10">
            <div className="text-center">
              <h3 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
                Secure Donation
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Powered by Paystack
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {hasAmount ? (
                <p className="rounded-lg bg-surface-alt px-4 py-3 text-center text-sm font-medium text-text-main">
                  Your chosen gift: ₦{amount.toLocaleString("en-NG")}
                  {frequency === "monthly" ? " monthly" : " (one-time)"}
                </p>
              ) : null}

              <div className="rounded-2xl border-2 border-dashed border-primary-200/80 bg-surface-alt p-10 text-center text-text-muted dark:border-white/15">
                <span className="text-sm font-semibold">Paystack Payment Gateway</span>
                <p className="mt-1 text-xs text-text-muted">Card, Bank Transfer, USSD</p>
              </div>

              <div className="text-center">
                <Button variant="gold" size="lg" className="w-full" disabled>
                  Proceed to Payment
                </Button>
              </div>

              <p className="text-center text-xs text-text-muted">
                Important: The actual bank details, payment links or donation
                platforms will be active once official merchant verification is complete.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
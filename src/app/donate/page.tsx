import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export default function DonatePage() {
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
            <p className="font-display text-2xl font-semibold italic text-primary-800 my-8">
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

          <div className="rounded-md border border-primary-200 bg-mist p-6 sm:p-10 elevation-2">
            <div className="text-center">
              <h3 className="font-display text-2xl font-semibold text-primary-900">
                Secure Donation
              </h3>
              <p className="mt-2 text-sm text-ink/70">
                Powered by Paystack
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-md border-2 border-dashed border-primary-300 bg-white p-12 text-center text-ink/50">
                [Paystack Integration Placeholder]
              </div>

              <div className="text-center">
                <Button variant="primary" size="lg" className="w-full sm:w-auto" disabled>
                  Proceed to Payment
                </Button>
              </div>

              <p className="text-center text-xs text-ink/60">
                Important: The actual bank details, payment links or donation
                platforms will be active once official details are provided.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
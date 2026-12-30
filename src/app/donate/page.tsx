import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Donate",
  description:
    "Donate securely to LUCIANA-REV CHARITY FOUNDATION via Flutterwave — card, bank transfer or USSD. Your gift supports widows, vulnerable children, women and families in Nigeria.",
  path: "/donate/",
});

import { SectionHeading } from "@/components/SectionHeading";
import { DonateForm } from "@/components/DonateForm";
export default async function DonatePage({searchParams}:{searchParams:Promise<{amount?:string;frequency?:string}>}){
  const params=await searchParams; const amount=Number(params.amount);
  const frequency=params.frequency==="monthly"?"monthly":"once";
  return <main className="py-16 sm:py-24"><div className="container-site">
    <SectionHeading eyebrow="Donate" title="Give Hope Today" description="Your generosity can help us reach someone who needs food, education, skills, encouragement or practical support."/>
    <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-start">
      <div className="prose-site"><p>Every contribution matters.</p><p>Whether your gift is large or small, your support can become part of something bigger.</p>
      <p className="font-display text-2xl font-semibold italic text-gold-700 dark:text-gold-400 my-8">Give today. Help someone tomorrow. Change a life.</p>
      <h3 className="mt-12">Donation options</h3><ul><li>One-time donations.</li><li>Monthly donations.</li><li>Corporate giving.</li><li>Fundraising partnerships.</li></ul></div>
      <div className="elevation-2 glass-card rounded-3xl p-6 sm:p-10"><div className="text-center">
        <h3 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">Secure Donation</h3>
        <p className="mt-2 text-sm text-text-muted">Powered by Flutterwave</p></div>
        <DonateForm initialAmount={Number.isFinite(amount)&&amount>0?amount:undefined} initialFrequency={frequency}/>
      </div></div></div></main>;
}

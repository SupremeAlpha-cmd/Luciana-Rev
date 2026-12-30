import Link from "next/link";
import { isValidDonation, parseTxRef, verifyTransaction } from "@/lib/flutterwave";
export const dynamic="force-dynamic";
export default async function DonateCallback({searchParams}:{searchParams:Promise<{status?:string;tx_ref?:string;transaction_id?:string}>}){
  const p=await searchParams;
  const tx=p.transaction_id?await verifyTransaction(p.transaction_id):null;
  const ok=p.status==="successful"&&isValidDonation(tx,p.tx_ref);
  const parsed=tx?parseTxRef(tx.tx_ref):null;
  return <main className="py-16 sm:py-24"><div className="container-site mx-auto max-w-2xl text-center">
    <p className="text-sm font-bold uppercase tracking-widest text-gold-700 dark:text-gold-400">{ok?"Thank you":"Donation not completed"}</p>
    <h1 className="mt-4 font-display text-4xl font-semibold text-primary-950 dark:text-white">{ok?"Your gift has been received.":"We could not confirm this payment."}</h1>
    <p className="mt-5 text-text-muted">{ok?`We verified your ₦${Number(tx!.amount).toLocaleString("en-NG")} ${parsed?.frequency==="monthly"?"monthly ":""}donation with Flutterwave. A receipt will be sent to your email.`:"No successful donation was verified. If you were charged, keep your Flutterwave reference and contact the foundation; otherwise you can try again."}</p>
    {p.tx_ref?<p className="mt-4 text-xs text-text-muted">Reference: {p.tx_ref}</p>:null}
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <Link href={ok?"/":"/donate/"} className="rounded-full bg-[#d0992c] px-6 py-3 text-sm font-extrabold text-[#241038]">{ok?"Return home":"Try again"}</Link>
      <Link href="/contact/" className="rounded-full bg-surface-alt px-6 py-3 text-sm font-bold">Contact us</Link>
    </div>
  </div></main>;
}

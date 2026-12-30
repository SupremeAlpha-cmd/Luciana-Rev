"use client";
import { useState } from "react";
const presets=[5000,10000,25000,50000];
export function DonateForm({initialAmount,initialFrequency}:{initialAmount?:number;initialFrequency?:string}){
  const [frequency,setFrequency]=useState(initialFrequency==="monthly"?"monthly":"once");
  const [amount,setAmount]=useState<number|null>(initialAmount&&initialAmount>0?initialAmount:25000);
  const [custom,setCustom]=useState("");
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const chosen=custom?Number(custom):amount;
  async function submit(e:React.FormEvent){
    e.preventDefault(); setError("");
    if(!chosen||chosen<100){setError("Choose or enter at least ₦100.");return;}
    setBusy(true);
    try{
      const res=await fetch("/api/donations/flutterwave",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount:chosen,frequency,name,email,phone})});
      const data=await res.json().catch(()=>null);
      if(!res.ok||!data?.link) throw new Error(data?.error||"Could not start checkout.");
      window.location.href=data.link;
    }catch(err){setError(err instanceof Error?err.message:"Could not start checkout.");setBusy(false);}
  }
  const input="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-text-main outline-none focus:border-gold-500 dark:border-white/15 dark:bg-white/5";
  return <form onSubmit={submit} className="mt-8 space-y-5">
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Giving frequency">
      {[["once","Give once"],["monthly","Monthly"]].map(([v,l])=><button key={v} type="button" aria-pressed={frequency===v} onClick={()=>setFrequency(v)} className={`rounded-full px-4 py-2.5 text-sm font-bold ${frequency===v?"bg-[#d0992c] text-[#241038]":"bg-surface-alt text-text-muted"}`}>{l}</button>)}
    </div>
    <div className="grid grid-cols-2 gap-2">
      {presets.map(v=><button key={v} type="button" aria-pressed={!custom&&amount===v} onClick={()=>{setAmount(v);setCustom("");}} className={`rounded-xl px-4 py-3 text-sm font-bold ${!custom&&amount===v?"bg-primary-950 text-white dark:bg-white dark:text-primary-950":"bg-surface-alt text-text-main"}`}>₦{v.toLocaleString("en-NG")}</button>)}
    </div>
    <label className="block text-sm font-semibold">Other amount (₦)<input className={`${input} mt-2`} type="number" min={100} step={100} value={custom} onChange={e=>setCustom(e.target.value)} placeholder="e.g. 7500"/></label>
    <label className="block text-sm font-semibold">Full name<input className={`${input} mt-2`} required value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>
    <label className="block text-sm font-semibold">Email for receipt<input className={`${input} mt-2`} required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
    <label className="block text-sm font-semibold">Phone (optional)<input className={`${input} mt-2`} value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel"/></label>
    {frequency==="monthly"?<p className="text-xs text-text-muted">Monthly giving completes as a recurring Flutterwave plan when the foundation plan is connected; otherwise this starts your first monthly gift.</p>:null}
    {error?<p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p>:null}
    <p className="rounded-xl border border-gold-200 bg-gold-100/70 px-4 py-3 text-xs leading-relaxed text-text-muted dark:border-white/10 dark:bg-white/5"><strong className="font-bold text-text-main">Paying by USSD?</strong> Dial the code shown on your phone. If copy doesn’t work in an in-app browser, open checkout in your phone browser or type the code manually — it expires in about 5 minutes.</p>
    <button disabled={busy} className="w-full rounded-full bg-[#d0992c] px-6 py-3.5 text-sm font-extrabold text-[#241038] disabled:opacity-60">{busy?"Opening secure checkout…":`Donate ${chosen?`₦${chosen.toLocaleString("en-NG")}`:""}${frequency==="monthly"?" monthly":""}`}</button>
    <p className="text-center text-xs text-text-muted">Secure giving via Flutterwave · Card, Bank Transfer, USSD</p>
  </form>;
}

import { NextResponse } from "next/server";
import { createCheckout, flwConfigured, type Frequency } from "@/lib/flutterwave";
import { CURRENCIES, formatMoney, isCurrency, type Currency } from "@/lib/currency";
import { isProjectSlug } from "@/data/projects";
export const runtime="nodejs";
export async function POST(req:Request){
  if(!flwConfigured()) return NextResponse.json({error:"Online giving is being set up. Please try again soon or contact the foundation."},{status:503});
  const body=await req.json().catch(()=>null);
  const currency:Currency=isCurrency(body?.currency)?body.currency:"NGN";
  const spec=CURRENCIES[currency];
  const amount=Math.round(Number(body?.amount)*100)/100;
  const name=String(body?.name||"").trim().slice(0,120);
  const email=String(body?.email||"").trim().toLowerCase();
  const phone=String(body?.phone||"").trim().slice(0,30)||undefined;
  const frequency:Frequency=body?.frequency==="monthly"?"monthly":"once";
  const project=isProjectSlug(body?.project)?body.project:"general";
  if(!Number.isFinite(amount)||amount<spec.min||amount>spec.max) return NextResponse.json({error:`Enter an amount between ${formatMoney(spec.min,currency)} and ${formatMoney(spec.max,currency)}.`},{status:400});
  if(name.length<2) return NextResponse.json({error:"Enter your name."},{status:400});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error:"Enter a valid email for your receipt."},{status:400});
  const origin=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,"")||new URL(req.url).origin;
  try{ return NextResponse.json(await createCheckout({amount,currency,frequency,project,name,email,phone,origin})); }
  catch(e){ console.error("flutterwave checkout",e); return NextResponse.json({error:"Could not start secure checkout. Please try again."},{status:502}); }
}

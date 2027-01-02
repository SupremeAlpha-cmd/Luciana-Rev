import { NextResponse } from "next/server";
import { isValidDonation, verifyTransaction, webhookHashOk } from "@/lib/flutterwave";
import { sendDonorThankYou } from "@/lib/donor-email";
export const runtime="nodejs";
// Best-effort idempotency only: serverless memory is not durable.
// Flutterwave dashboard remains the donation ledger until a database is added.
// The thank-you email additionally carries a Resend Idempotency-Key per
// transaction, so webhook retries cannot double-send it.
const seen=new Set<string>();
export async function POST(req:Request){
  if(!webhookHashOk(req.headers.get("verif-hash"))) return NextResponse.json({error:"invalid signature"},{status:401});
  const event=await req.json().catch(()=>null);
  const id=String(event?.data?.id||"");
  if(!id) return NextResponse.json({received:true});
  if(seen.has(id)) return NextResponse.json({received:true,duplicate:true});
  seen.add(id);
  // Never trust webhook body for value: re-verify with Flutterwave.
  const tx=await verifyTransaction(id);
  const valid=isValidDonation(tx,event?.data?.tx_ref);
  console.info(JSON.stringify({type:"flutterwave_webhook",event:event?.event,transaction_id:id,tx_ref:tx?.tx_ref,status:tx?.status,amount:tx?.amount,currency:tx?.currency,valid}));
  // Branded thank-you on verified donation only. No-ops gracefully until
  // RESEND_API_KEY + DONOR_EMAIL_FROM are set; never fails the webhook.
  let thankYouEmail=false;
  if(valid&&tx){
    const result=await sendDonorThankYou(tx);
    thankYouEmail=result.sent;
  }
  return NextResponse.json({received:true,valid,thankYouEmail});
}

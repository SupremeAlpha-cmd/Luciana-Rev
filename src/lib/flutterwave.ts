import { randomBytes, timingSafeEqual } from "node:crypto";

export type Frequency = "once" | "monthly";
export interface VerifiedTx { id:number; tx_ref:string; status:string; amount:number; currency:string; customer?:{name?:string;email?:string} }
const API="https://api.flutterwave.com/v3";
export const flwConfigured=()=>Boolean(process.env.FLW_SECRET_KEY);
export function makeTxRef(amount:number,frequency:Frequency){
  return `LR-${amount}-${frequency==="monthly"?"M":"O"}-${Date.now().toString(36)}${randomBytes(4).toString("hex")}`.toUpperCase();
}
export function parseTxRef(ref:string){
  const m=/^LR-(\d+)-([MO])-/i.exec(ref||"");
  return m?{amount:Number(m[1]),frequency:(m[2].toUpperCase()==="M"?"monthly":"once") as Frequency}:null;
}
export async function createCheckout(input:{amount:number;frequency:Frequency;name:string;email:string;phone?:string;origin:string}){
  const key=process.env.FLW_SECRET_KEY; if(!key) throw new Error("FLW_NOT_CONFIGURED");
  const tx_ref=makeTxRef(input.amount,input.frequency);
  const body:Record<string,unknown>={
    tx_ref, amount:input.amount, currency:"NGN",
    redirect_url:`${input.origin}/donate/callback`,
    customer:{email:input.email,name:input.name,...(input.phone?{phonenumber:input.phone}:{})},
    customizations:{title:"Luciana-Rev Charity Foundation",description:`${input.frequency==="monthly"?"Monthly":"One-time"} donation`},
    meta:{frequency:input.frequency,source:"luciana-rev-website"},
    payment_options:"card,banktransfer,ussd",
  };
  // True recurring monthly giving needs a Flutterwave Payment Plan ID.
  if(input.frequency==="monthly"&&process.env.FLW_MONTHLY_PLAN_ID) body.payment_plan=process.env.FLW_MONTHLY_PLAN_ID;
  const res=await fetch(`${API}/payments`,{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify(body),cache:"no-store"});
  const data=await res.json().catch(()=>null);
  if(!res.ok||data?.status!=="success"||!data?.data?.link) throw new Error(data?.message||"Flutterwave checkout failed");
  return {link:data.data.link as string,tx_ref,recurring:Boolean(body.payment_plan)};
}
export async function verifyTransaction(id:string):Promise<VerifiedTx|null>{
  const key=process.env.FLW_SECRET_KEY; if(!key||!/^\d+$/.test(id)) return null;
  const res=await fetch(`${API}/transactions/${encodeURIComponent(id)}/verify`,{headers:{Authorization:`Bearer ${key}`},cache:"no-store"});
  const data=await res.json().catch(()=>null);
  return res.ok&&data?.status==="success"&&data.data?data.data as VerifiedTx:null;
}
export function isValidDonation(tx:VerifiedTx|null,expectedRef?:string){
  if(!tx||tx.status!=="successful"||tx.currency!=="NGN") return false;
  if(expectedRef&&tx.tx_ref!==expectedRef) return false;
  const parsed=parseTxRef(tx.tx_ref);
  return Boolean(parsed&&Number(tx.amount)>=parsed.amount);
}
export function webhookHashOk(given:string|null){
  const secret=process.env.FLW_SECRET_HASH||process.env.FLW_WEBHOOK_SECRET||"";
  if(!given||!secret) return false;
  const a=Buffer.from(given),b=Buffer.from(secret);
  return a.length===b.length&&timingSafeEqual(a,b);
}

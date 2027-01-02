# Donor thank-you email — setup (Javin)

Branded thank-you email sent via Resend from the luciana-rev.com domain
when a donation is **verified** (Flutterwave webhook re-verifies the
transaction server-side before anything sends). Until the env vars below
are set, the code is a graceful no-op and donors get Flutterwave's own
receipt only. The success page wording matches whichever state is live.

The Resend domain `luciana-rev.com` has already been created in Resend
(2 Jan 2027). What remains is DNS + env + one test donation.

## 1. DNS records (Namecheap → luciana-rev.com → Advanced DNS)

Add these **one at a time**, exactly as written. Reply "next" after each
if working through them with Kirasa.

### Record 1 of 4 — DKIM

- Type: `TXT`
- Host: `resend._domainkey`
- Value: `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDYqTpJQetKWAsrkq8HLCpHX7utxl5zRSxpwENvoyteWbj6R6+HQ3eABkrgaopEH+4CglecSlsOhzYrCJCcwAuf6RXTECtNVrHeHZXv0wbxzj1K0yCghnY2b4XKXSCxvhoXKja8zgdweZQXPZJNzp6naIxhecSgO5G/EtRzEN/nxwIDAQAB`
- TTL: Automatic

### Record 2 of 4 — SPF / bounce MX

- Type: `MX`
- Host: `send`
- Value: `feedback-smtp.us-east-1.amazonses.com`
- Priority: `10`
- TTL: Automatic

### Record 3 of 4 — SPF TXT

- Type: `TXT`
- Host: `send`
- Value: `v=spf1 include:amazonses.com ~all`
- TTL: Automatic

### Record 4 of 4 — tracking CNAME

- Type: `CNAME`
- Host: `rsend`
- Value: `send.forge.rmta.net`
- TTL: Automatic

Then in Resend → Domains → luciana-rev.com → **Verify DNS Records**.
Verification usually lands within minutes, can take a few hours.

> These records do not affect the website or any existing email.
> `send` / `rsend` / `resend._domainkey` are new subdomains used only
> for sending.

## 2. Resend API key

Resend → API Keys → Create → permission **Sending access**, domain
**luciana-rev.com**. Copy the key once — it goes straight into Vercel,
never into chat or the repo.

## 3. Vercel env vars (Production, then redeploy)

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | the sending key from step 2 |
| `DONOR_EMAIL_FROM` | `Luciana-Rev Charity Foundation <thankyou@luciana-rev.com>` |
| `DONOR_EMAIL_REPLY_TO` | optional — where donor replies should land (e.g. the foundation Gmail) |

`thankyou@luciana-rev.com` does not need a mailbox to send; replies go
to `DONOR_EMAIL_REPLY_TO` if set.

## 4. Flutterwave webhook (confirm it points at the live domain)

Flutterwave Dashboard → Settings → Webhooks:

- URL: `https://luciana-rev.com/api/webhooks/flutterwave/`
- Secret hash: must match `FLW_SECRET_HASH` in Vercel.

The thank-you only sends from this webhook, after server-side
verification. If the webhook URL still points at an old vercel.app
address, no thank-you will send even with Resend configured.

## 5. Test

1. Make a small real donation (e.g. ₦100) with an email you can read.
2. Expect: Flutterwave receipt **and** the branded Luciana-Rev
   thank-you (eagle header, amount, reference, founder-story link).
3. Success page should say a thank-you email is on its way.
4. If only the Flutterwave receipt arrives: check Resend → Logs for a
   rejection, and Vercel → Logs for `donor_email_failed`.

## Safety properties

- Sends only on a **verified successful** donation, to the donor email
  Flutterwave has on the transaction.
- Resend `Idempotency-Key` per transaction: webhook retries and page
  reloads cannot double-send.
- Email failure never fails the webhook or the donation.
- No donor data is stored by the website.

# Flutterwave donations

Flow: `/donate` form → `POST /api/donations/flutterwave` (server creates Standard
checkout with `FLW_SECRET_KEY`, unique `tx_ref` encoding amount/frequency) →
Flutterwave hosted page → redirect `/donate/callback` → server verifies
`GET /v3/transactions/{id}/verify` (status successful, NGN, tx_ref and amount
match) before showing success. Webhook `POST /api/webhooks/flutterwave` checks
`verif-hash` against `FLW_SECRET_HASH`, re-verifies, logs idempotently
(best-effort in-memory; Flutterwave dashboard is the ledger, no DB yet).

## Vercel env vars (Production + Preview as needed)
- `FLW_SECRET_KEY` — required. Test secret first, live secret only at go-live.
- `FLW_PUBLIC_KEY` — store for completeness/future Inline; Standard flow does not expose it.
- `FLW_ENCRYPTION_KEY` — not used by Standard checkout; only direct charge.
- `FLW_SECRET_HASH` — long random value, same as Flutterwave webhook secret hash.
- `FLW_MONTHLY_PLAN_ID` — optional; required for true recurring monthly.
  Without it, monthly starts a first gift only and the form says so.
- `NEXT_PUBLIC_SITE_URL` — optional canonical origin.

## Flutterwave dashboard
- Webhook URL: `https://luciana-rev-mauve.vercel.app/api/webhooks/flutterwave`
  (replace with custom domain when live; preview URL for test webhooks).
- Set secret hash = `FLW_SECRET_HASH`; enable retries.

## Test
1. Add TEST keys in Vercel Preview, redeploy preview.
2. Donate ₦100 with a Flutterwave test card; expect hosted checkout,
   callback success only after server verification, webhook 200 in logs.
3. Cancel/fail a payment; callback must show not completed.
4. Replay webhook; second delivery returns duplicate:true.
5. Swap to live keys in Production only after test pass + merge approval.

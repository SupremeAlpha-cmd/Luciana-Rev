import { formatMoney, isCurrency } from "./currency";
import { registration, site } from "@/data/site";
import { siteUrl } from "./site-url";
import type { VerifiedTx } from "./flutterwave";

/**
 * Branded donor thank-you email via Resend.
 *
 * Sends only when RESEND_API_KEY and DONOR_EMAIL_FROM are configured
 * (see docs/donor-thank-you-email.md). Without them this is a graceful
 * no-op — donors still get Flutterwave's own receipt. Never throws:
 * a failed thank-you must not fail a donation webhook.
 */

export const donorEmailConfigured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.DONOR_EMAIL_FROM);

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export type DonorEmailResult =
  | { sent: true; id?: string }
  | { sent: false; reason: "not-configured" | "no-email" | "send-failed" };

export async function sendDonorThankYou(tx: VerifiedTx): Promise<DonorEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.DONOR_EMAIL_FROM;
  if (!apiKey || !from) return { sent: false, reason: "not-configured" };

  const to = tx.customer?.email?.trim();
  if (!to || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return { sent: false, reason: "no-email" };

  const firstName = (tx.customer?.name || "").trim().split(/\s+/)[0];
  const amount = formatMoney(Number(tx.amount), isCurrency(tx.currency) ? tx.currency : "NGN");
  const replyTo = process.env.DONOR_EMAIL_REPLY_TO || undefined;

  const subject = `Thank you for your ${amount} gift — Luciana-Rev Charity Foundation`;
  const text = [
    firstName ? `Dear ${firstName},` : "Dear friend,",
    "",
    `Thank you. Your ${amount} gift to Luciana-Rev Charity Foundation has been received and verified.`,
    "",
    "Because of you, a widow, a child, or a family facing hardship will feel seen, supported and not forgotten.",
    "",
    `Donation reference: ${tx.tx_ref}`,
    "",
    "Every donation is documented and deployed with full accountability. Flutterwave also sends its own payment receipt for your records.",
    "",
    `Read our founder's story: ${siteUrl}/about/founder/`,
    "",
    "With gratitude,",
    "Luciana-Rev Charity Foundation",
    `${site.tagline} Restoring Human Dignity.`,
    `Registered in ${registration.country} · CAC ${registration.number} · TIN ${registration.tin}`,
    siteUrl,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:#f7f4fc;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f4fc;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #e5dcf4;">
        <tr><td style="background:#241038;padding:36px 32px;text-align:center;">
          <img src="${siteUrl}/images/logo-eagle.png" alt="" width="96" style="display:block;margin:0 auto 16px;" />
          <p style="margin:0;color:#d0992c;font-family:Arial,sans-serif;font-size:11px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;">Thank you for giving</p>
          <h1 style="margin:12px 0 0;color:#ffffff;font-size:30px;line-height:1.2;font-weight:normal;">You just put <em style="color:#f3c86a;">hope</em> in someone&rsquo;s hands.</h1>
        </td></tr>
        <tr><td style="padding:32px;color:#3d3350;font-size:16px;line-height:1.7;">
          <p style="margin:0 0 16px;">${firstName ? `Dear ${esc(firstName)},` : "Dear friend,"}</p>
          <p style="margin:0 0 16px;">Thank you. Your <strong style="color:#241038;">${esc(amount)}</strong> gift to Luciana-Rev Charity Foundation has been received and verified.</p>
          <p style="margin:0 0 24px;">Because of you, a widow, a child, or a family facing hardship will feel seen, supported and not forgotten.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f4fc;border:1px solid #e5dcf4;border-radius:16px;">
            <tr><td style="padding:18px 20px;font-family:Arial,sans-serif;font-size:14px;color:#3d3350;">
              <span style="display:block;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#b57f1d;">Donation reference</span>
              <span style="display:block;margin-top:6px;font-weight:bold;color:#241038;word-break:break-all;">${esc(tx.tx_ref)}</span>
            </td></tr>
          </table>
          <p style="margin:24px 0 0;">Every donation is documented and deployed with full accountability. Flutterwave also sends its own payment receipt for your records.</p>
          <p style="margin:28px 0 0;text-align:center;">
            <a href="${siteUrl}/about/founder/" style="display:inline-block;background:#d0992c;color:#241038;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;text-decoration:none;padding:14px 32px;border-radius:999px;">Read our founder&rsquo;s story</a>
          </p>
          <p style="margin:32px 0 0;">With gratitude,<br /><strong style="color:#241038;">Luciana-Rev Charity Foundation</strong><br />
          <em>${esc(site.tagline)} Restoring Human Dignity.</em></p>
        </td></tr>
        <tr><td style="background:#241038;padding:20px 32px;text-align:center;font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#b9a8d4;">
          Registered in ${registration.country} &middot; CAC ${registration.number} &middot; TIN ${registration.tin}<br />
          <a href="${siteUrl}" style="color:#f3c86a;text-decoration:none;">luciana-rev.com</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "luciana-rev-website/1.0",
        // Same verified transaction can never produce two thank-yous,
        // even if Flutterwave retries the webhook or the donor reloads.
        "Idempotency-Key": `donor-thank-you-${tx.id}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        html,
        text,
      }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      console.error(JSON.stringify({ type: "donor_email_failed", transaction_id: tx.id, status: res.status }));
      return { sent: false, reason: "send-failed" };
    }
    console.info(JSON.stringify({ type: "donor_email_sent", transaction_id: tx.id, email_id: data?.id }));
    return { sent: true, id: data?.id };
  } catch {
    console.error(JSON.stringify({ type: "donor_email_failed", transaction_id: tx.id, status: "network" }));
    return { sent: false, reason: "send-failed" };
  }
}

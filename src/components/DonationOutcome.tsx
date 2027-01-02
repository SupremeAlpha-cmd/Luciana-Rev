"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteUrl } from "@/lib/site-url";

export type DonationOutcomeKind = "success" | "pending" | "failed";

type Props = {
  kind: DonationOutcomeKind;
  cancelled?: boolean;
  /** Pre-formatted, e.g. "₦25,000". Only passed when an amount is confirmed or pending. */
  amountLabel?: string;
  reference?: string;
  /** True only when the branded thank-you email is actually configured. */
  thankYouEmail?: boolean;
};

const CONFETTI_COLORS = ["#d0992c", "#f3c86a", "#241038", "#573486", "#fff3d6"];

/** Sparse, one-shot confetti burst from behind the medallion. No loop. */
function useConfettiBurst(enabled: boolean) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = parent.clientWidth;
    const height = parent.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    const originX = width / 2;
    const originY = Math.min(155, height * 0.3);
    const pieces = Array.from({ length: 72 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 5.2;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.4,
        size: 3 + Math.random() * 5,
        round: Math.random() < 0.4,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.22,
        life: 105 + Math.random() * 45,
        age: 0,
      };
    });

    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const piece of pieces) {
        piece.age += 1;
        if (piece.age > piece.life) continue;
        alive = true;
        piece.vy += 0.11;
        piece.vx *= 0.992;
        piece.vy *= 0.992;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.spin;
        const fade = Math.min(1, (piece.life - piece.age) / 32);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation);
        ctx.fillStyle = piece.color;
        if (piece.round) {
          ctx.beginPath();
          ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
        }
        ctx.restore();
      }
      if (alive) {
        frame = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);

  return canvasRef;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    throw new Error("Clipboard API unavailable");
  } catch {
    // Fallback for older browsers / non-secure contexts.
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

function Medallion({ kind }: { kind: DonationOutcomeKind }) {
  return (
    <div className="mx-auto w-fit rounded-full border border-[#d0992c]/80 p-1.5" aria-hidden="true">
      <div className="flex size-36 items-center justify-center rounded-full bg-[#241038] sm:size-40">
        {kind === "success" ? (
          <Image
            src="/images/logo-eagle.png"
            alt=""
            width={224}
            height={191}
            className="h-28 w-28 object-contain sm:h-32 sm:w-32"
          />
        ) : kind === "pending" ? (
          <svg
            viewBox="0 0 64 64"
            className="size-16 text-[#f3c86a] sm:size-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            role="presentation"
          >
            <circle cx="32" cy="32" r="22" />
            <path d="M32 20v12l8 5" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 64 64"
            className="size-16 text-[#f3c86a] sm:size-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            role="presentation"
          >
            <circle cx="32" cy="32" r="22" />
            <path d="M32 21v15" />
            <circle cx="32" cy="44" r="0.5" fill="currentColor" strokeWidth="5" />
          </svg>
        )}
      </div>
    </div>
  );
}

export function DonationOutcome({ kind, cancelled = false, amountLabel, reference, thankYouEmail = false }: Props) {
  const canvasRef = useConfettiBurst(kind === "success");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const resetLater = (reset: () => void) => {
    timers.current.push(window.setTimeout(reset, 2400));
  };

  async function handleCopyReference() {
    if (!reference) return;
    const ok = await copyText(reference);
    setCopyState(ok ? "copied" : "failed");
    resetLater(() => setCopyState("idle"));
  }

  async function handleShare() {
    const url = `${siteUrl}/donate/`;
    const shareData = {
      title: "Luciana-Rev Charity Foundation",
      text: "I just gave to Luciana-Rev Charity Foundation. Join me in putting hope in someone's hands.",
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        // User dismissed the share sheet — that is not a failure.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    const ok = await copyText(url);
    setShareState(ok ? "copied" : "failed");
    resetLater(() => setShareState("idle"));
  }

  const copy =
    kind === "success"
      ? {
          eyebrow: "Thank you for giving",
          headline: "You just put hope in someone’s hands.",
          body: `Your ${amountLabel ? `${amountLabel} ` : ""}gift has been received and verified. Because of you, a family will feel seen, supported and not forgotten. ${
            thankYouEmail
              ? "A thank-you email from the foundation is on its way, and Flutterwave will send your payment receipt."
              : "Flutterwave will send your payment receipt to your email."
          }`,
        }
      : kind === "pending"
        ? {
            eyebrow: "Payment pending",
            headline: "We’re still confirming your gift.",
            body: "Your payment has not been confirmed yet, so please don’t pay again. Keep your reference safe — Flutterwave will email your receipt once it confirms the payment. If it doesn’t clear shortly, contact the foundation with your reference.",
          }
        : {
            eyebrow: cancelled ? "Donation cancelled" : "Donation not completed",
            headline: cancelled ? "This gift was cancelled." : "This gift didn’t go through.",
            body: "No successful donation was verified, so nothing has been confirmed. If you were charged, keep your reference and contact the foundation; otherwise, you can try again whenever you’re ready.",
          };

  const goldButton =
    "flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#d0992c] px-6 py-4 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white";
  const outlineButton =
    "flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-[#241038]/60 bg-transparent px-6 py-4 text-base font-bold text-[#241038] transition-colors hover:bg-[#241038]/5 dark:border-white/35 dark:text-white dark:hover:bg-white/10";

  return (
    <section className="relative overflow-hidden bg-[#fdf8ee] py-14 dark:bg-canvas sm:py-20">
      {kind === "success" ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      ) : null}
      <div className="relative mx-auto w-full max-w-[640px] px-5 text-center sm:px-6">
        <Medallion kind={kind} />

        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#d0992c]/60 sm:w-16" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#b57f1d] dark:text-gold-300">
            {copy.eyebrow}
          </p>
          <span className="h-px w-10 bg-[#d0992c]/60 sm:w-16" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-[42px] font-medium leading-[1.08] text-[#241038] dark:text-white sm:text-6xl sm:leading-[1.05]">
          {copy.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-[#3d3550] dark:text-text-muted">
          {copy.body}
        </p>

        {amountLabel || reference ? (
          <div className="mt-9 flex items-stretch rounded-2xl border border-[#eadfc8] bg-white px-5 py-5 text-left shadow-[0_10px_30px_rgba(36,16,56,0.06)] dark:border-border-base dark:bg-surface dark:shadow-none">
            {amountLabel ? (
              <div
                className={`flex shrink-0 items-center gap-3 ${
                  reference ? "border-r border-[#eadfc8] pr-4 dark:border-border-base sm:pr-5" : ""
                }`}
              >
                <span
                  className="hidden size-11 shrink-0 items-center justify-center rounded-full bg-gold-100 text-lg font-extrabold text-gold-700 min-[420px]:flex dark:bg-white/10 dark:text-gold-300"
                  aria-hidden="true"
                >
                  ₦
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-text-muted">
                    Amount
                  </span>
                  <span className="mt-1 block whitespace-nowrap font-display text-2xl font-semibold text-[#241038] dark:text-white">
                    {amountLabel}
                  </span>
                </span>
              </div>
            ) : null}

            {reference ? (
              <div
                className={`flex min-w-0 flex-1 items-center gap-3 ${amountLabel ? "pl-4 sm:pl-5" : ""}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-text-muted">
                    Reference
                  </span>
                  <span className="mt-1.5 block break-all text-[13px] font-semibold leading-snug tracking-tight text-[#241038] dark:text-white">
                    {reference}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyReference}
                  aria-label={`Copy donation reference ${reference}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#f3ecfb] px-4 py-2.5 text-sm font-bold text-[#241038] transition-colors hover:bg-[#ede5f6] dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                >
                  {copyState === "copied" ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m4.5 12.5 5 5 10-11" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                  {copyState === "copied" ? "Copied" : copyState === "failed" ? "Try again" : "Copy"}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
        <p aria-live="polite" className="sr-only">
          {copyState === "copied"
            ? "Reference copied."
            : copyState === "failed"
              ? "Copy failed. Please long-press the reference to copy it."
              : shareState === "copied"
                ? "Donation link copied."
                : ""}
        </p>

        <div className="mt-7 space-y-3.5">
          {kind === "failed" ? (
            <>
              <Link href="/donate/" className={goldButton}>
                Try again
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/contact/" className={outlineButton}>
                Contact us
              </Link>
            </>
          ) : (
            <>
              <Link href="/" className={goldButton}>
                Return home
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
              </Link>
              {kind === "success" ? (
                <button type="button" onClick={handleShare} className={outlineButton}>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="6" cy="12" r="2.5" />
                    <circle cx="17.5" cy="5.5" r="2.5" />
                    <circle cx="17.5" cy="18.5" r="2.5" />
                    <path d="m8.2 10.8 7-4M8.2 13.2l7 4" />
                  </svg>
                  {shareState === "copied"
                    ? "Link copied"
                    : shareState === "failed"
                      ? "Copy failed — try again"
                      : "Share the hope"}
                </button>
              ) : (
                <Link href="/contact/" className={outlineButton}>
                  Contact us
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

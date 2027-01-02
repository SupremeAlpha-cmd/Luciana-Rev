"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

function errorMessageFrom(payload: unknown, fallback: string): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof (payload as { error: unknown }).error === "string" &&
    (payload as { error: string }).error.trim()
  ) {
    return (payload as { error: string }).error;
  }
  return fallback;
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/cms/auth/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-cms-request": "1",
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          errorMessageFrom(
            payload,
            "Sign-in failed. Check your email and password, then try again.",
          ),
        );
        return;
      }
      router.refresh();
    } catch {
      setError(
        "Could not reach the sign-in service. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full min-w-0 min-h-[52px] rounded-xl border border-border-base bg-surface px-4 py-3 text-base text-text-main placeholder:text-text-muted/70 outline-none transition-colors focus:border-[#d0992c]";

  return (
    <main className="flex min-h-svh w-full min-w-0 items-center justify-center bg-[#f3ecfb] px-4 py-10 dark:bg-[#0c0617]">
      <div className="w-full min-w-0 max-w-md rounded-3xl border border-border-base bg-surface p-6 shadow-[0_18px_39px_rgba(36,16,56,0.14)] sm:p-8">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-eagle.png"
            alt="Luciana-Rev eagle logo"
            width={96}
            height={82}
            className="h-20 w-20 object-contain"
          />
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#b57f1d] dark:text-[#f3c86a]">
            Charity Foundation
          </p>
          <h1 className="mt-2 break-words text-3xl font-extrabold tracking-tight text-[#241038] dark:text-[#f7f4fc]">
            Luciana-Rev CMS
          </h1>
          <p className="mt-2 text-base text-text-muted">
            Authorised editors only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
          <div className="min-w-0">
            <label
              htmlFor="cms-login-email"
              className="mb-2 block text-sm font-bold text-text-main"
            >
              Email address
            </label>
            <input
              id="cms-login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="editor@example.org"
              className={inputClass}
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="cms-login-password"
              className="mb-2 block text-sm font-bold text-text-main"
            >
              Password
            </label>
            <div className="flex min-w-0 gap-2">
              <input
                id="cms-login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                className={`${inputClass} flex-1`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-border-base bg-surface-alt px-4 text-sm font-bold text-[#241038] transition-colors hover:border-[#d0992c] dark:text-[#f7f4fc]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div aria-live="polite">
            {error ? (
              <p
                role="alert"
                className="break-words rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-base font-medium text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
              >
                {error}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#d0992c] px-6 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          Authorised editors only. If you need access, contact the foundation
          administrator.
        </p>
      </div>
    </main>
  );
}

export default LoginForm;

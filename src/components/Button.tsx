import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "purple"
  | "gold"
  | "white"
  | "outlineWhite"
  | "outlinePrimary";

export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-800 text-white hover:bg-primary-900 dark:bg-primary-700 dark:hover:bg-primary-600",
  purple:
    "bg-primary-800 text-white hover:bg-primary-900 dark:bg-primary-700 dark:hover:bg-primary-600",
  gold: "bg-gold-400 text-primary-950 hover:bg-gold-300",
  white:
    "bg-surface text-text-main border border-border-base hover:bg-surface-alt",
  outlineWhite:
    "border border-white/30 text-white hover:bg-white/10",
  outlinePrimary:
    "border border-border-base bg-surface text-text-main hover:bg-surface-alt",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm sm:text-base",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Button({
  type = "button",
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...rest
}: CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

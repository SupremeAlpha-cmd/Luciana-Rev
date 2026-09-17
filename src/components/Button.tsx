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
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary-800 text-white hover:bg-primary-900 shadow-sm dark:bg-primary-700 dark:hover:bg-primary-600",
  purple: "bg-primary-800 text-white hover:bg-primary-900 shadow-sm dark:bg-primary-700 dark:hover:bg-primary-600",
  gold: "bg-gold-500 text-primary-950 hover:bg-gold-400 font-bold shadow-sm",
  white: "bg-white text-primary-950 hover:bg-primary-50 shadow-sm dark:bg-surface dark:text-white dark:hover:bg-white/10 dark:border dark:border-white/10",
  outlineWhite:
    "border-2 border-white/80 text-white hover:border-white hover:bg-white/10",
  outlinePrimary:
    "border-2 border-primary-800 text-primary-900 hover:bg-primary-50 dark:border-primary-400 dark:text-primary-300 dark:hover:bg-white/10",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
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
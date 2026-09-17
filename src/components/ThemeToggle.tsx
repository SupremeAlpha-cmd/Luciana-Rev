"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch — only render after mount
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className={`h-9 w-9 rounded-xl bg-transparent ${className}`}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative flex h-9 w-9 items-center justify-center rounded-xl border border-primary-100 bg-white/70 text-primary-700 shadow-sm backdrop-blur-sm transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-900 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-gold-400/40 dark:hover:bg-white/10 dark:hover:text-gold-300 ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 transition-transform group-hover:-rotate-12" aria-hidden="true" />
      )}
    </button>
  );
}

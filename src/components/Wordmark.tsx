import { site } from "@/data/site";

export function Wordmark({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 shadow-md">
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="h-6 w-6 text-gold-400"
          fill="currentColor"
        >
          <path d="M24 36s-10-6.8-10-13.4c0-2.6 2.1-4.6 4.6-4.6 1.8 0 3.4 1 4.2 2.5h2.4c.8-1.5 2.4-2.5 4.2-2.5 2.5 0 4.6 2 4.6 4.6 0 6.6-10 13.4-10 13.4z" />
          <path
            d="M24 36s-10-6.8-10-13.4c0-.4 0-.7.1-1"
            fill="none"
            stroke="white"
            strokeWidth="1.6"
            opacity="0.45"
          />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-base font-semibold tracking-wide ${
            inverted ? "text-white" : "text-primary-900"
          }`}
        >
          {site.shortName}
        </span>
        <span
          className={`block text-[10px] font-bold tracking-[0.18em] uppercase sm:text-[11px] ${
            inverted ? "text-gold-400" : "text-primary-600"
          }`}
        >
          Charity Foundation
        </span>
      </span>
    </span>
  );
}
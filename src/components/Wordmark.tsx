import Image from "next/image";
import { site } from "@/data/site";

export function Wordmark({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={`flex items-center gap-3.5 ${className}`}>
      <span
        className="relative h-11 w-11 shrink-0 overflow-hidden shadow-md"
        style={{ borderRadius: "28%" }}
      >
        <Image
          src="/images/logo.jpg"
          alt={site.name}
          fill
          className="object-cover"
        />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold tracking-wide ${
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
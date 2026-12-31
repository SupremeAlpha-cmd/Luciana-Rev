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
      <span className="relative h-14 w-14 shrink-0">
        <Image
          src="/images/logo-eagle.png"
          alt={site.name}
          width={112}
          height={95}
          className="h-full w-full object-contain"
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
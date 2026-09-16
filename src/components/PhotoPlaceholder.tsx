type PhotoPlaceholderProps = {
  label?: string;
  note?: string;
  className?: string;
};

export function PhotoPlaceholder({
  label,
  note,
  className = "",
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? "Photograph coming soon"}
      className={`relative flex aspect-4/3 w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 p-6 text-center ${className}`}
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="h-10 w-10 text-gold-400"
        fill="currentColor"
      >
        <circle
          cx="24"
          cy="24"
          r="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          opacity="0.4"
        />
        <path d="M24 33s-8.5-5.7-8.5-11.2c0-2.1 1.7-3.8 3.8-3.8 1.5 0 2.9.9 3.5 2.2h2.4c.6-1.3 2-2.2 3.5-2.2 2.1 0 3.8 1.7 3.8 3.8 0 5.5-8.5 11.2-8.5 11.2z" />
      </svg>
      <div>
        <p className="font-display text-lg font-semibold text-white">
          {label ?? "Photograph coming soon"}
        </p>
        {note ? <p className="mt-1 text-sm text-white/70">{note}</p> : null}
      </div>
      <p className="absolute right-3 bottom-3 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white/60 uppercase">
        Photo slot
      </p>
    </div>
  );
}
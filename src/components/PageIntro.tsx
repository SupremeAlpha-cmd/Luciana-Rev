import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <section className="bg-gradient-to-b from-primary-50/70 via-canvas to-canvas pb-6 pt-10 sm:pt-16 dark:from-primary-950/60 dark:via-canvas dark:to-canvas">
      <div className="container-site">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-gold-700 uppercase dark:text-gold-400">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold text-primary-950 sm:text-5xl dark:text-white">
          {title}
        </h1>
        {children ? (
          <div className="mt-5 max-w-3xl text-lg leading-relaxed text-text-muted">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
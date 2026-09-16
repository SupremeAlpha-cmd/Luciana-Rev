import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-white pb-4 pt-10 sm:pt-16">
      <div className="container-site">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold text-primary-900 sm:text-5xl">
          {title}
        </h1>
        {children ? (
          <div className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/75">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
"use client";

import { useLanguage } from "@/src/hooks/useLanguage";

export function WhyChooseUsSection() {
  const { t } = useLanguage();
  const { home } = t;

  return (
    <section className="relative overflow-hidden bg-bg-secondary py-20 md:py-28">
      <div
        className="pointer-events-none absolute top-0 end-0 h-full w-1/2 bg-[linear-gradient(270deg,rgba(20,184,166,0.04),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-medium tracking-widest text-accent uppercase">
              {home.whyEyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight text-text-primary md:text-4xl lg:text-[2.75rem]">
              {home.whyHeadline}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-text-secondary">
              {home.whyDescription}
            </p>
          </div>

          <div className="space-y-4">
            {home.whyPoints.map((point, index) => (
              <div
                key={point}
                className="flex gap-5 rounded-sm border border-white/8 bg-bg-primary/50 p-6 transition-colors hover:border-accent/20"
              >
                <span
                  className="shrink-0 text-2xl font-light text-accent/40"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-base font-medium text-text-primary">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

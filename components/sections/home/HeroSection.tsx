"use client";

import { useLanguage } from "@/src/hooks/useLanguage";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { t } = useLanguage();
  const { home } = t;

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(20,184,166,0.12),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -end-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -start-24 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-xs text-text-secondary">{home.heroBadge}</span>
          </div>

          <h1 className="text-[2.25rem] font-bold leading-[1.15] tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.1]">
            {home.heroHeadline}
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
            {home.heroSubtext}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/services">{home.ctaServices}</Button>
            <Button href="/contact" variant="secondary">
              {home.ctaContact}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLanguage } from "@/src/hooks/useLanguage";
import { Button } from "@/components/ui/Button";

export function FinalCTASection() {
  const { t } = useLanguage();
  const { home } = t;

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-sm border border-white/10 bg-bg-secondary px-8 py-16 text-center md:px-16 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.1),transparent_70%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-text-primary md:text-4xl">
              {home.finalCtaHeadline}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
              {home.finalCtaSubtext}
            </p>
            <div className="mt-10">
              <Button href="/contact">{home.finalCtaButton}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

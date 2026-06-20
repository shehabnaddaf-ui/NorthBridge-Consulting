"use client";

import { useLanguage } from "@/src/hooks/useLanguage";

export function StatsSection() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-white/8 bg-bg-secondary/60 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {t.home.stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-start">
              <div className="text-4xl font-bold tracking-tight text-accent md:text-5xl">
                {stat.value}
              </div>
              <p className="mt-3 text-sm font-medium text-text-primary md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

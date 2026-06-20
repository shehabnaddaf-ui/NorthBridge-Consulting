"use client";

import Link from "next/link";
import { useLanguage } from "@/src/hooks/useLanguage";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreviewSection() {
  const { t } = useLanguage();
  const { home } = t;

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <SectionHeading
          eyebrow={home.servicesEyebrow}
          title={home.servicesTitle}
          className="mb-14"
        />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {home.servicesPreview.map((service, index) => (
            <Card key={service.title} className="flex flex-col">
              <span
                className="mb-4 text-xs tracking-[0.25em] text-accent/70 uppercase"
                aria-hidden="true"
              >
                0{index + 1}
              </span>
              <h3 className="mb-4 text-xl font-bold text-text-primary">
                {service.title}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {home.servicesViewAll}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

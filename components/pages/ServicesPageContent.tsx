"use client";

import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/src/hooks/useLanguage";

export function ServicesPageContent() {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <>
      <PageHeader title={services.title} subtitle={services.subtitle} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="space-y-8">
            {services.items.map((service, index) => (
              <div
                key={service.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span
                    className="mb-3 block text-xs tracking-[0.3em] text-accent uppercase"
                    aria-hidden="true"
                  >
                    {services.serviceLabel} 0{index + 1}
                  </span>
                  <h2 className="text-2xl font-bold text-text-primary md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-text-secondary">
                    {service.description}
                  </p>
                </div>
                <Card className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="mb-4 text-sm font-semibold text-text-primary">
                    {services.whatsIncluded}
                  </p>
                  <ul className="space-y-4">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-text-secondary">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/8 bg-bg-secondary/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <SectionHeading
            title={services.processTitle}
            subtitle={services.processSubtitle}
            className="mb-14"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.processSteps.map((step) => (
              <Card key={step.title}>
                <span
                  className="mb-4 block text-4xl font-light text-accent/25"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <h3 className="mb-3 text-lg font-bold text-text-primary">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/src/hooks/useLanguage";

export function AboutPageContent() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <>
      <PageHeader title={about.title} subtitle={about.subtitle} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="sticky top-28 text-3xl font-bold text-text-primary">
                {about.storyTitle}
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              {about.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="rounded-sm border border-white/5 bg-bg-secondary/40 p-6 text-base leading-[1.85] text-text-secondary md:p-8 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-bg-secondary/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            <Card hover={false} className="relative overflow-hidden">
              <div className="absolute top-0 start-0 h-1 w-full bg-accent" aria-hidden="true" />
              <h3 className="mb-4 text-2xl font-bold text-text-primary">
                {about.missionTitle}
              </h3>
              <p className="text-base leading-relaxed text-text-secondary">
                {about.missionText}
              </p>
            </Card>
            <Card hover={false} className="relative overflow-hidden">
              <div
                className="absolute top-0 start-0 h-1 w-full bg-accent/60"
                aria-hidden="true"
              />
              <h3 className="mb-4 text-2xl font-bold text-text-primary">
                {about.visionTitle}
              </h3>
              <p className="text-base leading-relaxed text-text-secondary">
                {about.visionText}
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <SectionHeading title={about.valuesTitle} className="mb-14" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => (
              <Card key={value.title}>
                <h3 className="mb-3 text-lg font-bold text-accent">{value.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

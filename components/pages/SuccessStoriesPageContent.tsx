"use client";

import { PageHeader } from "@/components/sections/PageHeader";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/src/hooks/useLanguage";

export function SuccessStoriesPageContent() {
  const { t } = useLanguage();
  const { successStories } = t;

  return (
    <>
      <PageHeader title={successStories.title} subtitle={successStories.subtitle} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <SectionHeading
            eyebrow={successStories.caseStudiesEyebrow}
            title={successStories.caseStudiesTitle}
            align="start"
            className="mb-14"
          />

          <div className="space-y-10">
            {successStories.caseStudies.map((study, index) => (
              <article
                key={study.client}
                className="overflow-hidden rounded-sm border border-white/8 bg-bg-secondary/40"
              >
                <div className="grid lg:grid-cols-5">
                  <div
                    className={`border-b border-white/8 bg-accent-glow p-8 lg:col-span-2 lg:border-b-0 lg:border-e lg:p-10 ${
                      index % 2 === 1 ? "lg:order-2 lg:border-e-0 lg:border-s" : ""
                    }`}
                  >
                    <h3 className="text-xl font-bold text-text-primary">
                      {study.client}
                    </h3>
                    <p className="mt-3 text-sm text-text-secondary">
                      {study.industry}
                    </p>
                    <div className="mt-8 rounded-sm border border-accent/20 bg-bg-primary/50 p-5">
                      <p className="mb-2 text-xs font-semibold tracking-wider text-accent uppercase">
                        {successStories.result}
                      </p>
                      <p className="text-base font-medium leading-relaxed text-text-primary">
                        {study.result}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`space-y-8 p-8 lg:col-span-3 lg:p-10 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <CaseBlock
                      label={successStories.challenge}
                      content={study.challenge}
                    />
                    <CaseBlock
                      label={successStories.approach}
                      content={study.approach}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/8 bg-bg-secondary/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <SectionHeading
            eyebrow={successStories.testimonialsEyebrow}
            title={successStories.testimonialsTitle}
            className="mb-14"
          />

          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {successStories.testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="flex flex-col">
                <svg
                  className="mb-4 h-8 w-8 text-accent/40"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.45l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.45l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                </svg>
                <blockquote className="flex-1 text-base leading-relaxed text-text-secondary">
                  {testimonial.quote}
                </blockquote>
                <div className="mt-6 border-t border-white/8 pt-6">
                  <p className="text-sm font-semibold text-text-primary">
                    {testimonial.author}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary/80">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CaseBlock({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold tracking-wider text-accent uppercase">
        {label}
      </p>
      <p className="text-sm leading-relaxed text-text-secondary md:text-base">
        {content}
      </p>
    </div>
  );
}

"use client";

import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/ui/ContactForm";
import { siteConfig } from "@/src/constants/translations";
import { useLanguage } from "@/src/hooks/useLanguage";

export function ContactPageContent() {
  const { t } = useLanguage();
  const { contact } = t;

  return (
    <>
      <PageHeader title={contact.title} subtitle={contact.subtitle} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-text-primary">
                {contact.infoTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {contact.infoDescription}
              </p>

              <ul className="mt-10 space-y-6">
                <ContactInfoItem
                  label={contact.email}
                  value={siteConfig.email}
                  href={`mailto:${siteConfig.email}`}
                />
                <ContactInfoItem
                  label={contact.phone}
                  value={siteConfig.phone}
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                />
                <ContactInfoItem
                  label={contact.location}
                  value={contact.locationValue}
                />
              </ul>

              <div
                className="mt-12 hidden rounded-sm border border-white/8 bg-bg-secondary/50 p-6 lg:block"
                aria-hidden="true"
              >
                <div className="h-32 rounded-sm bg-[linear-gradient(135deg,rgba(20,184,166,0.15),rgba(17,24,39,0.8))]" />
                <p className="mt-4 text-xs text-text-secondary/60">
                  {contact.locationValue}
                </p>
              </div>
            </div>

            <div className="rounded-sm border border-white/8 bg-bg-secondary/40 p-6 md:p-10 lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactInfoItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <span className="block text-base text-text-primary">{value}</span>
  );

  return (
    <li>
      <p className="mb-1 text-xs font-semibold tracking-wider text-accent uppercase">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}

"use client";

import Link from "next/link";
import { navigation, siteConfig } from "@/src/constants/translations";
import { useLanguage } from "@/src/hooks/useLanguage";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-xl font-semibold text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t.site.name}
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-text-secondary">
              {t.site.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {t.nav[item.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-text-secondary">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>{t.contact.locationValue}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-8">
          <p className="text-xs text-text-secondary/60">
            {t.site.copyright.replace("{year}", String(currentYear))}
          </p>
        </div>
      </div>
    </footer>
  );
}

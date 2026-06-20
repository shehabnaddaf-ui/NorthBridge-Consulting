import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://northbridgeconsulting.com"),
  title: {
    default: "NorthBridge Consulting | نورث بريدج للاستشارات",
    template: "%s | NorthBridge Consulting",
  },
  description:
    "Business consulting and strategic advisory for growing companies. استشارات تجارية واستراتيجية للشركات النامية.",
  keywords: [
    "business consulting",
    "strategic advisory",
    "استشارات تجارية",
    "NorthBridge Consulting",
  ],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_GB",
    siteName: "NorthBridge Consulting",
  },
};

export function createPageMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

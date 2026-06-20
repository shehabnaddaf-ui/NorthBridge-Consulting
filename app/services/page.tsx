import { ServicesPageContent } from "@/components/pages/ServicesPageContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Services",
  "Business strategy, operations optimization, financial planning, and business development advisory."
);

export default function ServicesPage() {
  return <ServicesPageContent />;
}

import { ContactPageContent } from "@/components/pages/ContactPageContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact Us",
  "Get in touch with NorthBridge Consulting. London-based strategic advisory."
);

export default function ContactPage() {
  return <ContactPageContent />;
}

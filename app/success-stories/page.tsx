import { SuccessStoriesPageContent } from "@/components/pages/SuccessStoriesPageContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Success Stories",
  "Case studies and client testimonials from NorthBridge Consulting."
);

export default function SuccessStoriesPage() {
  return <SuccessStoriesPageContent />;
}

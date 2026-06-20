import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "About Us",
  "Learn about NorthBridge Consulting — our story, mission, vision, and core values."
);

export default function AboutPage() {
  return <AboutPageContent />;
}

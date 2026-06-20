import { HeroSection } from "@/components/sections/home/HeroSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { ServicesPreviewSection } from "@/components/sections/home/ServicesPreviewSection";
import { WhyChooseUsSection } from "@/components/sections/home/WhyChooseUsSection";
import { FinalCTASection } from "@/components/sections/home/FinalCTASection";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "NorthBridge Consulting | Strategic Advisory",
  "Building strategies that help businesses grow with confidence. نبني استراتيجيات تساعد الشركات على النمو بثقة."
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesPreviewSection />
      <WhyChooseUsSection />
      <FinalCTASection />
    </>
  );
}

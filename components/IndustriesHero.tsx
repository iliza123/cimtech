import { MarketingPageHero } from "@/components/MarketingPageHero";
import { industriesContent } from "@/content/industries";

export function IndustriesHero() {
  return (
    <MarketingPageHero
      image="/images/industries-hero.png"
      imageAlt="CIMtech Green Energy manufacturing floor with CNC machines and yellow safety lines"
      eyebrow="INDUSTRIES"
      headlineLead="BUILT FOR"
      headlineAccent="YOUR INDUSTRY."
      headlineLine2="FOUR VERTICALS. ONE STANDARD."
      body={industriesContent.body}
      primaryCta={{ label: "Start a project", href: "/contact" }}
      secondaryCta={{ label: "View capabilities", href: "/capabilities" }}
    />
  );
}

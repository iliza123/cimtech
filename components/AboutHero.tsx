import { MarketingPageHero } from "@/components/MarketingPageHero";
import { aboutContent } from "@/content/about";

export function AboutHero() {
  return (
    <MarketingPageHero
      image="/images/about-hero.png"
      imageAlt="Operator at a Maxcut CNC machine on the CIMtech Green Energy manufacturing floor"
      eyebrow="ABOUT"
      headlineLead="TWO DECADES OF"
      headlineAccent="PRECISION."
      headlineLine2="MANUFACTURING GLOBAL PROGRAMS."
      body={aboutContent.body}
      primaryCta={{ label: "Start a project", href: "/contact" }}
      secondaryCta={{ label: "Our capabilities", href: "/capabilities" }}
    />
  );
}

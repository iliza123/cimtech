import { MarketingPageHero } from "@/components/MarketingPageHero";
import { capabilitiesContent } from "@/content/capabilities";

export function CapabilitiesHero() {
  return (
    <MarketingPageHero
      image="/images/capabilities-hero.png"
      imageAlt="5-axis CNC machining at CIMtech Green Energy — AS9100D certified machine shop in Canada"
      eyebrow="CAPABILITIES"
      headlineLead="WHAT WE MAKE,"
      headlineAccent="TO SPEC."
      headlineLine2="AT SCALE."
      body={capabilitiesContent.heroBody}
      primaryCta={capabilitiesContent.cta}
      secondaryCta={{ label: "What we build", href: "/what-we-build" }}
    />
  );
}

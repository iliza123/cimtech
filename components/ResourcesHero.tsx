import { MarketingPageHero } from "@/components/MarketingPageHero";
import { resourcesContent } from "@/content/pages";

export function ResourcesHero() {
  return (
    <MarketingPageHero
      image="/images/resources-hero.png"
      imageAlt="CIMtech Green Energy operator inspecting a precision component on a measuring machine"
      eyebrow="RESOURCES"
      headlineLead="INSIGHTS,"
      headlineAccent="CERTIFICATIONS,"
      headlineLine2="AND CASE STUDIES."
      body={resourcesContent.body}
      primaryCta={{ label: "View capabilities", href: "/capabilities" }}
      secondaryCta={{ label: "Contact us", href: "/contact" }}
    />
  );
}

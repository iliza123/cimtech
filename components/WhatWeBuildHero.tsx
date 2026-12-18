import { MarketingPageHero } from "@/components/MarketingPageHero";
import { whatWeBuildContent } from "@/content/pages";

export function WhatWeBuildHero() {
  return (
    <MarketingPageHero
      image="/images/what-we-build-hero.png"
      imageAlt="CIMtech Green Energy technician inspecting a precision component under a digital microscope"
      eyebrow="WHAT WE BUILD"
      headlineLead="FROM CONCEPT"
      headlineAccent="TO PRODUCTION."
      headlineLine2="PRECISION ACROSS FOUR INDUSTRIES."
      body={whatWeBuildContent.body}
      primaryCta={{
        label: whatWeBuildContent.cta.label,
        href: whatWeBuildContent.cta.href,
      }}
      secondaryCta={{ label: "View capabilities", href: "/capabilities" }}
    />
  );
}

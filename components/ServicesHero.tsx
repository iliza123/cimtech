import { MarketingPageHero } from "@/components/MarketingPageHero";
import { servicesContent } from "@/content/services";

export function ServicesHero() {
  return <MarketingPageHero {...servicesContent.hero} />;
}

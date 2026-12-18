import { IndustriesHero } from "@/components/IndustriesHero";
import { IndustryCleanEnergy } from "@/components/IndustryCleanEnergy";
import { IndustryCommercial } from "@/components/IndustryCommercial";
import { IndustryConsumer } from "@/components/IndustryConsumer";
import { IndustryDefense } from "@/components/IndustryDefense";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Defence Manufacturing Company | Aerospace & Hydrogen — CIMtech",
  description:
    "Defence manufacturing company and contract manufacturer for aerospace components. Hydrogen component manufacturing company and electrolyzer component manufacturer.",
  path: "/industries",
  image: "/images/industries-hero.png",
  absoluteTitle: true,
});

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />

      <IndustryDefense />

      <IndustryCommercial />

      <IndustryConsumer />

      <IndustryCleanEnergy />
    </>
  );
}

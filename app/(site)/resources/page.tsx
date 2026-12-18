import { ResourcesCapabilityBriefs } from "@/components/ResourcesCapabilityBriefs";
import { ResourcesCaseStudies } from "@/components/ResourcesCaseStudies";
import { ResourcesCertifications } from "@/components/ResourcesCertifications";
import { ResourcesHero } from "@/components/ResourcesHero";
import { ResourcesInsights } from "@/components/ResourcesInsights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AS9100D & CNC Manufacturing Insights | CIMtech",
  description:
    "Insights and capability briefs from an AS9100D certified machine shop in Canada — 5-axis CNC, aerospace, defence, and hydrogen manufacturing.",
  path: "/resources",
  image: "/images/resources-hero.png",
  absoluteTitle: true,
});

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />

      <ResourcesInsights />

      <ResourcesCaseStudies />

      <ResourcesCertifications />

      <ResourcesCapabilityBriefs />
    </>
  );
}

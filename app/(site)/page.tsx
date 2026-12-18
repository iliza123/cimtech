import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { OurCapabilities } from "@/components/OurCapabilities";
import { ProvenImpact } from "@/components/ProvenImpact";
import { RiseMissionPartner } from "@/components/RiseMissionPartner";
import { TrustedByLeaders } from "@/components/TrustedByLeaders";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Advanced Manufacturing Company Canada | CIMtech Green Energy",
  description:
    "Advanced manufacturing company Canada. AS9100D machine shop for 5-axis CNC, aerospace & defence, hydrogen and electrolyzer components. Vancouver.",
  path: "/",
  image: "/images/hero-home.png",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <OurCapabilities />
      <ProvenImpact />
      <TrustedByLeaders />
      <Leadership />
      <RiseMissionPartner />
    </>
  );
}

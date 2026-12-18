import { AboutCertifications } from "@/components/AboutCertifications";
import { AboutCompany } from "@/components/AboutCompany";
import { AboutCoreValues } from "@/components/AboutCoreValues";
// import { AboutFounder } from "@/components/AboutFounder";
import { AboutGrowth } from "@/components/AboutGrowth";
import { AboutHero } from "@/components/AboutHero";
import { AboutMilestones } from "@/components/AboutMilestones";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About CIMtech — Advanced Manufacturing Company Canada",
  description:
    "Advanced manufacturing company Canada since 2005. AS9100D certified machine shop for aerospace, defence, and low-volume precision manufacturing.",
  path: "/about",
  image: "/images/about-hero.png",
  absoluteTitle: true,
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      {/* <AboutFounder /> — replaced with company-focused section */}
      <AboutCompany />
      <AboutCertifications />
      <AboutMilestones />
      <AboutCoreValues />
      <AboutGrowth />
    </>
  );
}

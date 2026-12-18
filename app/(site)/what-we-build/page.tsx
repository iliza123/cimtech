import { WhatWeBuildAssemblies } from "@/components/WhatWeBuildAssemblies";
import { WhatWeBuildHero } from "@/components/WhatWeBuildHero";
import { WhatWeBuildPortfolio } from "@/components/WhatWeBuildPortfolio";
import { WhatWeBuildPrecision } from "@/components/WhatWeBuildPrecision";
import { WhatWeBuildProduction } from "@/components/WhatWeBuildProduction";
import { WhatWeBuildPrototypes } from "@/components/WhatWeBuildPrototypes";
import { WhatWeBuildRise } from "@/components/WhatWeBuildRise";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hydrogen & Electrolyzer Component Manufacturer | CIMtech",
  description:
    "Hydrogen component manufacturing company and electrolyzer component manufacturer. Aerospace assemblies from prototype to production.",
  path: "/what-we-build",
  image: "/images/what-we-build-hero.png",
  absoluteTitle: true,
});

export default function WhatWeBuildPage() {
  return (
    <>
      <WhatWeBuildHero />
      <WhatWeBuildPrecision />
      <WhatWeBuildAssemblies />
      <WhatWeBuildPrototypes />
      <WhatWeBuildProduction />
      <WhatWeBuildPortfolio />
      <WhatWeBuildRise />
    </>
  );
}

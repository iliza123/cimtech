import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { whatWeBuildContent } from "@/content/pages";

export function WhatWeBuildAssemblies() {
  const pillar = whatWeBuildContent.pillars[1];

  return (
    <section className="scroll-mt-28 overflow-hidden bg-[#0b1220] text-white">
      {/* Mobile / tablet — image top, content below */}
      <div className="w-full min-w-0 lg:hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1220] sm:aspect-[16/9]">
          <Image
            src="/images/what-we-build-assemblies.png"
            alt="Precision-machined metal assembly with intricate lattice structure on the CIMtech Green Energy manufacturing floor"
            fill
            quality={92}
            className="object-contain object-center"
            sizes="100vw"
            priority={false}
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10">
          <div className="w-full min-w-0 max-w-lg">
            <Reveal variant="fadeUp">
              <p className="break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                / {pillar.number}
              </p>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.06}>
              <h2
                className={`mt-3 max-w-full text-balance sm:mt-2.5 ${typography.sectionHeading}`}
              >
                Full{" "}
                <span className={typography.sectionAccent}>Assemblies</span>
              </h2>
            </Reveal>

            <Reveal variant="softRise" delay={0.12}>
              <p
                className={`mt-3.5 break-words text-pretty ${typography.bodyDark}`}
              >
                {pillar.body}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Desktop — copy left, image right */}
      <div className="hidden w-full min-w-0 lg:grid lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-w-0 flex-col justify-center py-12 pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] pr-10 xl:py-14 xl:pl-[max(3rem,calc((100vw-1400px)/2+3rem))] xl:pr-12">
          <div className="w-full min-w-0 max-w-lg">
            <Reveal variant="fadeUp">
              <p className="break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                / {pillar.number}
              </p>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.06}>
              <h2
                className={`mt-3 max-w-full text-balance sm:mt-2.5 ${typography.sectionHeading}`}
              >
                Full{" "}
                <span className={typography.sectionAccent}>Assemblies</span>
              </h2>
            </Reveal>

            <Reveal variant="softRise" delay={0.12}>
              <p
                className={`mt-3.5 break-words text-pretty ${typography.bodyDark}`}
              >
                {pillar.body}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative flex min-h-[360px] w-full min-w-0 items-center justify-center overflow-hidden bg-[#0b1220] xl:min-h-[400px]">
          <Image
            src="/images/what-we-build-assemblies.png"
            alt="Precision-machined metal assembly with intricate lattice structure on the CIMtech Green Energy manufacturing floor"
            fill
            quality={92}
            className="object-contain object-center"
            sizes="50vw"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}

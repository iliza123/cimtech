import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { whatWeBuildContent } from "@/content/pages";

export function WhatWeBuildProduction() {
  const pillar = whatWeBuildContent.pillars[3];

  return (
    <section className="overflow-hidden bg-[#f7f8f6] text-white">
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid w-full min-w-0 overflow-hidden bg-[#050a0e] lg:grid-cols-2 lg:items-stretch">
          {/* Image — above copy when stacked */}
          <div className="relative order-1 flex min-h-[280px] w-full items-center justify-center overflow-hidden bg-[#050a0e] sm:min-h-[340px] lg:order-2 lg:min-h-[480px] xl:min-h-[520px]">
            <Image
              src="/images/what-we-build-production.png"
              alt="Rows of fuel cell stack assemblies on pallets across the CIMtech Green Energy production floor"
              fill
              quality={95}
              className="object-contain object-center"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority={false}
            />
          </div>

          {/* Copy — below image when stacked; left on desktop */}
          <div className="order-2 flex min-w-0 flex-col justify-center px-4 py-10 sm:px-8 sm:py-12 lg:order-1 lg:px-10 lg:py-14 lg:pr-10 xl:px-12 xl:py-16">
            <div className="w-full min-w-0 max-w-lg">
              <Reveal variant="fadeRight">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="block h-0.5 w-8 shrink-0 bg-signal" aria-hidden />
                  <p className="min-w-0 break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                    / {pillar.number}
                  </p>
                </div>
              </Reveal>

              <Reveal variant="scaleIn" delay={0.06}>
                <p
                  className="mt-5 font-extrabold leading-none tracking-[-0.04em] text-signal sm:mt-7"
                  style={{ fontSize: "clamp(2.5rem, 12vw, 4.75rem)" }}
                  aria-label="60,000 plus devices shipped"
                >
                  60,000+
                </p>
              </Reveal>

              <Reveal variant="fadeRight" delay={0.12}>
                <h2
                  className={`mt-3.5 text-balance sm:mt-5 ${typography.sectionHeading}`}
                >
                  Production
                  <br />
                  <span className={typography.sectionAccent}>at Scale</span>
                </h2>
              </Reveal>

              <Reveal variant="softRise" delay={0.2}>
                <p
                  className={`mt-4 break-words text-pretty sm:mt-5 ${typography.bodyDark}`}
                >
                  {pillar.body}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

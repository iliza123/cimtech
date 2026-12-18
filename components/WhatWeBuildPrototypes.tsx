import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { whatWeBuildContent } from "@/content/pages";

export function WhatWeBuildPrototypes() {
  const pillar = whatWeBuildContent.pillars[2];

  return (
    <section className="overflow-hidden bg-[#f7f8f6] text-[#1a2420]">
      {/* Mobile / tablet — stack */}
      <div className="w-full min-w-0 lg:hidden">
        <Reveal variant="fadeUp" className="w-full min-w-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src="/images/what-we-build-prototypes.png"
              alt="CIMtech Green Energy operator at a CNC machine on the manufacturing floor"
              fill
              quality={95}
              className="object-cover object-[42%_center]"
              sizes="100vw"
              priority={false}
            />
          </div>
        </Reveal>

        <div className="w-full min-w-0 border-t border-[#d7ddd9] bg-white px-4 py-8 sm:px-8 sm:py-10">
          <Reveal variant="fadeRight">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="block h-0.5 w-8 shrink-0 bg-signal" aria-hidden />
              <p className="min-w-0 break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                {pillar.number}
              </p>
            </div>
          </Reveal>

          <Reveal variant="fadeRight" delay={0.08}>
            <h2
              className={`mt-4 text-balance text-[#102018] sm:mt-5 ${typography.sectionHeading}`}
            >
              Prototypes
              <br />
              <span className={typography.sectionAccent}>&amp; NPI</span>
            </h2>
          </Reveal>

          <Reveal variant="fadeRight" delay={0.16}>
            <p
              className={`mt-5 max-w-lg break-words text-pretty sm:mt-7 md:mt-8 ${typography.bodyLight}`}
            >
              {pillar.body}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Desktop — image fills its frame; copy card beside it */}
      <div className="relative hidden w-full min-w-0 lg:block">
        <div className="relative mx-auto grid w-full min-w-0 max-w-[1400px] grid-cols-2 items-center gap-0 px-10 py-12 xl:px-12 xl:py-16">
          <Reveal variant="fadeUp" className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src="/images/what-we-build-prototypes2.png"
              alt="CIMtech Green Energy operator at a CNC machine on the manufacturing floor"
              fill
              quality={95}
              className="object-cover object-[42%_center]"
              sizes="(min-width: 1280px) 45vw, 50vw"
              priority={false}
            />
            <p className="absolute bottom-4 left-4 z-10 break-words font-mono text-sm font-medium tracking-[0.16em] text-white drop-shadow sm:text-[15px]">
              {pillar.number} · {pillar.title}
            </p>
          </Reveal>

          <div className="flex h-full items-center justify-center bg-[#f7f8f6] pl-8 xl:pl-12">
            <Reveal variant="fadeRight" className="h-full w-full max-w-lg">
              <div className="flex w-full flex-col justify-center border border-[#d7ddd9] bg-white px-8 py-10 xl:px-11 xl:py-12">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="block h-0.5 w-8 shrink-0 bg-signal" aria-hidden />
                  <p className="min-w-0 break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                    {pillar.number}
                  </p>
                </div>

                <h2
                  className={`mt-5 text-balance text-[#102018] ${typography.sectionHeading}`}
                >
                  Prototypes
                  <br />
                  <span className={typography.sectionAccent}>&amp; NPI</span>
                </h2>

                <p
                  className={`mt-7 break-words text-pretty xl:mt-9 ${typography.bodyLight}`}
                >
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

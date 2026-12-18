import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { whatWeBuildContent } from "@/content/pages";

function PrecisionHeading({
  number,
  className = "",
  light = false,
}: {
  number: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={`relative min-w-0 overflow-visible ${className}`}>
      <span
        className={`pointer-events-none absolute left-0 top-0 block select-none font-mono font-medium leading-[0.9] tracking-tighter ${
          light
            ? "text-[4rem] text-[#1a2420]/[0.08]"
            : "text-[4.5rem] text-[#1a2420] opacity-[0.07] sm:text-[7.5rem] lg:text-[10.5rem] xl:text-[11.5rem]"
        }`}
        aria-hidden
      >
        {number}
      </span>

      <Reveal variant="fadeLeft">
        <div className="flex items-center gap-4">
          <span className="block h-0.5 w-10 shrink-0 bg-signal sm:h-0.5 sm:w-12" aria-hidden />
          <p className="font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
            {number}
          </p>
        </div>
      </Reveal>

      <Reveal variant="fadeLeft" delay={0.08}>
        <h2
          className={`relative mt-4 max-w-full break-words text-balance text-[#102018] sm:mt-5 lg:mt-7 ${typography.sectionHeading}`}
        >
          Precision
          <br />
          <span className={typography.sectionAccent}>Components</span>
        </h2>
      </Reveal>
    </div>
  );
}

export function WhatWeBuildPrecision() {
  const pillar = whatWeBuildContent.pillars[0];

  return (
    <section className="bg-[#f7f8f6] text-[#1a2420]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-8 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:px-10 lg:py-14 xl:gap-14 xl:px-12 xl:py-16">
        <Reveal variant="luxuryZoom" className="relative w-full min-w-0">
          <div className="relative overflow-hidden border border-[#e5ebe7] bg-white p-1.5 sm:p-2.5 lg:p-3">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5] xl:min-h-[min(580px,70vh)] xl:aspect-auto">
              <Image
                src="/images/what-we-build-precision.png"
                alt="CNC spindle machining a precision metal component"
                fill
                quality={92}
                className="max-w-full object-cover object-[30%_center] sm:object-[28%_center] lg:object-[30%_center]"
                sizes="(min-width: 1024px) 55vw, 100vw"
                priority={false}
              />

              {/* Mobile overlay wash so title stays readable */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] lg:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(247,248,246,0.55) 38%, rgba(247,248,246,0.92) 72%, #f7f8f6 100%)",
                }}
                aria-hidden
              />

              {/* Mobile title over image */}
              <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-5 pt-10 sm:px-5 sm:pb-6 lg:hidden">
                <PrecisionHeading number={pillar.number} light />
              </div>
            </div>
          </div>

          <div className="mt-3 hidden min-w-0 items-center gap-3 px-0.5 lg:flex">
            <span className="block h-px w-7 shrink-0 bg-[#c5cdc8]" aria-hidden />
            <p className="min-w-0 break-words font-mono text-sm font-medium tracking-[0.16em] text-[#5a6560] sm:text-[15px] sm:tracking-[0.18em]">
              {pillar.number} · {pillar.title}
            </p>
          </div>
        </Reveal>

        <div className="relative min-w-0 overflow-visible lg:pt-6">
          <div className="hidden lg:block">
            <PrecisionHeading number={pillar.number} className="pt-6 sm:pt-8 lg:pt-0" />
          </div>

          <Reveal variant="fadeLeft" delay={0.14}>
            <div
              className="mt-1 flex items-center gap-4 lg:mt-5"
              aria-hidden
            >
              <span className="block h-px w-full max-w-[4.5rem] bg-[#d7ddd9]" />
              <span className="block size-1 shrink-0 rounded-full bg-signal" />
            </div>
          </Reveal>

          <Reveal variant="fadeLeft" delay={0.18}>
            <p
              className={`mt-4 max-w-lg break-words text-pretty sm:mt-5 ${typography.bodyLight}`}
            >
              {pillar.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

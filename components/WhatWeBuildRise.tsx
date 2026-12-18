import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { whatWeBuildContent } from "@/content/pages";

export function WhatWeBuildRise() {
  const { rise } = whatWeBuildContent;
  const [lead, ...accentParts] = rise.title.split(":");
  const accentTitle = accentParts.length
    ? accentParts.join(":").trim()
    : rise.title;
  const leadTitle = accentParts.length ? lead.trim() : "";

  return (
    <section className="relative isolate z-0 overflow-hidden border-b border-[#0a1520] bg-[#f7f8f6] text-[#12201a]">
      <div className="relative mx-auto w-full min-w-0 max-w-[1400px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="grid min-w-0 overflow-hidden border border-[#d7ddd9] bg-white lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          {/* Photo panel — contained, natural landscape crop */}
          <Reveal
            variant="luxuryZoom"
            className="relative min-h-[240px] w-full overflow-hidden bg-[#061018] sm:min-h-[320px] lg:min-h-[440px]"
          >
            <Image
              src="/images/what-we-build-rise.png"
              alt="Military drone powered by Rise Mission Power portable clean energy in the field"
              fill
              quality={95}
              className="object-cover object-center"
              sizes="(max-width: 1023px) 100vw, 70vw"
              priority={false}
            />
          </Reveal>

          {/* Copy panel */}
          <div className="flex min-w-0 flex-col justify-center bg-[#061018] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-12">
            <Reveal variant="fadeUp">
              <SectionLabel tone="dark">Clean Energy Brand</SectionLabel>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.08}>
              <h2
                className={`max-w-full text-balance ${typography.sectionHeading}`}
              >
                {leadTitle ? (
                  <>
                    <span className="block text-white">{leadTitle}</span>
                    <span
                      className={`mt-1.5 block ${typography.sectionAccent}`}
                    >
                      {accentTitle}
                    </span>
                  </>
                ) : (
                  <span className={typography.sectionAccent}>{accentTitle}</span>
                )}
              </h2>
            </Reveal>

            <Reveal variant="blurIn" delay={0.16}>
              <p
                className={`mt-5 max-w-md text-pretty sm:mt-6 ${typography.bodyDark}`}
              >
                {rise.body}
              </p>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.26}>
              <div className="mt-8 sm:mt-9">
                <Button
                  href={rise.cta.href}
                  external
                  className="w-full justify-center sm:w-auto"
                >
                  {rise.cta.label}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { industriesContent } from "@/content/industries";

export function IndustryCommercial() {
  const sector = industriesContent.sectors[1];
  const whyProofMatch = sector.why.match(/([\d,]+)\+/);
  const whyProof = whyProofMatch ? `${whyProofMatch[1]}+` : null;
  const whyBody = sector.why
    .replace(/^Proven scale with [\d,]+\+ devices shipped\.\s*/i, "")
    .trim();

  return (
    <section
      id={sector.id}
      className="scroll-mt-28 overflow-hidden bg-[#0a1118] text-white"
    >
      <div className="grid w-full min-w-0 lg:grid-cols-2 lg:items-stretch">
        {/* Left — copy */}
        <div className="relative order-2 flex min-w-0 flex-col justify-center bg-[#0a1118] px-5 py-10 sm:px-8 sm:py-12 lg:order-1 lg:py-14 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-10 xl:py-16 xl:pr-12">
          <div className="w-full min-w-0 max-w-xl">
            <Reveal variant="fadeRight">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="block h-0.5 w-8 shrink-0 bg-signal sm:w-10" aria-hidden />
                <p className="min-w-0 break-words font-mono text-sm font-semibold tracking-[0.16em] text-signal sm:text-base sm:tracking-[0.18em]">
                  {sector.number}
                </p>
              </div>
            </Reveal>

            <Reveal variant="fadeRight" delay={0.08}>
              <h2
                className={`mt-3 text-balance sm:mt-3.5 ${typography.sectionHeading}`}
              >
                {sector.titleLead}{" "}
                <span className={typography.sectionAccent}>
                  {sector.titleAccent}
                </span>
              </h2>
            </Reveal>

            <Reveal variant="softRise" delay={0.14}>
              <p
                className={`mt-4 break-words text-pretty sm:mt-5 ${typography.bodyDark}`}
              >
                {sector.solve}
              </p>
            </Reveal>

            <div className="mt-8 grid w-full min-w-0 grid-cols-1 gap-8 border-t border-white/15 pt-8 sm:mt-10 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-white/15 sm:pt-9">
              <Reveal variant="softRise" delay={0.2}>
                <div className="min-w-0 sm:pr-8">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="block h-px w-5 shrink-0 bg-signal" aria-hidden />
                    <p className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-white sm:text-sm">
                      Why CIMtech Green Energy
                    </p>
                  </div>
                  {whyProof ? (
                    <>
                      <p className="mt-4 font-mono text-[2rem] font-medium leading-none tracking-[-0.02em] text-signal sm:text-[2.35rem]">
                        {whyProof}
                      </p>
                      <p className="mt-2 font-mono text-sm font-medium uppercase tracking-[0.18em] text-white/65 sm:text-xs">
                        Devices shipped
                      </p>
                    </>
                  ) : null}
                  <p className="mt-3 break-words text-pretty text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
                    {whyBody || sector.why}
                  </p>
                </div>
              </Reveal>

              <Reveal variant="softRise" delay={0.28}>
                <div className="min-w-0 border-t border-white/10 pt-8 sm:border-t-0 sm:pl-8 sm:pt-0">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="block h-px w-5 shrink-0 bg-signal" aria-hidden />
                    <p className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-white sm:text-sm">
                      Typical work
                    </p>
                  </div>
                  <p className="mt-4 break-words text-pretty text-base leading-relaxed text-white sm:mt-5 lg:text-lg lg:leading-[1.75]">
                    {sector.typical}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Right — facility image, natural fit (no stretch) */}
        <div className="relative order-1 flex min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#0a1118] sm:min-h-[340px] lg:order-2 lg:min-h-[560px] xl:min-h-[620px]">
          <div className="relative h-full w-full max-lg:aspect-[4/3] max-lg:min-h-[240px]">
            <Image
              src="/images/industries-commercial.png"
              alt="CIMtech Green Energy manufacturing floor with Maxcut machines and technicians"
              fill
              quality={92}
              className="object-contain object-center lg:object-right"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority={false}
            />
          </div>
          {/* Soft blend from copy into the photo */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#0a1118] via-[#0a1118]/50 to-transparent lg:block xl:w-28"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0a1118] to-transparent lg:hidden"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

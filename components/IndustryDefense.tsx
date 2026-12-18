import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { industriesContent } from "@/content/industries";

export function IndustryDefense() {
  const sector = industriesContent.sectors[0];

  return (
    <section
      id={sector.id}
      className="scroll-mt-28 overflow-hidden bg-white text-[#1a2420]"
    >
      <div className="grid w-full min-w-0 lg:grid-cols-2 lg:items-stretch">
        {/* Left — image fills the panel edge-to-edge; stacks above copy until lg */}
        <div className="relative aspect-[4/3] w-full min-h-[280px] overflow-hidden bg-[#0b1220] sm:min-h-[340px] lg:aspect-auto lg:min-h-[580px] lg:self-stretch xl:min-h-[640px]">
          <Image
            src="/images/industries-defense.png"
            alt="Rise Mission Power portable generator in a military field operation"
            fill
            quality={95}
            className="object-cover object-center"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={false}
          />
          {/* Soft white fade into copy */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-r from-transparent via-white/50 to-white lg:block xl:w-32"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/60 to-transparent lg:hidden"
            aria-hidden
          />
        </div>

        {/* Right copy */}
        <div className="flex min-w-0 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 md:px-10 md:py-16 lg:px-12 lg:py-20 xl:px-14 xl:py-24">
          <Reveal variant="fadeRight">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="block h-0.5 w-8 shrink-0 bg-signal sm:w-10" aria-hidden />
              <p className="min-w-0 break-words font-mono text-sm font-medium tracking-[0.18em] text-signal sm:text-base lg:text-lg">
                {sector.number}
              </p>
            </div>
          </Reveal>

          <Reveal variant="fadeRight" delay={0.08}>
            <h2
              className={`mt-2.5 text-balance text-[#102018] sm:mt-4 ${typography.sectionHeading}`}
            >
              {sector.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {sector.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal variant="softRise" delay={0.16}>
            <p
              className={`mt-4 break-words text-pretty sm:mt-5 ${typography.bodyLight}`}
            >
              {sector.solve}
            </p>
          </Reveal>

          <div className="mt-7 grid w-full min-w-0 grid-cols-1 gap-6 border-t border-[#1a2420]/12 pt-6 sm:mt-10 sm:grid-cols-2 sm:gap-7 sm:pt-7">
            <Reveal variant="softRise" delay={0.22}>
              <div className="min-w-0">
                <p className="break-words text-sm font-bold uppercase tracking-[0.14em] text-[#102018] sm:text-sm">
                  Why CIMtech Green Energy
                </p>
                <span className="mt-2 block h-0.5 w-7 bg-signal" aria-hidden />
                <p className="mt-3 break-words text-pretty text-base leading-relaxed text-[#0b1220] lg:text-lg lg:leading-[1.75]">
                  {sector.why}
                </p>
              </div>
            </Reveal>
            <Reveal variant="softRise" delay={0.3}>
              <div className="min-w-0">
                <p className="break-words text-sm font-bold uppercase tracking-[0.14em] text-[#102018] sm:text-sm">
                  Typical work
                </p>
                <span className="mt-2 block h-0.5 w-7 bg-signal" aria-hidden />
                <p className="mt-3 break-words text-pretty text-base leading-relaxed text-[#0b1220] lg:text-lg lg:leading-[1.75]">
                  {sector.typical}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

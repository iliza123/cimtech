import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { industriesContent } from "@/content/industries";

const columns = [
  { key: "solve", label: "What we solve", step: "01" },
  { key: "why", label: "Why CIMtech Green Energy", step: "02" },
  { key: "typical", label: "Typical work", step: "03" },
] as const;

export function IndustryConsumer() {
  const sector = industriesContent.sectors[2];

  return (
    <section
      id={sector.id}
      className="scroll-mt-28 overflow-hidden bg-white text-[#1a2420]"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-[1400px] gap-3 px-0 pb-12 pt-0 sm:gap-10 sm:px-8 sm:py-16 md:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-10 lg:py-20 xl:gap-16 xl:px-12 xl:py-24">
        {/* Framed product photography — inset, magazine crop */}
        <Reveal variant="luxuryZoom" className="relative w-full min-w-0 max-w-full sm:px-0">
          <div className="relative aspect-[4/5] w-full max-w-full overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5] lg:max-h-[640px] xl:min-h-[560px] xl:max-h-none xl:aspect-auto">
            <Image
              src="/images/industries-consumer.png"
              alt="CIMtech Green Energy consumer product prototyping — CAD laptop, device shells, and technicians on the floor"
              fill
              className="max-w-full object-cover object-[48%_28%] sm:object-[45%_32%] lg:object-[42%_30%]"
              sizes="(min-width: 1024px) 48vw, 100vw"
              priority={false}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 55%, rgba(10,17,24,0.35) 82%, rgba(10,17,24,0.5) 92%, #ffffff 100%)",
              }}
            />
            <div className="absolute bottom-8 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
              <p className="break-words font-mono text-sm font-medium tracking-[0.14em] text-white sm:text-base sm:tracking-[0.16em]">
                {sector.number} · NPI TO PRODUCTION
              </p>
            </div>
          </div>
        </Reveal>

        <div className="w-full min-w-0 max-w-full px-4 sm:px-0">
          <Reveal variant="fadeLeft">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="block h-0.5 w-8 shrink-0 bg-signal sm:w-10" aria-hidden />
              <p className="font-mono text-sm font-medium tracking-[0.18em] text-signal sm:text-base lg:text-lg">
                {sector.number}
              </p>
            </div>
          </Reveal>

          <Reveal variant="fadeLeft" delay={0.08}>
            <h2
              className={`mt-2.5 max-w-full text-balance text-[#102018] sm:mt-4 ${typography.sectionHeading}`}
            >
              {sector.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {sector.titleAccent}
              </span>
            </h2>
          </Reveal>

          {/* Vertical narrative — not a 3-col grid */}
          <div className="mt-8 w-full min-w-0 space-y-0 sm:mt-10 md:mt-11">
            {columns.map((column, index) => (
              <Reveal key={column.key} variant="softRise" delay={0.12 + index * 0.08}>
                <div
                  className={`grid w-full min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-[#1a2420]/10 py-5 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-5 sm:py-7 ${
                    index === 0 ? "border-t" : ""
                  } border-b`}
                >
                  <p className="pt-0.5 font-mono text-lg font-medium tracking-tight text-signal sm:text-xl lg:text-[1.4rem]">
                    {column.step}
                  </p>
                  <div className="min-w-0">
                    <p className="break-words text-sm font-bold uppercase tracking-[0.14em] sm:text-sm">
                      {column.label}
                    </p>
                    <p className="mt-2.5 break-words text-pretty text-base leading-relaxed text-[#0b1220] sm:mt-3 lg:text-lg lg:leading-[1.75]">
                      {sector[column.key]}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

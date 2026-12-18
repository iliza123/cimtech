import { AppImage as Image } from "@/components/AppImage";
import { typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { industriesContent } from "@/content/industries";

const columns = [
  { key: "solve", label: "What we solve" },
  { key: "why", label: "Why CIMtech Green Energy" },
  { key: "typical", label: "Typical work" },
] as const;

/** Native size of industries-clean-energy.png — keep frame locked so side panels aren’t cropped */
const IMAGE_ASPECT = "1713 / 918";

export function IndustryCleanEnergy() {
  const sector = industriesContent.sectors[3];

  return (
    <section
      id={sector.id}
      className="scroll-mt-28 overflow-hidden bg-[#061018] text-white"
    >
      <div className="grid w-full min-w-0 lg:grid-cols-2 lg:items-center">
        {/* Left — stacked copy */}
        <div className="relative order-2 flex min-w-0 flex-col justify-center bg-[#061018] px-5 py-10 sm:px-8 sm:py-12 lg:order-1 lg:py-14 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-10 xl:py-16 xl:pr-12">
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

            <div className="mt-8 w-full min-w-0 border-t border-white/15 sm:mt-10">
              {columns.map((column, index) => (
                <Reveal
                  key={column.key}
                  variant="softRise"
                  delay={0.12 + index * 0.08}
                >
                  <div
                    className={[
                      "grid w-full min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-4 sm:py-6",
                      index < columns.length - 1
                        ? "border-b border-white/10"
                        : "",
                    ].join(" ")}
                  >
                    <p className="pt-0.5 font-mono text-sm font-medium tracking-tight text-signal sm:text-base">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="min-w-0">
                      <p className="break-words text-sm font-bold uppercase tracking-[0.14em] sm:text-sm">
                        {column.label}
                      </p>
                      <span className="mt-2 block h-0.5 w-7 bg-signal" aria-hidden />
                      <p className="mt-3 break-words text-pretty text-base leading-relaxed text-white sm:text-[17px] sm:leading-[1.7]">
                        {sector[column.key]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Right — full triptych (aspect locked, no side crop) */}
        <div
          className="relative order-1 w-full overflow-hidden bg-[#061018] lg:order-2"
          style={{ aspectRatio: IMAGE_ASPECT }}
        >
          <Image
            src="/images/industries-clean-energy.png"
            alt="CIMtech Green Energy clean energy — FedEx hydrogen ground support, factory assembly, and fuel cell components"
            fill
            quality={95}
            className="object-contain object-center"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={false}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-14 bg-gradient-to-r from-[#061018] via-[#061018]/40 to-transparent lg:block xl:w-20"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#061018] to-transparent lg:hidden"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

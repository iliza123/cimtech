import { AppImage as Image } from "@/components/AppImage";
import { SectionLabel, typography } from "@/components/HudLabel";
import { capabilitiesContent } from "@/content/capabilities";

export function CapabilitiesFacility() {
  const { facility } = capabilitiesContent;

  return (
    <section
      id="facility"
      className="scroll-mt-28 overflow-x-hidden bg-[#0a1118] text-white"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-[1400px] items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-20 xl:gap-14 xl:px-12 xl:py-24">
        <div className="w-full min-w-0">
          <SectionLabel tone="dark">{facility.eyebrow}</SectionLabel>
          <h2 className={`max-w-full text-balance ${typography.sectionHeading}`}>
            {facility.titleLead}{" "}
            <span className={typography.sectionAccent}>
              {facility.titleAccent}
            </span>
          </h2>

          <div className="mt-6 min-w-0 border-t border-white/15 sm:mt-8">
            {facility.groups.map((group) => (
              <div
                key={group.title}
                className="min-w-0 border-b border-white/15 py-4 sm:py-5"
              >
                <h3 className="break-words text-[15px] font-bold uppercase tracking-[0.08em] sm:text-base">
                  {group.title}
                </h3>
                <p
                  className={`mt-2 break-words text-pretty ${typography.bodyDark}`}
                >
                  {group.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full min-w-0 max-w-full overflow-hidden rounded-2xl sm:aspect-[16/11] sm:min-h-[360px] md:min-h-[420px] lg:aspect-auto lg:min-h-[520px] lg:rounded-3xl xl:min-h-[560px]">
          <Image
            src="/images/capabilities-facility.png"
            alt="CIMtech Green Energy operator at a CNC control panel on the manufacturing floor"
            fill
            quality={92}
            className="max-w-full object-cover object-center"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}

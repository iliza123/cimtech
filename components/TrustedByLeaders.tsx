import { AppImage as Image } from "@/components/AppImage";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { homeContent } from "@/content/home";

type Partner = (typeof homeContent.trustedBy.partners)[number];

function PartnerSlide({
  partners,
  suffix,
}: {
  partners: readonly Partner[];
  suffix: string;
}) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 sm:gap-16 md:gap-20 lg:gap-24"
      aria-hidden={suffix !== "a"}
    >
      {partners.map((partner) => (
        <li
          key={`${partner.name}-${suffix}`}
          className="flex h-16 w-[7.5rem] shrink-0 items-center justify-center sm:h-[4.5rem] sm:w-[8.5rem] md:w-36"
        >
          <Image
            src={partner.logo}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            unoptimized
            className="partner-logo max-h-10 w-auto max-w-[7rem] object-contain sm:max-h-11 sm:max-w-[8rem]"
          />
        </li>
      ))}
    </ul>
  );
}

export function TrustedByLeaders() {
  const c = homeContent.trustedBy;

  return (
    <section className="relative overflow-hidden bg-[#f4f6f5] text-slate-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cpath fill='none' stroke='%2329b34b' stroke-width='1' d='M80 200c40-80 120-120 200-80s140 40 200-20 140-60 200 20'/%3E%3Ccircle cx='200' cy='160' r='40' fill='none' stroke='%2329b34b'/%3E%3Ccircle cx='420' cy='200' r='55' fill='none' stroke='%2329b34b'/%3E%3Ccircle cx='620' cy='170' r='35' fill='none' stroke='%2329b34b'/%3E%3Cpath fill='none' stroke='%2329b34b' d='M40 220h720M200 80v180M420 90v200M620 100v160'/%3E%3C/svg%3E\")",
          backgroundPosition: "center 28%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "min(1000px, 92%) auto",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1400px] px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="fadeDown" delay={0}>
            <SectionLabel tone="light" className="justify-center">
              {c.eyebrow}
            </SectionLabel>
          </Reveal>
          <Reveal variant="scaleIn" delay={0.14}>
            <h2 className={typography.sectionHeading}>
              <span className="text-slate-900">{c.title} </span>
              <span className={typography.sectionAccent}>{c.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal variant="softRise" delay={0.28}>
            <p className={`mx-auto mt-5 max-w-2xl ${typography.bodyLight}`}>
              {c.body}
            </p>
          </Reveal>
        </div>

        <Reveal variant="luxuryZoom" delay={0.18}>
          <div className="partner-marquee relative mt-8 sm:mt-9">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />

            <div className="overflow-hidden py-5 sm:py-6">
              <div className="animate-marquee-luxury flex w-max items-center">
                <PartnerSlide partners={c.partners} suffix="a" />
                <div className="w-12 shrink-0 sm:w-16 md:w-20" aria-hidden />
                <PartnerSlide partners={c.partners} suffix="b" />
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f4f6f5] via-[#f4f6f5]/90 to-transparent sm:w-24 md:w-36"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f4f6f5] via-[#f4f6f5]/90 to-transparent sm:w-24 md:w-36"
              aria-hidden
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

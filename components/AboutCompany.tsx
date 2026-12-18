import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { aboutContent } from "@/content/about";

export function AboutCompany() {
  const { company } = aboutContent;

  return (
    <section className="relative overflow-hidden bg-[#f7f8f6] text-[#12201a]">
      <div className="grid w-full min-w-0 lg:grid-cols-2 lg:items-stretch">
        {/* Left — full-bleed image (above copy when stacked) */}
        <div className="relative order-1 aspect-[16/10] w-full min-w-0 overflow-hidden bg-[#0b1220] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[480px] lg:self-stretch xl:min-h-[540px]">
          <Image
            src={company.image}
            alt={company.imageAlt}
            fill
            quality={95}
            className="object-cover object-[86%_40%]"
            sizes="(max-width: 1023px) 100vw, 50vw"
            priority={false}
          />
          {/* Soft luxury fade into copy */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-14 bg-gradient-to-r from-transparent via-[#f7f8f6]/45 to-[#f7f8f6] lg:block xl:w-20"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f7f8f6] via-[#f7f8f6]/70 to-transparent lg:hidden"
            aria-hidden
          />
        </div>

        {/* Right — editorial copy (below image when stacked) */}
        <div className="relative order-2 flex min-w-0 flex-col justify-center px-5 py-12 sm:px-8 sm:py-14 md:px-10 lg:px-8 lg:py-16 xl:px-10 xl:py-20">
          <div className="w-full">
            <Reveal variant="fadeRight">
              <SectionLabel tone="light" spaced={false} className="mb-5 sm:mb-6">
                {company.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal variant="fadeRight" delay={0.08}>
              <h2
                className={`text-balance uppercase text-[#102018] ${typography.sectionHeading}`}
              >
                {company.titleLead}{" "}
                <span className={typography.sectionAccent}>
                  {company.titleAccent}
                </span>
              </h2>
            </Reveal>

            <Reveal variant="softRise" delay={0.16}>
              <p className={`mt-6 text-pretty sm:mt-7 ${typography.bodyLight}`}>
                {company.body1}
              </p>
            </Reveal>

            <Reveal variant="softRise" delay={0.24}>
              <p className={`mt-4 text-pretty sm:mt-5 ${typography.bodyLight}`}>
                {company.body2}
              </p>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.32}>
              <div className="mt-8 sm:mt-9">
                <Button
                  href={company.cta.href}
                  className="w-full justify-center sm:w-auto"
                >
                  {company.cta.label}
                </Button>
              </div>
            </Reveal>

            <Reveal variant="fadeUp" delay={0.4}>
              <div className="mt-9 border-t border-[#d7ddd9] pt-6 sm:mt-10 sm:pt-7">
                <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
                  {company.pillars.map((pillar, index) => (
                    <li key={pillar} className="flex items-center gap-3 sm:gap-5">
                      {index > 0 ? (
                        <span
                          className="hidden h-1 w-1 shrink-0 rounded-full bg-signal sm:block"
                          aria-hidden
                        />
                      ) : null}
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#6b7c90] sm:text-xs">
                        {pillar}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

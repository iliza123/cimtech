import { AppImage as Image } from "@/components/AppImage";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { resourcesContent } from "@/content/pages";

export function ResourcesCapabilityBriefs() {
  const { briefs } = resourcesContent;

  return (
    <section
      id="capability-briefs"
      className="scroll-mt-28 overflow-x-hidden bg-[#0b1220] text-white"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="flex w-full min-w-0 flex-col gap-6 border-b border-white/10 pb-8 sm:gap-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-12 xl:gap-16">
          <Reveal variant="fadeLeft" className="w-full min-w-0 max-w-2xl">
            <SectionLabel tone="dark">{briefs.eyebrow}</SectionLabel>
            <h2
              className={`max-w-full text-balance ${typography.sectionHeading}`}
            >
              {briefs.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {briefs.titleAccent}
              </span>
            </h2>
            <p
              className={`mt-3.5 max-w-xl break-words text-pretty sm:mt-4 md:mt-5 ${typography.bodyDark}`}
            >
              {briefs.body}
            </p>
          </Reveal>

          <Reveal
            variant="softRise"
            delay={0.12}
            className="w-full min-w-0 shrink-0 sm:w-auto lg:pb-1"
          >
            <Button
              href={briefs.cta.href}
              className="w-full max-w-full justify-center sm:w-auto"
            >
              {briefs.cta.label}
            </Button>
          </Reveal>
        </div>

        <Stagger
          className="mt-8 grid w-full min-w-0 grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-9 md:mt-12 md:gap-y-10 lg:mt-14 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12"
          stagger={0.08}
          amount={0.12}
          delay={0.06}
        >
          {briefs.items.map((item) => (
            <StaggerItem key={item.number} variant="rise" className="min-w-0">
              <Link
                href={item.href}
                className="group block w-full min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <article className="w-full min-w-0 overflow-hidden border border-white/10 bg-[#151d2c]">
                  <div className="relative aspect-[16/10] w-full max-w-full overflow-hidden sm:aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="max-w-full object-cover object-[62%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                      quality={92}
                    />
                  </div>

                  <div className="flex min-w-0 items-baseline gap-2.5 px-3.5 py-3.5 sm:gap-3 sm:px-4 sm:py-4">
                    <span className="shrink-0 font-mono text-sm font-medium tracking-[0.1em] text-signal sm:text-base">
                      {item.number}
                    </span>
                    <h3 className="min-w-0 break-words text-pretty text-[15px] font-bold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-signal sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { capabilitiesContent } from "@/content/capabilities";

function NumberPoint({ item, index }: { item: string; index: number }) {
  return (
    <StaggerItem variant="rise" className="min-w-0">
      <div className="flex min-w-0 items-start gap-4 border-b border-[#e4e9e5] py-4 sm:gap-5 sm:py-5">
        <span className="shrink-0 pt-0.5 font-mono text-base font-medium tabular-nums tracking-[0.1em] text-signal sm:text-lg">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="min-w-0 flex-1 text-pretty text-base font-medium leading-relaxed text-[#12201a] lg:text-lg lg:leading-[1.75]">
          {item}
        </p>
      </div>
    </StaggerItem>
  );
}

export function CapabilitiesNumbers() {
  const { byTheNumbers, cta } = capabilitiesContent;

  return (
    <section
      id="impact"
      className="relative scroll-mt-28 overflow-x-hidden bg-white text-[#12201a]"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-12">
        <div className="flex min-w-0 flex-col gap-5 border-b border-[#e4e9e5] pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:pb-8">
          <div className="min-w-0 max-w-xl">
            <Reveal variant="fadeDown">
              <SectionLabel tone="light">{byTheNumbers.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal variant="softRise" delay={0.08}>
              <h2
                className={`max-w-full text-balance text-[#102018] ${typography.sectionHeading}`}
              >
                {byTheNumbers.titleLead}{" "}
                <span className={typography.sectionAccent}>
                  {byTheNumbers.titleAccent}
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal
            variant="fadeLeft"
            delay={0.12}
            className="hidden w-full shrink-0 sm:block sm:w-auto"
          >
            <Button
              href={cta.href}
              className="w-full justify-center !shadow-none hover:!shadow-none sm:w-auto"
            >
              {cta.label}
            </Button>
          </Reveal>
        </div>

        <Stagger
          className="mt-1 grid w-full min-w-0 grid-cols-1 md:hidden"
          stagger={0.05}
          amount={0.12}
        >
          {byTheNumbers.items.map((item, i) => (
            <NumberPoint key={item} item={item} index={i} />
          ))}
        </Stagger>

        <div className="mt-1 hidden w-full min-w-0 grid-cols-2 items-start md:grid md:gap-x-10 lg:gap-x-16">
          <Stagger className="min-w-0" stagger={0.05} amount={0.12}>
            {byTheNumbers.items
              .map((item, i) => ({ item, i }))
              .filter(({ i }) => i % 2 === 0)
              .map(({ item, i }) => (
                <NumberPoint key={item} item={item} index={i} />
              ))}
          </Stagger>
          <Stagger
            className="min-w-0"
            stagger={0.05}
            delay={0.05}
            amount={0.12}
          >
            {byTheNumbers.items
              .map((item, i) => ({ item, i }))
              .filter(({ i }) => i % 2 === 1)
              .map(({ item, i }) => (
                <NumberPoint key={item} item={item} index={i} />
              ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

"use client";

import { AppImage as Image } from "@/components/AppImage";
import { useState } from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { resourcesContent } from "@/content/pages";

type CaseItem = (typeof resourcesContent.caseStudies.items)[number];

function CaseAccordionItem({
  item,
  index,
  open,
  onToggle,
  isLast,
}: {
  item: CaseItem;
  index: number;
  open: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  const panelId = `case-study-panel-${index}`;

  return (
    <div className="relative flex gap-4 sm:gap-5">
      {/* Vertical index rail — unique to this section */}
      <div className="flex w-9 shrink-0 flex-col items-center sm:w-10">
        <span className="font-mono text-base font-bold tabular-nums tracking-[0.08em] text-signal sm:text-lg">
          {number}
        </span>
        {!isLast && (
          <span
            className="mt-3 w-px flex-1 bg-gradient-to-b from-signal/50 via-white/15 to-transparent"
            aria-hidden
          />
        )}
      </div>

      <div className={`min-w-0 flex-1 ${isLast ? "pb-1" : "pb-6 sm:pb-8"}`}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full min-w-0 items-start justify-between gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75 sm:text-xs">
              {item.sector}
            </p>
            <h3
              className={`mt-1.5 text-pretty text-[1.1rem] font-bold leading-snug tracking-tight transition-colors sm:text-lg ${
                open ? "text-white" : "text-white/88"
              }`}
            >
              {item.title}
            </h3>
          </div>
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-lg leading-none transition-colors ${
              open
                ? "border-signal bg-signal/10 text-signal"
                : "border-white/20 text-signal"
            }`}
            aria-hidden
          >
            {open ? "−" : "+"}
          </span>
        </button>

        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pt-4">
              <div className="relative aspect-[16/11] min-h-[220px] w-full overflow-hidden bg-[#151d2c] sm:min-h-[260px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={item.imageClassName ?? "object-cover object-center"}
                  sizes="100vw"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1220]/55 to-transparent"
                  aria-hidden
                />
              </div>
              <p className="mt-4 text-pretty text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
                {item.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResourcesCaseStudies() {
  const { caseStudies } = resourcesContent;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="case-studies"
      className="scroll-mt-28 overflow-x-hidden bg-[#0b1220] text-white"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal
            variant="fadeLeft"
            className="w-full min-w-0 max-w-xl shrink-0 lg:max-w-[36rem]"
          >
            <SectionLabel tone="dark">{caseStudies.eyebrow}</SectionLabel>
            <h2
              className={`max-w-full break-words text-balance ${typography.sectionHeading}`}
            >
              {caseStudies.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {caseStudies.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal
            variant="fadeRight"
            delay={0.12}
            className="w-full min-w-0 max-w-md lg:pb-1 lg:text-right"
          >
            <p
              className={`break-words text-pretty ${typography.bodyDark}`}
            >
              {caseStudies.body}
            </p>
          </Reveal>
        </div>

        {/* Mobile / tablet: numbered expand rail — distinct from Insights cards */}
        <div className="mt-9 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10 lg:hidden">
          {caseStudies.items.map((item, index) => (
            <CaseAccordionItem
              key={item.title}
              item={item}
              index={index}
              open={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? -1 : index))
              }
              isLast={index === caseStudies.items.length - 1}
            />
          ))}
        </div>

        {/* Desktop: alternating full-bleed rows */}
        <Stagger
          className="mt-14 hidden w-full min-w-0 divide-y divide-white/10 border-y border-white/10 lg:block"
          stagger={0.1}
          amount={0.2}
          delay={0.05}
        >
          {caseStudies.items.map((item, index) => {
            const imageRight = index % 2 === 1;

            return (
              <StaggerItem key={item.title} variant="rise" className="min-w-0">
                <article
                  className={`flex min-w-0 flex-row items-stretch gap-10 py-0 xl:gap-14 ${
                    imageRight ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative h-[380px] w-1/2 shrink-0 overflow-hidden bg-[#151d2c] xl:h-[440px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={item.imageClassName ?? "object-cover object-center"}
                      sizes="45vw"
                    />
                  </div>

                  <div className="flex min-w-0 w-1/2 flex-1 flex-col justify-center py-12 xl:py-14">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="block h-0.5 w-5 shrink-0 bg-signal"
                        aria-hidden
                      />
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white sm:text-xs">
                        {item.sector}
                      </p>
                    </div>

                    <h3 className="mt-3 text-pretty text-2xl font-bold leading-snug tracking-tight text-white lg:text-[1.75rem]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
                      {item.body}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { aboutContent } from "@/content/about";

function ValueIcon({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-7 w-7 shrink-0 text-signal sm:h-8 sm:w-8",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M19.4 13a7.6 7.6 0 0 0 .05-2l2.05-1.2-2-3.46-2.2.7a7.7 7.7 0 0 0-1.73-1L15.3 3h-4.6l-.27 2.04a7.7 7.7 0 0 0-1.73 1l-2.2-.7-2 3.46L6.55 11a7.6 7.6 0 0 0 0 2l-2.05 1.2 2 3.46 2.2-.7a7.7 7.7 0 0 0 1.73 1L10.7 21h4.6l.27-2.04a7.7 7.7 0 0 0 1.73-1l2.2.7 2-3.46L19.4 13Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <path
            d="M3 8h3M2 12h4M3 16h3"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="12" r="7" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M14.5 8.5V12l2.5 1.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "team":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="15.5" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="12" cy="8.5" r="2.6" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M4.5 18.5c.8-2.4 2.8-3.7 5-3.7M19.5 18.5c-.8-2.4-2.8-3.7-5-3.7M7.2 18.5c.9-2.6 3-4 4.8-4s3.9 1.4 4.8 4"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case "scale":
      return (
        <svg {...common}>
          <path
            d="M4 19V5M4 19h16"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M8 19V12h3v7M13 19V9h3v10M18 19V6h2.5"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M15 5.5 19.5 3l1 4.2"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M19.5 3 14 10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function CrosshairMark() {
  return (
    <svg
      className="pointer-events-none absolute left-2 top-6 h-24 w-24 text-signal opacity-[0.18] sm:left-8 sm:top-10 sm:h-36 sm:w-36 lg:left-10 lg:h-44 lg:w-44"
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden
    >
      <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="80" cy="80" r="28" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
      <path
        d="M80 12v28M80 120v28M12 80h28M120 80h28"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M80 52v56M52 80h56"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.65"
      />
      <circle cx="80" cy="80" r="2.5" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function MobileValuesAccordion({
  items,
}: {
  items: readonly { icon: string; title: string; body: string }[];
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border-t border-white/15">
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `core-value-${i}`;

        return (
          <div key={item.title} className="border-b border-white/15">
            <button
              type="button"
              className="flex w-full items-center gap-3.5 py-5 text-left"
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
              aria-controls={panelId}
            >
              <span className="w-10 shrink-0 font-mono text-lg font-semibold tabular-nums text-signal sm:text-xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <ValueIcon type={item.icon} />
              <span
                className={`min-w-0 flex-1 text-base font-semibold tracking-tight ${
                  open ? "text-white" : "text-white/80"
                }`}
              >
                {item.title}
              </span>
              <span
                className="shrink-0 font-mono text-xl leading-none text-signal"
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
                <p className="pb-5 pl-12 pr-1 text-base leading-[1.75] text-white lg:text-lg">
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AboutCoreValues() {
  const { values } = aboutContent;

  return (
    <section className="relative overflow-hidden bg-[#0a1118] text-white">
      <CrosshairMark />

      <div className="relative mx-auto w-full min-w-0 max-w-[1400px] px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16 xl:px-12">
        <div className="flex min-w-0 flex-col items-center text-center">
          <Reveal variant="fadeDown">
            <SectionLabel tone="dark" className="justify-center">
              {values.eyebrow}
            </SectionLabel>
          </Reveal>
          <Reveal variant="softRise" delay={0.12}>
            <h2
              className={`max-w-[22rem] text-balance sm:max-w-3xl ${typography.sectionHeading}`}
            >
              <span className="block text-white sm:inline">
                {values.titleLead}
              </span>{" "}
              <span
                className={`block sm:inline ${typography.sectionAccent}`}
              >
                {values.titleAccent}
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Mobile: accordion */}
        <div className="mt-8 sm:hidden">
          <MobileValuesAccordion items={values.items} />
        </div>

        {/* Tablet / desktop */}
        <div className="mt-10 hidden min-w-0 sm:mt-12 sm:block lg:mt-14">
          <Stagger
            className="grid grid-cols-1 gap-0 sm:grid-cols-2 xl:grid-cols-4"
            stagger={0.1}
            amount={0.15}
          >
            {values.items.map((item, i) => (
              <StaggerItem
                key={item.title}
                variant="rise"
                className={[
                  "group relative flex min-w-0 flex-col border-b border-white/12 py-8 sm:px-6 sm:py-9 md:px-8 lg:px-9 xl:border-b-0 xl:py-0",
                  i % 2 === 1 ? "sm:border-l sm:border-white/12" : "",
                  i < 2 ? "xl:border-b-0" : "",
                  i > 0 ? "xl:border-l xl:border-white/12" : "",
                  i >= 2 ? "sm:border-t sm:border-white/12 xl:border-t-0" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <p className="font-mono text-base font-semibold tracking-[0.1em] text-signal sm:text-lg">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <span className="block h-px flex-1 bg-white/10" aria-hidden />
                </div>

                <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] transition-colors group-hover:border-signal/40 group-hover:bg-signal/10 sm:mt-6 sm:h-12 sm:w-12">
                  <ValueIcon type={item.icon} />
                </div>

                <h3 className="mt-5 break-words text-xl font-bold leading-snug tracking-tight text-white sm:mt-6 sm:text-[1.35rem] lg:text-[1.4rem]">
                  {item.title}
                </h3>

                <span
                  className="mt-3.5 block h-0.5 w-8 bg-signal transition-[width] duration-500 ease-out group-hover:w-14"
                  aria-hidden
                />

                <p className="mt-3.5 break-words text-pretty text-base leading-[1.75] text-white sm:mt-4 lg:text-lg">
                  {item.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

"use client";

import { AppImage as Image } from "@/components/AppImage";
import { useEffect, useState } from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { capabilitiesContent } from "@/content/capabilities";

const SECTION_ID = "processes";

export function CapabilitiesProcesses() {
  const { processes, disciplines } = capabilitiesContent;
  const [openId, setOpenId] = useState(disciplines[0]?.id ?? "");

  useEffect(() => {
    const scrollToSection = () => {
      const preferReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const el = document.getElementById(SECTION_ID);
      if (!el) return;

      const headerOffset = 104;
      const top =
        el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: preferReduced ? "auto" : "smooth",
      });
    };

    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash || !disciplines.some((d) => d.id === hash)) return;
      setOpenId(hash);
      // Defer so accordion open + layout settle before scrolling to the section.
      window.setTimeout(scrollToSection, 60);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [disciplines]);

  return (
    <section
      id={SECTION_ID}
      className="scroll-mt-28 overflow-x-hidden bg-white text-[#1a2420]"
    >
      <div className="grid min-w-0 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[180px] w-full min-w-0 overflow-hidden bg-[#0b1220] sm:min-h-[260px] md:min-h-[320px] lg:min-h-[480px] xl:min-h-[560px]">
          <Image
            src="/images/capabilities-processes.png"
            alt="CNC machine milling a precision metal component"
            fill
            className="max-w-full object-cover object-[30%_center] sm:object-left lg:object-left"
            sizes="(min-width: 1024px) 52vw, 100vw"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent lg:hidden"
            aria-hidden
          />
          <div
            className="absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-r from-transparent to-white sm:block sm:w-24 md:w-32 lg:w-24 xl:w-36"
            aria-hidden
          />
        </div>

        <div className="flex min-w-0 items-center px-4 pb-8 pt-4 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:py-14 lg:pl-6 lg:pr-10 xl:pr-14">
          <div className="w-full min-w-0">
            <SectionLabel tone="light">{processes.eyebrow}</SectionLabel>
            <h2
              className={`max-w-full text-balance text-[#102018] ${typography.sectionHeading}`}
            >
              {processes.titleLead}
              <span className={`mt-1 block ${typography.sectionAccent}`}>
                {processes.titleAccent}
              </span>
            </h2>

            <div className="mt-6 border-t border-[#e3e8e5] sm:mt-8">
              {disciplines.map((item) => {
                const open = openId === item.id;
                return (
                  <div key={item.id} className="border-b border-[#e3e8e5]">
                    <button
                      type="button"
                      className="flex min-h-[48px] w-full min-w-0 items-start gap-3 py-4 text-left sm:items-center sm:gap-4 sm:py-5"
                      onClick={() => setOpenId(open ? "" : item.id)}
                      aria-expanded={open}
                    >
                      <span className="w-9 shrink-0 pt-0.5 text-lg font-bold text-signal sm:w-10 sm:pt-0 sm:text-xl">
                        {item.number}
                      </span>
                      <span
                        className="mt-1.5 h-5 w-px shrink-0 bg-[#cfd6d2] sm:mt-0"
                        aria-hidden
                      />
                      <span className="min-w-0 flex-1 text-pretty text-lg font-bold leading-snug sm:text-[1.2rem] md:text-[1.3rem]">
                        {item.title}
                      </span>
                      <span
                        className="shrink-0 self-start pt-0.5 text-2xl leading-none text-signal sm:self-center sm:pt-0"
                        aria-hidden
                      >
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-w-0 overflow-hidden">
                        <p className="max-w-full pb-5 pl-4 text-pretty text-base leading-relaxed text-[#0b1220] sm:pl-14 md:pl-[3.5rem] lg:text-lg lg:leading-[1.75]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { aboutContent } from "@/content/about";

export function AboutMilestones() {
  const { timeline } = aboutContent;

  return (
    <section className="overflow-x-hidden bg-white text-[#12201a]">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16 xl:px-12">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
          <Reveal variant="fadeDown">
            <SectionLabel
              tone="light"
              className="justify-center lg:justify-start"
            >
              {timeline.eyebrow}
            </SectionLabel>
          </Reveal>
          <Reveal variant="blurIn" delay={0.08}>
            <h2 className={`text-[#102018] ${typography.sectionHeading}`}>
              {timeline.titleLead}{" "}
              <span className={typography.sectionAccent}>{timeline.titleAccent}</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-3.5 lg:mt-12">
          {timeline.items.map((item, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <Reveal
                key={item.year}
                variant="softRise"
                amount={0.4}
                duration={0.95}
                delay={0.04}
              >
                <article className="grid min-w-0 grid-cols-1 border border-[#d7ddd9] bg-[#f7f8f6] sm:grid-cols-[7.5rem_minmax(0,1fr)] lg:grid-cols-[8.5rem_minmax(0,1fr)_auto]">
                  <div className="flex items-center justify-between gap-3 border-b border-[#d7ddd9] px-5 py-4 sm:flex-col sm:items-start sm:justify-center sm:border-b-0 sm:border-r sm:px-5 sm:py-5 lg:px-6">
                    <p className="font-mono text-base font-semibold tracking-[0.08em] text-signal sm:text-lg">
                      {item.year}
                    </p>
                    <span className="font-mono text-base font-semibold tracking-[0.1em] text-[#8a9590] sm:mt-2 sm:text-lg lg:hidden">
                      {number}
                    </span>
                  </div>

                  <div className="min-w-0 px-5 py-4 sm:px-6 sm:py-5">
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-[#102018] sm:text-xl lg:text-[1.35rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-pretty text-base leading-relaxed text-[#0b1220] sm:mt-2 lg:text-lg lg:leading-[1.75]">
                      {item.body}
                    </p>
                  </div>

                  <div className="hidden items-center justify-center border-l border-[#d7ddd9] px-5 lg:flex">
                    <span className="font-mono text-lg font-semibold tracking-[0.1em] text-[#8a9590]">
                      {number}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

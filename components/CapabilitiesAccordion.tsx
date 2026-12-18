"use client";

import { useState } from "react";
import { SectionEyebrow } from "@/components/HudLabel";
import { capabilitiesHome } from "@/content/home";

type AccordionItem = {
  id: string;
  number: string;
  title: string;
  body: string;
};

export function CapabilitiesAccordion({
  items = capabilitiesHome,
  eyebrow = "What We Do",
  title = "Our Capabilities",
  body = "Soup-to-nuts operation — from concept through prototyping, production, assembly, and end-to-end testing. NPI in as few as 10 working days.",
  defaultOpen = "cnc",
}: {
  items?: AccordionItem[];
  eyebrow?: string;
  title?: string;
  body?: string;
  defaultOpen?: string;
}) {
  const [openId, setOpenId] = useState(defaultOpen);

  return (
    <section className="border-b border-ghost-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:px-6 md:py-20">
        <SectionEyebrow className="mb-3">{eyebrow}</SectionEyebrow>
        <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
          {body}
        </p>

        <div className="mt-10 border-t border-ghost-border sm:mt-12">
          {items.map((item) => {
            const open = openId === item.id;
            return (
              <div key={item.id} className="border-b border-ghost-border">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-3 py-5 text-left sm:items-center sm:gap-4"
                  onClick={() => setOpenId(open ? "" : item.id)}
                  aria-expanded={open}
                >
                  <span className="flex min-w-0 flex-1 items-baseline gap-3 sm:gap-4">
                    <span
                      className={`shrink-0 font-mono text-sm ${open ? "text-signal" : "text-meta"}`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`text-balance text-base font-medium leading-snug sm:text-lg md:text-xl ${open ? "text-ink" : "text-meta"}`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span className="shrink-0 self-start pt-0.5 font-mono text-signal sm:self-center sm:pt-0">
                    {open ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-6 pl-4 text-base leading-relaxed text-white sm:pl-10 md:pl-12 lg:text-lg lg:leading-[1.75]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

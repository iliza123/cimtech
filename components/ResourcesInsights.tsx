"use client";

import { AppImage as Image } from "@/components/AppImage";
import { useState } from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { resourcesContent } from "@/content/pages";

type NoteItem = (typeof resourcesContent.notes.items)[number];

function ExpandHint({ open }: { open: boolean }) {
  return (
    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-signal sm:hidden">
      {open ? "Show less" : "Read more"}
      <span aria-hidden className="font-mono text-sm leading-none">
        {open ? "−" : "+"}
      </span>
    </span>
  );
}

function FeaturedCard({
  item,
  open,
  onToggle,
}: {
  item: NoteItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="group block w-full min-w-0 cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
    >
      <article className="grid w-full min-w-0 overflow-hidden border border-[#d7ddd9] bg-white lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#e8ecea] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="(min-width: 1024px) 55vw, 100vw"
            quality={95}
            priority
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center border-t border-[#d7ddd9] px-5 py-5 sm:px-8 sm:py-9 lg:border-l lg:border-t-0 lg:px-10 lg:py-12 xl:px-12">
          <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-[#6a7871] sm:text-base">
            <span className="text-signal">{item.number}</span>
            <span className="mx-1.5 text-[#b0bbb5]" aria-hidden>
              ·
            </span>
            {item.category}
            <span className="mx-1.5 text-[#b0bbb5]" aria-hidden>
              ·
            </span>
            {item.readTime}
          </p>

          <h3 className="mt-3 text-pretty text-xl font-bold leading-snug tracking-tight text-[#102018] sm:mt-4 sm:text-[1.75rem] lg:text-[2rem] lg:leading-[1.2]">
            {item.title}
          </h3>

          <p
            className={`mt-3 text-pretty text-base leading-relaxed text-[#0b1220] sm:mt-4 sm:max-w-md lg:text-lg lg:leading-[1.75] ${
              open ? "" : "line-clamp-3 sm:line-clamp-none"
            }`}
          >
            {item.body}
          </p>
          <ExpandHint open={open} />
        </div>
      </article>
    </button>
  );
}

function NoteCard({
  item,
  open,
  onToggle,
}: {
  item: NoteItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="group block h-full w-full min-w-0 cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
    >
      <article
        className={`flex h-full min-w-0 overflow-hidden border border-[#d7ddd9] bg-white ${
          open ? "flex-col" : "flex-row sm:flex-col"
        }`}
      >
        <div
          className={`relative shrink-0 overflow-hidden bg-[#e8ecea] ${
            open
              ? "aspect-[16/9] w-full"
              : "aspect-square w-[34%] sm:aspect-[16/10] sm:w-full"
          }`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="(min-width: 640px) 50vw, 100vw"
            quality={92}
          />
        </div>

        <div
          className={`flex min-w-0 flex-1 flex-col justify-center px-3.5 py-3.5 sm:border-l-0 sm:border-t sm:px-6 sm:py-6 ${
            open ? "border-t border-[#d7ddd9]" : "border-l border-[#d7ddd9] sm:border-l-0"
          }`}
        >
          <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-[#6a7871] sm:text-base sm:tracking-[0.14em]">
            <span className="text-signal">{item.number}</span>
            <span className="mx-1 text-[#b0bbb5] sm:mx-1.5" aria-hidden>
              ·
            </span>
            {item.category}
          </p>

          <h3 className="mt-1.5 text-pretty text-[15px] font-bold leading-snug tracking-tight text-[#102018] sm:mt-3 sm:text-xl">
            {item.title}
          </h3>

          <p
            className={`mt-1.5 text-pretty text-base leading-relaxed text-[#0b1220] sm:mt-2.5 sm:flex-1 lg:text-lg lg:leading-[1.75] ${
              open ? "" : "line-clamp-2 sm:line-clamp-none"
            }`}
          >
            {item.body}
          </p>
          <ExpandHint open={open} />
        </div>
      </article>
    </button>
  );
}

export function ResourcesInsights() {
  const { notes } = resourcesContent;
  const [featured, ...rest] = notes.items;
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="insights"
      className="scroll-mt-28 overflow-x-hidden bg-[#f7f8f6] text-[#1a2420]"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="flex min-w-0 flex-col gap-5 border-b border-[#d7ddd9] pb-8 text-left sm:gap-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-12">
          <Reveal
            variant="fadeLeft"
            className="w-full min-w-0 max-w-xl shrink-0 lg:max-w-[36rem]"
          >
            <SectionLabel tone="light">{notes.eyebrow}</SectionLabel>
            <h2
              className={`max-w-full break-words text-balance text-[#102018] ${typography.sectionHeading}`}
            >
              {notes.titleLead}{" "}
              <span className={typography.sectionAccent}>{notes.titleAccent}</span>
            </h2>
          </Reveal>

          <Reveal
            variant="fadeRight"
            delay={0.12}
            className="w-full min-w-0 max-w-md lg:pb-1 lg:text-right"
          >
            <p className={`break-words text-pretty ${typography.bodyLight}`}>
              {notes.body}
            </p>
          </Reveal>
        </div>

        <Stagger
          className="mt-8 grid w-full min-w-0 grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:gap-7"
          stagger={0.1}
          amount={0.18}
          delay={0.04}
        >
          {featured && (
            <StaggerItem variant="rise" className="w-full min-w-0 sm:col-span-2">
              <FeaturedCard
                item={featured}
                open={openId === featured.number}
                onToggle={() => toggle(featured.number)}
              />
            </StaggerItem>
          )}

          {rest.map((item) => (
            <StaggerItem key={item.number} variant="rise" className="w-full min-w-0">
              <NoteCard
                item={item}
                open={openId === item.number}
                onToggle={() => toggle(item.number)}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

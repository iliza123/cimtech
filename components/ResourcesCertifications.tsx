"use client";

import { AppImage as Image } from "@/components/AppImage";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { resourcesContent } from "@/content/pages";

const AUTO_MS = 4500;

function SliderArrow({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous certification" : "Next certification"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_4px_12px_rgba(15,23,42,0.1)] active:scale-[0.97]"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="stroke-current"
      >
        {direction === "prev" ? (
          <path
            d="M14.5 6.5 9 12l5.5 5.5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M9.5 6.5 15 12l-5.5 5.5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}

type CertItem = (typeof resourcesContent.certifications.items)[number];

function CertCard({
  item,
  overlay,
}: {
  item: CertItem;
  overlay?: boolean;
}) {
  const showBadge = item.badge.toLowerCase() !== item.code.toLowerCase();

  if (overlay) {
    return (
      <article className="group min-w-0 w-full overflow-hidden border border-[#e5ebe7] bg-white">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8ecea] p-5 sm:p-6">
          <Image
            src={item.image}
            alt={item.code}
            fill
            className="object-contain object-center p-4 sm:p-5"
            sizes="100vw"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(10,17,24,0.4) 35%, rgba(10,17,24,0.88) 100%)",
            }}
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-12">
            <p className="font-mono text-sm font-medium tracking-[0.1em] text-signal sm:text-base">
              {item.number}
            </p>
            <h3 className="mt-1.5 break-words text-pretty text-[1.45rem] font-extrabold leading-none tracking-tight text-white">
              {item.code}
            </h3>
            <p className="mt-2.5 break-words text-pretty text-[15px] font-semibold text-white">
              {item.title}
            </p>
            <p className="mt-1.5 line-clamp-2 break-words text-pretty text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
              {item.body}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full min-w-0 w-full flex-col overflow-hidden border border-[#e5ebe7] bg-white">
      <div className="relative aspect-[4/3] w-full max-w-full overflow-hidden bg-[#e8ecea]">
        <Image
          src={item.image}
          alt={item.code}
          fill
          className="max-w-full object-contain object-center p-6 sm:p-8"
          sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
          quality={92}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
        <p className="font-mono text-sm font-medium tracking-[0.1em] text-signal sm:text-base">
          {item.number}
        </p>

        <h3 className="mt-2 break-words text-pretty text-[1.45rem] font-extrabold leading-none tracking-tight text-[#102018] sm:text-[1.65rem] md:text-[1.85rem]">
          {item.code}
        </h3>

        {showBadge ? (
          <p className="mt-2 min-w-0 break-words font-mono text-sm font-medium uppercase tracking-[0.14em] text-[#5c6a63] sm:text-xs">
            {item.badge}
          </p>
        ) : null}

        <p className="mt-3 break-words text-pretty text-[15px] font-semibold text-[#1a2420] sm:text-base">
          {item.title}
        </p>

        <p className="mt-2 flex-1 break-words text-pretty text-base leading-relaxed text-[#0b1220] lg:text-lg lg:leading-[1.75]">
          {item.body}
        </p>
      </div>
    </article>
  );
}

export function ResourcesCertifications() {
  const { certifications } = resourcesContent;
  const items = certifications.items;
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined") {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
    }

    const id = window.setInterval(() => {
      if (window.innerWidth >= 768) return;
      setIndex((i) => (i + 1) % total);
    }, AUTO_MS);

    return () => window.clearInterval(id);
  }, [paused, total]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current == null) {
      setPaused(false);
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) >= 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
    window.setTimeout(() => setPaused(false), AUTO_MS);
  };

  const manualNav = (fn: () => void) => {
    setPaused(true);
    fn();
    window.setTimeout(() => setPaused(false), AUTO_MS);
  };

  return (
    <section
      id="certifications"
      className="scroll-mt-28 overflow-x-hidden bg-[#f7f8f6] text-[#1a2420]"
    >
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal
            variant="fadeDown"
            className="w-full min-w-0 max-w-xl shrink-0 lg:max-w-[34rem]"
          >
            <SectionLabel tone="light">{certifications.eyebrow}</SectionLabel>
            <h2
              className={`max-w-full break-words text-balance text-[#102018] ${typography.sectionHeading}`}
            >
              {certifications.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {certifications.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal
            variant="softRise"
            delay={0.12}
            className="w-full min-w-0 max-w-md lg:pb-1 lg:text-right"
          >
            <p className={`break-words text-pretty ${typography.bodyLight}`}>
              {certifications.body}
            </p>
          </Reveal>
        </div>

        {/* Mobile auto slider */}
        <div className="mt-8 md:hidden">
          <div className="mb-4 flex items-center justify-end gap-2.5">
            <SliderArrow direction="prev" onClick={() => manualNav(goPrev)} />
            <SliderArrow direction="next" onClick={() => manualNav(goNext)} />
          </div>

          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Certifications"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((item, i) => (
                <div
                  key={item.number}
                  className="w-full min-w-0 shrink-0"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                  aria-hidden={i !== index}
                >
                  <CertCard item={item} overlay />
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-4 flex justify-center gap-1.5"
            role="tablist"
            aria-label="Certification slides"
          >
            {items.map((item, i) => (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to ${item.code}`}
                onClick={() => manualNav(() => setIndex(i))}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === index ? "w-6 bg-signal" : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet / desktop grid */}
        <Stagger
          className="mt-12 hidden w-full min-w-0 grid-cols-1 gap-6 md:mt-12 md:grid md:grid-cols-2 md:gap-6 lg:mt-14 lg:gap-7 xl:grid-cols-3"
          stagger={0.1}
          amount={0.2}
          delay={0.05}
        >
          {items.map((item) => (
            <StaggerItem key={item.number} variant="rise" className="min-w-0">
              <CertCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

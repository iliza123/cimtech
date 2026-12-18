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
import { whatWeBuildContent } from "@/content/pages";
import { portfolio } from "@/content/site";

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
      aria-label={direction === "prev" ? "Previous project" : "Next project"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-[background-color,box-shadow,opacity,transform] duration-200 hover:shadow-[0_4px_12px_rgba(15,23,42,0.1)] active:scale-[0.97]"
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

type Item = (typeof portfolio)[number];

function PortfolioCard({
  item,
  overlay,
}: {
  item: Item;
  overlay?: boolean;
}) {
  return (
    <article className="group min-w-0 w-full">
      <div className="relative aspect-[3/2] w-full max-w-full overflow-hidden bg-[#e8ecea]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="max-w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          quality={95}
        />

        {overlay ? (
          <>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(10,17,24,0.45) 42%, rgba(10,17,24,0.82) 100%)",
              }}
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-10">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="block h-0.5 w-5 shrink-0 bg-signal" aria-hidden />
                <p className="min-w-0 break-words font-mono text-sm font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-xs">
                  {item.id} {"//"} {item.sector}
                </p>
              </div>
              <h3 className="mt-2 break-words text-pretty text-base font-bold tracking-tight text-white">
                {item.title}
              </h3>
            </div>
          </>
        ) : null}
      </div>

      {!overlay ? (
        <div className="mt-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="block h-0.5 w-5 shrink-0 bg-signal" aria-hidden />
            <p className="min-w-0 break-words font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#1a2420] sm:text-xs">
              {item.id} {"//"} {item.sector}
            </p>
          </div>
          <h3 className="mt-2 break-words text-pretty text-base font-bold tracking-tight text-[#102018] sm:text-lg md:text-xl">
            {item.title}
          </h3>
        </div>
      ) : null}
    </article>
  );
}

export function WhatWeBuildPortfolio() {
  const { galleryTitle, label } = whatWeBuildContent;
  const total = portfolio.length;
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
      // Only auto-advance on mobile/tablet slider viewport
      if (window.innerWidth >= 640) return;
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
    <section className="overflow-x-hidden bg-white text-[#1a2420]">
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-12 xl:py-16">
        <Reveal variant="fadeUp">
          <SectionLabel tone="light">{label}</SectionLabel>
          <h2
            className={`max-w-full break-words text-balance text-[#102018] ${typography.sectionHeading}`}
          >
            {galleryTitle.replace(/\swork\.?$/i, "")}{" "}
            <span className={typography.sectionAccent}>work.</span>
          </h2>
        </Reveal>

        {/* Mobile auto slider */}
        <div className="mt-7 sm:hidden">
          <div className="mb-4 flex items-center justify-end gap-2.5">
            <SliderArrow direction="prev" onClick={() => manualNav(goPrev)} />
            <SliderArrow direction="next" onClick={() => manualNav(goNext)} />
          </div>

          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Our work"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {portfolio.map((item, i) => (
                <div
                  key={item.id}
                  className="w-full min-w-0 shrink-0"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                  aria-hidden={i !== index}
                >
                  <PortfolioCard item={item} overlay />
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-4 flex justify-center gap-1.5"
            role="tablist"
            aria-label="Portfolio slides"
          >
            {portfolio.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to ${item.title}`}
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
          className="mt-10 hidden w-full min-w-0 grid-cols-2 gap-x-6 gap-y-10 sm:mt-10 sm:grid md:mt-12 md:gap-x-7 md:gap-y-12 lg:mt-14 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14"
          stagger={0.08}
        >
          {portfolio.map((item) => (
            <StaggerItem key={item.id} variant="rise" className="min-w-0">
              <PortfolioCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

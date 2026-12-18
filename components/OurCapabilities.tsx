"use client";

import { AppImage as Image } from "@/components/AppImage";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { homeContent } from "@/content/home";

function CapIcon({ type }: { type: string }) {
  const props = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    className: "text-signal",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "gear":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cube":
      return (
        <svg {...props}>
          <path
            d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 12 4 7.5M12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "factory":
      return (
        <svg {...props}>
          <path
            d="M3 20V10l5 3V10l5 3V8l8 4v8H3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7 20v-3M12 20v-3M17 20v-3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "battery":
      return (
        <svg {...props}>
          <rect
            x="3"
            y="7"
            width="16"
            height="10"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M19 10h2v4h-2M9 10.5l2 1.5-2 1.5M13 10.5l2 1.5-2 1.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "server":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="5" rx="1" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="10" width="16" height="5" rx="1" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="16" width="16" height="4" rx="1" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7.5" cy="6.5" r="0.8" fill="currentColor" />
          <circle cx="7.5" cy="12.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "globe":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M4 12h16M12 4c2.2 2.5 3.3 5.2 3.3 8S14.2 17.5 12 20c-2.2-2.5-3.3-5.2-3.3-8S9.8 6.5 12 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    default:
      return null;
  }
}

function SliderArrow({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous capability" : "Next capability"}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-[background-color,box-shadow,opacity,transform] duration-200 hover:bg-white hover:shadow-[0_4px_12px_rgba(15,23,42,0.1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-35"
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

type Card = (typeof homeContent.capabilities.cards)[number];

function CapabilityCard({
  card,
  className = "",
}: {
  card: Card;
  className?: string;
}) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden bg-white transition-colors duration-500 hover:bg-[#fafbf9] ${className}`}
    >
      <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-48 lg:h-auto lg:min-h-[11.5rem] lg:w-1/2 lg:self-stretch">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          quality={92}
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-start px-6 py-7 sm:px-7 sm:py-8 lg:px-6 lg:py-7 xl:px-7 xl:py-8">
        <div className="mb-4 shrink-0">
          <CapIcon type={card.icon} />
        </div>
        <h3 className="min-h-[2.6em] text-base font-semibold uppercase leading-snug tracking-[0.1em] text-slate-900 sm:text-[13px] lg:text-base lg:tracking-[0.08em]">
          {card.title}
        </h3>
        <p className="mt-3 text-base leading-[1.75] text-[#0b1220] lg:text-lg lg:leading-[1.75]">
          {card.body}
        </p>
      </div>
    </article>
  );
}

export function OurCapabilities() {
  const c = homeContent.capabilities;
  const total = c.cards.length;
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      setPerView(window.innerWidth >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, total - perView);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current == null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) goPrev();
    else goNext();
  };

  return (
    <section className="relative overflow-hidden bg-[#f3f5f2] text-slate-900">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.08]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 520' fill='none'%3E%3Cpath stroke='%232bbf52' stroke-width='1.2' d='M90 260c30-70 90-110 160-90 50 14 90-10 130-40 55-42 120-50 180-20 40 20 80 10 120-15 55-35 120-30 170 10 45 36 100 40 150 15 40-20 85-10 120 20 30 26 70 30 110 10'/%3E%3Cpath stroke='%232bbf52' stroke-width='1' d='M70 300c80-20 150 10 220-15s140-5 200 25 130 20 190-10 140-5 200 20 130 15 190-5'/%3E%3Ccircle cx='220' cy='210' r='52' stroke='%232bbf52' stroke-width='1'/%3E%3Ccircle cx='420' cy='250' r='68' stroke='%232bbf52' stroke-width='1'/%3E%3Ccircle cx='640' cy='220' r='58' stroke='%232bbf52' stroke-width='1'/%3E%3Ccircle cx='860' cy='255' r='48' stroke='%232bbf52' stroke-width='1'/%3E%3Ccircle cx='1040' cy='230' r='40' stroke='%232bbf52' stroke-width='1'/%3E%3Cpath stroke='%232bbf52' stroke-width='0.8' d='M40 280h1120M220 120v200M420 130v210M640 115v220M860 140v200M1040 125v190'/%3E%3Cpath stroke='%232bbf52' stroke-width='0.9' opacity='0.7' d='M180 180c25-35 70-45 105-25M380 210c30-40 85-40 120-5M600 185c28-38 80-42 115-8M820 215c22-32 65-38 95-10M1000 195c18-28 55-32 80-8'/%3E%3C/svg%3E\")",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundSize: "min(1180px, 96%) auto",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="fadeDown" delay={0}>
            <SectionLabel tone="light" className="justify-center">
              {c.eyebrow}
            </SectionLabel>
          </Reveal>
          <Reveal variant="clipUp" delay={0.12}>
            <h2 className={typography.sectionHeading}>
              <span className="text-slate-900">{c.titleOur} </span>
              <span className={typography.sectionAccent}>{c.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal variant="softRise" delay={0.24}>
            <p className={`mx-auto mt-5 max-w-2xl sm:mt-6 ${typography.bodyLight}`}>
              {c.body}
            </p>
          </Reveal>
        </div>

        {/* Mobile / tablet slider */}
        <div className="lg:hidden">
          <Reveal variant="fadeUp" delay={0.2}>
            <div className="mt-10 flex items-center justify-end gap-2.5 sm:mt-12">
              <SliderArrow direction="prev" onClick={goPrev} disabled={index <= 0} />
              <SliderArrow direction="next" onClick={goNext} disabled={index >= maxIndex} />
            </div>
          </Reveal>

          <div
            className="mt-5 overflow-hidden sm:mt-6"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Our capabilities"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(-${(100 / perView) * index}%)`,
              }}
            >
              {c.cards.map((card, i) => (
                <div
                  key={card.id}
                  className="min-w-0 shrink-0 px-0 sm:px-px"
                  style={{ width: `${100 / perView}%` }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                  aria-hidden={i < index || i >= index + perView}
                >
                  <div className="h-full border border-slate-200/70 bg-white sm:min-h-[280px]">
                    <CapabilityCard card={card} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-5 flex justify-center gap-1.5 sm:mt-6"
            role="tablist"
            aria-label="Capability slides"
          >
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === index ? "w-6 bg-signal" : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <Stagger
          className="mt-14 hidden gap-px overflow-hidden rounded-sm bg-slate-200/70 lg:mt-16 lg:grid lg:grid-cols-3"
          stagger={0.1}
        >
          {c.cards.map((card) => (
            <StaggerItem key={card.id} variant="scale" className="h-full">
              <CapabilityCard
                card={card}
                className="min-h-[248px] flex-row"
              />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal variant="scaleIn" delay={0.1}>
          <div className="mt-12 flex justify-center sm:mt-14 lg:mt-16">
            <Button href={c.cta.href}>{c.cta.label}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

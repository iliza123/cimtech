"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { servicesContent } from "@/content/services";
import { scrollToHashTarget } from "@/lib/hashTarget";

function ServiceIcon({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-7 w-7 text-[#1a2420] sm:h-8 sm:w-8",
    "aria-hidden": true as const,
  };
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "cube":
      return (
        <svg {...common}>
          <path {...stroke} d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
          <path {...stroke} d="M12 13v8M3 8l9 5 9-5" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <circle {...stroke} cx="11" cy="12" r="3" />
          <path
            {...stroke}
            d="M11 5.5V4M11 20v-1.5M5.5 12H4M18 12h-1.5M6.4 7.1 5.3 6M16.7 17.4l-1.1-1.1M6.4 16.9 5.3 18M16.7 6.6l-1.1 1.1"
          />
          <path {...stroke} d="M15.5 8.5 20 4.5l.8 3.2M20 4.5l-3.2.9" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path {...stroke} d="M12 3 3 8l9 5 9-5-9-5Z" />
          <path {...stroke} d="M3 12l9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "dfm":
      return (
        <svg {...common}>
          <path {...stroke} d="M4 20 14.5 4.5l5 3L9 23H4v-3Z" />
          <path {...stroke} d="M13 7l4.5 2.7M4 16.5h5.5" />
          <path {...stroke} d="M17 3h4v4" />
        </svg>
      );
    case "inventory":
      return (
        <svg {...common}>
          <path {...stroke} d="M4 9.5 12 5l8 4.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5Z" />
          <path {...stroke} d="M12 5v15" />
          <path {...stroke} d="M9 13.5a3 3 0 1 0 3.8 2.8" />
          <path {...stroke} d="M12.5 11.2 14.2 13l-1.7 1.7" />
        </svg>
      );
    case "network":
      return (
        <svg {...common}>
          <circle {...stroke} cx="12" cy="5" r="2.2" />
          <circle {...stroke} cx="5" cy="19" r="2.2" />
          <circle {...stroke} cx="19" cy="19" r="2.2" />
          <path {...stroke} d="M12 7.2 6.6 17.1M12 7.2l5.4 9.9M7.2 19h9.6" />
        </svg>
      );
    case "hardhat":
      return (
        <svg {...common}>
          <path {...stroke} d="M2 18h20" />
          <path {...stroke} d="M4 18v-1.5A8 8 0 0 1 12 8a8 8 0 0 1 8 8.5V18" />
          <path {...stroke} d="M12 8V5.5M4 14.5h16" />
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
      aria-label={direction === "prev" ? "Previous offering" : "Next offering"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-signal hover:text-signal disabled:pointer-events-none disabled:opacity-35"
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

type Service = (typeof servicesContent.services)[number];

function ServiceCard({ item }: { item: Service }) {
  return (
    <article
      id={item.id}
      className="flex h-full min-w-0 flex-col border border-[#d7ddd9] bg-white px-5 py-6 transition-colors duration-300 hover:bg-[#f7f8f6] sm:px-6 sm:py-7"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[1.65rem] font-extrabold tabular-nums leading-none tracking-tight text-signal sm:text-[1.85rem]">
          {item.number}
        </p>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d7ddd9] bg-[#f7f8f6] sm:h-12 sm:w-12">
          <ServiceIcon type={item.icon} />
        </div>
      </div>

      <span className="mt-4 block h-0.5 w-8 bg-signal sm:mt-5" aria-hidden />

      <h3 className="mt-5 break-words text-[15px] font-bold leading-snug tracking-[-0.01em] text-[#102018] sm:text-base lg:text-[17px]">
        {item.title}
      </h3>
      <p className="mt-2.5 break-words text-pretty text-base leading-[1.75] text-[#0b1220] sm:mt-3 lg:text-lg lg:leading-[1.75]">
        {item.body}
      </p>
    </article>
  );
}

const SECTION_ID = "offerings";

export function ServiceOfferings() {
  const { offerings, services } = servicesContent;
  const total = services.length;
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

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const matchIndex = services.findIndex((s) => s.id === hash);
      if (matchIndex < 0) return;
      setIndex(Math.min(matchIndex, Math.max(0, total - perView)));
      window.setTimeout(() => scrollToHashTarget(hash), 60);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [services, total, perView]);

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
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const topRow = services.slice(0, 4);
  const bottomRow = services.slice(4);

  return (
    <section
      id={SECTION_ID}
      className="relative scroll-mt-28 overflow-x-hidden border-y border-[#e4e9e5] bg-[#f7f8f6] text-[#1a2420]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 0% 0%, rgba(43, 191, 82, 0.05) 0%, transparent 55%), radial-gradient(ellipse 40% 40% at 100% 100%, rgba(43, 191, 82, 0.04) 0%, transparent 50%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto w-full min-w-0 max-w-[1400px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <Reveal variant="fadeDown">
            <SectionLabel tone="light">{offerings.eyebrow}</SectionLabel>
          </Reveal>
          <Reveal variant="blurIn" delay={0.08}>
            <h2
              className={`text-balance text-[#102018] ${typography.sectionHeading}`}
            >
              {offerings.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {offerings.titleAccent}
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Mobile / tablet — horizontal slider */}
        <div className="lg:hidden">
          <Reveal variant="fadeUp" delay={0.12}>
            <div className="mt-8 flex items-center justify-between gap-3 sm:mt-10">
              <p className="font-mono text-sm tabular-nums tracking-wide text-slate-400 sm:text-base">
                {String(index + 1).padStart(2, "0")}
                <span className="mx-1 opacity-50" aria-hidden>
                  /
                </span>
                {String(total).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-2.5">
                <SliderArrow
                  direction="prev"
                  onClick={goPrev}
                  disabled={index <= 0}
                />
                <SliderArrow
                  direction="next"
                  onClick={goNext}
                  disabled={index >= maxIndex}
                />
              </div>
            </div>
          </Reveal>

          <div
            className="mt-5 overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Service offerings"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(-${(100 / perView) * index}%)`,
              }}
            >
              {services.map((item, i) => (
                <div
                  key={item.id}
                  className="min-w-0 shrink-0 px-1.5 first:pl-0 last:pr-0 sm:px-2"
                  style={{ width: `${100 / perView}%` }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}`}
                  aria-hidden={i < index || i >= index + perView}
                >
                  <ServiceCard item={item} />
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-5 flex justify-center gap-1.5"
            role="tablist"
            aria-label="Offering slides"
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
                  i === index
                    ? "w-6 bg-signal"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop — reference grid: 4 then 3 centered */}
        <div className="mt-12 hidden lg:block lg:mt-14">
          <Stagger
            className="grid grid-cols-4 gap-5"
            stagger={0.07}
            amount={0.15}
          >
            {topRow.map((item) => (
              <StaggerItem key={item.id} variant="rise" className="min-w-0">
                <ServiceCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>

          <Stagger
            className="mx-auto mt-5 grid max-w-[75%] grid-cols-3 gap-5"
            stagger={0.07}
            amount={0.15}
            delay={0.15}
          >
            {bottomRow.map((item) => (
              <StaggerItem key={item.id} variant="rise" className="min-w-0">
                <ServiceCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

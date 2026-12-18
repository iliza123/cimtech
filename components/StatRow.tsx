"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/site";

function formatValue(value: number, format?: "comma") {
  if (format === "comma") {
    return value.toLocaleString("en-US");
  }
  return String(value);
}

function StatItem({
  label,
  value,
  suffix,
  format,
  active,
}: {
  label: string;
  value: number;
  suffix: string;
  format?: "comma";
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div className="border-t border-ghost-border pt-6 first:border-t-0 first:pt-0 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5 sm:odd:border-l-0 sm:odd:pl-0 lg:border-l lg:pl-5 lg:odd:border-l lg:odd:pl-5 lg:first:border-l-0 lg:first:pl-0">
      <p className="font-mono text-2xl font-medium tracking-tight text-ink tabular-nums sm:text-3xl md:text-4xl">
        {formatValue(display, format)}
        <span className="text-signal">{suffix}</span>
      </p>
      <p className="mt-2 break-words font-mono text-sm uppercase tracking-[0.14em] text-meta sm:text-[11px] sm:tracking-[0.18em]">
        {label}
      </p>
    </div>
  );
}

export function StatRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="border-b border-ghost-border bg-bg-elevated/40"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 py-10 sm:grid-cols-2 sm:gap-8 sm:py-12 md:px-6 lg:grid-cols-4 lg:gap-6">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} active={active} />
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Animates numeric display strings like "20+", "70,000+", "$5M+", "98%+".
 * Non-numeric labels (e.g. "Global") render as-is.
 */
export function CountUpValue({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : "");

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }

    const parsed = parseStatValue(value);
    if (!parsed) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.target * eased;
      setDisplay(formatStatValue(current, parsed));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display || (reduce ? value : "\u00A0")}
    </span>
  );
}

type ParsedStat = {
  target: number;
  prefix: string;
  suffix: string;
  useComma: boolean;
  decimals: number;
};

function parseStatValue(value: string): ParsedStat | null {
  const match = value.match(/^(\$?)([\d,]+(?:\.\d+)?)([A-Za-z%]?)(\+?)$/);
  if (!match) return null;

  const [, prefix, numRaw, unit, plus] = match;
  const useComma = numRaw.includes(",");
  const cleaned = numRaw.replace(/,/g, "");
  const decimals = cleaned.includes(".") ? cleaned.split(".")[1].length : 0;
  const target = Number(cleaned);
  if (!Number.isFinite(target)) return null;

  return {
    target,
    prefix,
    suffix: `${unit}${plus}`,
    useComma,
    decimals,
  };
}

function formatStatValue(current: number, parsed: ParsedStat): string {
  let num: string;
  if (parsed.decimals > 0) {
    num = current.toFixed(parsed.decimals);
  } else {
    const rounded = Math.round(current);
    num = parsed.useComma ? rounded.toLocaleString("en-US") : String(rounded);
  }
  return `${parsed.prefix}${num}${parsed.suffix}`;
}

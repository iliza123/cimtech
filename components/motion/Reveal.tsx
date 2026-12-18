"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  luxuryEase,
  revealVariants,
  type RevealVariant,
} from "./variants";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Named luxury motion style */
  variant?: RevealVariant;
  delay?: number;
  /** Override duration (seconds) */
  duration?: number;
  once?: boolean;
  amount?: number;
  /** Animate on mount (Hero / above-the-fold) */
  immediate?: boolean;
  /**
   * Legacy overrides — prefer `variant`. When set, they blend onto the
   * chosen variant's hidden/visible frames for one-off tweaks.
   */
  y?: number;
  x?: number;
};

export function Reveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  duration,
  once = true,
  amount = 0.22,
  immediate = false,
  y,
  x,
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const preset = revealVariants[variant];
  const hidden = {
    ...preset.hidden,
    ...(y !== undefined ? { y } : null),
    ...(x !== undefined ? { x } : null),
  };
  const visible = { ...preset.visible };
  const transition = {
    ease: luxuryEase,
    ...preset.transition,
    ...(duration !== undefined ? { duration } : null),
    delay,
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={hidden}
        animate={visible}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={visible}
      viewport={{ once, amount }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerItemVariants, type StaggerVariant } from "./variants";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
  immediate?: boolean;
};

export function Stagger({
  children,
  className,
  stagger = 0.12,
  delay = 0,
  once = true,
  amount = 0.18,
  immediate = false,
}: StaggerProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial="hidden"
        animate="show"
        variants={variants}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  /** Distinct child motion — defaults to rise */
  variant?: StaggerVariant;
};

export function StaggerItem({
  children,
  className,
  variant = "rise",
}: StaggerItemProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItemVariants[variant]}>
      {children}
    </motion.div>
  );
}

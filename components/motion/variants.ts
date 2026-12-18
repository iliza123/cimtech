import type { TargetAndTransition, Transition } from "framer-motion";

/** Soft cinematic ease — premium, never snappy */
export const luxuryEase = [0.16, 1, 0.3, 1] as const;

export type RevealVariant =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scaleIn"
  | "blurIn"
  | "clipUp"
  | "softRise"
  | "luxuryZoom";

type VariantFrames = {
  hidden: TargetAndTransition;
  visible: TargetAndTransition;
  transition?: Transition;
};

export const revealVariants: Record<RevealVariant, VariantFrames> = {
  /** Classic elegant rise */
  fadeUp: {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0 },
    transition: { duration: 0.85 },
  },
  /** Soft settle from above (headers / eyebrows) */
  fadeDown: {
    hidden: { opacity: 0, y: -22 },
    visible: { opacity: 1, y: 0 },
    transition: { duration: 0.75 },
  },
  /** Editorial slide from left */
  fadeLeft: {
    hidden: { opacity: 0, x: -48 },
    visible: { opacity: 1, x: 0 },
    transition: { duration: 0.9 },
  },
  /** Editorial slide from right */
  fadeRight: {
    hidden: { opacity: 0, x: 48 },
    visible: { opacity: 1, x: 0 },
    transition: { duration: 0.9 },
  },
  /** Quiet luxury scale */
  scaleIn: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
    transition: { duration: 0.9 },
  },
  /** Soft focus → sharp (premium feel) */
  blurIn: {
    hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
    visible: { opacity: 1, filter: "blur(0px)", y: 0 },
    transition: { duration: 1 },
  },
  /** Curtain / mask rise */
  clipUp: {
    hidden: { opacity: 0, clipPath: "inset(18% 0 0 0)", y: 28 },
    visible: { opacity: 1, clipPath: "inset(0% 0 0 0)", y: 0 },
    transition: { duration: 1.05 },
  },
  /** Very subtle lift — body copy */
  softRise: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
  },
  /** Hero-style gentle zoom out */
  luxuryZoom: {
    hidden: { opacity: 0, scale: 1.04, y: 12 },
    visible: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 1.1 },
  },
};

export type StaggerVariant =
  | "rise"
  | "scale"
  | "fadeLeft"
  | "fadeRight"
  | "blur"
  | "clip";

export const staggerItemVariants: Record<
  StaggerVariant,
  { hidden: TargetAndTransition; show: TargetAndTransition }
> = {
  rise: {
    hidden: { opacity: 0, y: 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: luxuryEase },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 16 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.75, ease: luxuryEase },
    },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -36 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75, ease: luxuryEase },
    },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 36 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75, ease: luxuryEase },
    },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(10px)", y: 10 },
    show: {
      opacity: 1,
      filter: "blur(0px)", y: 0,
      transition: { duration: 0.85, ease: luxuryEase },
    },
  },
  clip: {
    hidden: { opacity: 0, clipPath: "inset(12% 0 0 0)", y: 20 },
    show: {
      opacity: 1,
      clipPath: "inset(0% 0 0 0)",
      y: 0,
      transition: { duration: 0.85, ease: luxuryEase },
    },
  },
};

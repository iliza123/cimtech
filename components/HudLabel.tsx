type LabelTone = "dark" | "light";

type SectionLabelProps = {
  children: React.ReactNode;
  /** dark = white on dark surfaces; light = signal green on light surfaces */
  tone?: LabelTone;
  className?: string;
  /** Extra top/bottom margin. Default matches MarketingPageHero. */
  spaced?: boolean;
};

const toneClass: Record<LabelTone, string> = {
  dark: "text-white",
  light: "text-signal",
};

function DiamondMark() {
  return (
    <span
      className="relative flex h-2 w-2 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute h-2 w-2 rotate-45 border border-signal/60" />
      <span className="h-1 w-1 rotate-45 bg-signal" />
    </span>
  );
}

/**
 * Canonical section/page eyebrow — same size, weight, tracking, and diamond
 * mark everywhere. Use tone="dark" on dark backgrounds, tone="light" on light.
 * Size is fixed (14px) so labels match across every page and breakpoint.
 */
export function SectionLabel({
  children,
  tone = "dark",
  className = "",
  spaced = true,
}: SectionLabelProps) {
  return (
    <p
      className={[
        "flex items-center gap-3.5 text-sm font-medium uppercase tracking-[0.32em]",
        spaced ? "mb-5 sm:mb-6" : "",
        toneClass[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <DiamondMark />
      <span className="min-w-0 break-words">{children}</span>
    </p>
  );
}

type HudLabelProps = {
  children: React.ReactNode;
  className?: string;
};

/** Compact mono meta label (coords, HUD chips) — not for section eyebrows. */
export function HudLabel({ children, className = "" }: HudLabelProps) {
  return (
    <p
      className={`break-words font-mono text-sm uppercase tracking-[0.12em] text-meta sm:text-xs sm:tracking-[0.16em] ${className}`}
    >
      {children}
    </p>
  );
}

/** @deprecated Prefer SectionLabel. Kept as alias for existing imports. */
export function SectionEyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SectionLabel tone="dark" className={className} spaced={false}>
      {children}
    </SectionLabel>
  );
}

/** Shared heading + body recipes for page/section copy. */
export const typography = {
  /** Page heroes (MarketingPageHero, PageHero, home hero). */
  heroHeading:
    "max-w-full break-words text-[2rem] font-semibold uppercase leading-[1.08] tracking-[-0.02em] sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.05]",
  /** @deprecated Alias — use heroHeading. Kept so older imports keep working. */
  heroHeadingHome:
    "max-w-full break-words text-[2rem] font-semibold uppercase leading-[1.08] tracking-[-0.02em] sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.05]",
  heroAccent:
    "mt-1 block font-serif text-[1.15em] font-normal normal-case italic leading-[1.15] tracking-normal text-signal sm:mt-1.5",
  /** In-page section titles (h2). */
  sectionHeading:
    "max-w-full break-words text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.05]",
  sectionAccent:
    "font-serif font-normal italic tracking-normal text-signal",
  /** Supporting copy on dark surfaces. */
  bodyDark:
    "text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]",
  /** @deprecated Alias — use bodyDark. */
  bodyDarkHome:
    "text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]",
  /** Supporting copy on light surfaces. */
  bodyLight:
    "text-base leading-relaxed text-[#0b1220] lg:text-lg lg:leading-[1.75]",
} as const;

import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { aboutContent } from "@/content/about";

type GrowthIconType = (typeof aboutContent.growth.items)[number]["icon"];

function GrowthIcon({ type }: { type: GrowthIconType }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    className:
      "h-6 w-6 shrink-0 text-signal transition-transform duration-500 ease-out group-hover:scale-110 sm:h-7 sm:w-7",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "facility":
      return (
        <svg {...common}>
          <path
            d="M3 20V9l6-3v3l5-2.5V20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 20V8l-7 3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M3 20h18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 20v-4h2v4M12 20v-5h2v5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "growth":
      return (
        <svg {...common}>
          <path
            d="M4 19V5M4 19h16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M8 19v-5h3v5M13 19V9h3v10"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M17 8.5 20.5 5l1 3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 5 15 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "devices":
      return (
        <svg {...common}>
          <path
            d="M8 8h10l1.5 3.5V18a1 1 0 0 1-1 1H8.5a1.5 1.5 0 0 1-1.5-1.5V8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 8 6.5 5H4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10 12h6M10 15h4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "verticals":
      return (
        <svg {...common}>
          <rect
            x="4"
            y="4"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="13"
            y="4"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="4"
            y="13"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="13"
            y="13"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
  }
}

export function AboutGrowth() {
  const { growth } = aboutContent;

  return (
    <section className="relative overflow-hidden border-y border-[#e4e9e5] bg-white text-[#12201a]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 100% 0%, rgba(43, 191, 82, 0.07) 0%, transparent 55%), radial-gradient(ellipse 40% 45% at 0% 100%, rgba(43, 191, 82, 0.04) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto w-full min-w-0 max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
        <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="min-w-0 max-w-2xl">
            <Reveal variant="fadeDown">
              <SectionLabel tone="light">{growth.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal variant="softRise" delay={0.08}>
              <h2 className={`max-w-full text-[#102018] ${typography.sectionHeading}`}>
                {growth.titleLead}{" "}
                <span className={typography.sectionAccent}>{growth.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal variant="blurIn" delay={0.16}>
              <p className={`mt-2.5 max-w-xl text-pretty sm:mt-3 ${typography.bodyLight}`}>
                {growth.body}
              </p>
            </Reveal>
          </div>

          <Reveal variant="fadeLeft" delay={0.18} className="shrink-0">
            <Button
              href={growth.cta.href}
              className="w-full justify-center sm:w-auto"
            >
              {growth.cta.label}
            </Button>
          </Reveal>
        </div>

        <Stagger
          className="mt-6 grid w-full min-w-0 grid-cols-2 border-t border-[#d7ddd9] sm:mt-7 lg:mt-8 lg:grid-cols-4"
          stagger={0.08}
          amount={0.2}
        >
          {growth.items.map((item, index) => {
            const isLeftCol = index % 2 === 0;
            const isTopRow = index < 2;

            return (
              <StaggerItem
                key={item.label}
                variant="rise"
                className={[
                  "group flex h-full min-w-0 flex-col px-4 py-4 sm:px-5 sm:py-5 lg:px-5 xl:px-6",
                  isLeftCol
                    ? "border-r border-[#d7ddd9] lg:border-r-0"
                    : "",
                  isTopRow ? "border-b border-[#d7ddd9] lg:border-b-0" : "",
                  index > 0 ? "lg:border-l lg:border-[#d7ddd9]" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <GrowthIcon type={item.icon} />
                <span
                  className="mt-2.5 block h-0.5 w-8 bg-signal transition-[width] duration-500 ease-out group-hover:w-12 sm:mt-3"
                  aria-hidden
                />
                <p className="mt-2.5 flex flex-wrap items-baseline gap-x-1.5 break-words text-[1.65rem] font-extrabold leading-none tracking-tight tabular-nums text-[#102018] sm:mt-3 sm:text-[1.9rem] md:text-[2.1rem] lg:text-[1.85rem] xl:text-[2.15rem]">
                  <span>{item.value}</span>
                  {"unit" in item && item.unit ? (
                    <span className="text-sm font-semibold tracking-normal text-[#5c6a63] sm:text-sm md:text-base">
                      {item.unit}
                    </span>
                  ) : null}
                </p>
                <p className="mt-2 break-words text-pretty text-sm font-medium leading-snug text-[#1a2420] sm:mt-2.5 sm:text-[14px] md:text-[15px] lg:text-base">
                  {item.label}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

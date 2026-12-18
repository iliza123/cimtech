import { AppImage as Image } from "@/components/AppImage";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem, CountUpValue } from "@/components/motion";
import { homeContent } from "@/content/home";

function ImpactIcon({ type }: { type: string }) {
  const base = {
    width: 36,
    height: 36,
    viewBox: "0 0 40 40",
    fill: "none",
    className: "mx-auto text-signal",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "calendar":
      return (
        <svg {...base}>
          <rect x="8" y="10" width="24" height="22" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8 16h24M14 7v6M26 7v6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="22" r="1.4" fill="currentColor" />
          <circle cx="20" cy="22" r="1.4" fill="currentColor" />
          <circle cx="25" cy="22" r="1.4" fill="currentColor" />
          <circle cx="15" cy="27" r="1.4" fill="currentColor" />
          <circle cx="20" cy="27" r="1.4" fill="currentColor" />
        </svg>
      );
    case "cube":
      return (
        <svg {...base}>
          <path
            d="M20 8 8 14.5v11L20 32l12-6.5v-11L20 8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M20 20 8 14.5M20 20l12-5.5M20 20v12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "value":
      return (
        <svg {...base}>
          <ellipse cx="20" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10 12v5c0 2.2 4.5 4 10 4s10-1.8 10-4v-5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 17v5c0 2.2 4.5 4 10 4s10-1.8 10-4v-5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 22v5c0 2.2 4.5 4 10 4s10-1.8 10-4v-5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="currentColor"
            fontSize="9"
            fontWeight="700"
          >
            $
          </text>
        </svg>
      );
    case "shield":
      return (
        <svg {...base}>
          <path
            d="M20 7 10 11v8c0 6 4.2 10 10 11.5C35.8 29 30 25 30 19v-8L20 7Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m15.5 20 3 3 6-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg {...base}>
          <circle cx="20" cy="20" r="11" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9 20h22M20 9c3 3.2 4.5 6.5 4.5 11S23 27.8 20 31c-3-3.2-4.5-6.5-4.5-11S17 12.2 20 9Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M11 14.5c5 1.5 13 1.5 18 0M11 25.5c5-1.5 13-1.5 18 0"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function ProvenImpact() {
  const c = homeContent.provenImpact;

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src={c.image}
        alt={c.imageAlt}
        fill
        className="object-cover object-[62%_center] sm:object-[58%_center]"
        sizes="100vw"
        quality={95}
        priority={false}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,12,10,0.82) 0%, rgba(6,14,16,0.58) 28%, rgba(6,12,18,0.52) 52%, rgba(5,12,10,0.92) 100%), radial-gradient(ellipse 65% 50% at 50% 32%, rgba(43,191,82,0.12) 0%, transparent 72%)",
        }}
      />
      <div className="hero-grain absolute inset-0" aria-hidden />

      <div className="relative mx-auto flex max-w-[1400px] flex-col px-4 pb-0 pt-16 sm:px-6 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="fadeDown" delay={0}>
            <SectionLabel tone="dark" className="justify-center">
              {c.eyebrow}
            </SectionLabel>
          </Reveal>
          <Reveal variant="blurIn" delay={0.12}>
            <h2 className={typography.sectionHeading}>
              <span className="block text-white">{c.title}</span>
              <span
                className={`mt-1.5 block sm:mt-2 ${typography.sectionAccent}`}
              >
                {c.titleAccent}
              </span>
            </h2>
          </Reveal>
          <Reveal variant="softRise" delay={0.26}>
            <p
              className={`mx-auto mt-6 max-w-2xl sm:mt-7 ${typography.bodyDark}`}
            >
              {c.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-14">
          <div className="border-t border-white/10 bg-[#070d16]/50 backdrop-blur-md">
            <Stagger
              className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5"
              stagger={0.1}
              amount={0.2}
            >
              {c.stats.map((stat, index) => {
                const isLast = index === c.stats.length - 1;

                return (
                  <StaggerItem
                    key={stat.label}
                    variant="clip"
                    className={
                      isLast
                        ? "sm:col-span-2 sm:border-t sm:border-l-0 sm:border-white/10 lg:col-span-1 lg:border-t-0 lg:border-l lg:border-white/10"
                        : undefined
                    }
                  >
                    <div
                      className={[
                        "flex flex-col items-center px-5 py-8 text-center sm:px-6 sm:py-10 lg:px-5 xl:px-7",
                        isLast ? "sm:mx-auto sm:max-w-md lg:max-w-none" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <ImpactIcon type={stat.icon} />
                      <p className="mt-5 font-serif text-[2rem] font-normal tracking-tight text-signal sm:text-4xl lg:text-[2.35rem]">
                        <CountUpValue value={stat.value} />
                      </p>
                      <p className="mt-3 max-w-[220px] text-sm font-semibold uppercase leading-snug tracking-[0.12em] text-white sm:text-sm lg:text-[15px]">
                        {stat.label}
                      </p>
                      <p className="mt-2 max-w-[220px] text-sm leading-snug text-white/85 sm:text-[13px] lg:text-sm">
                        {stat.detail}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <Reveal variant="fadeUp" delay={0.2} duration={0.9}>
            <div className="flex flex-col items-center bg-[#070d16]/50 px-4 pb-12 pt-9 backdrop-blur-md sm:pb-14 sm:pt-10">
              <div className="flex w-full max-w-4xl items-center gap-5">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" aria-hidden />
                <p className="shrink-0 text-center font-serif text-sm italic tracking-wide text-white sm:text-[13px] lg:text-base">
                  {c.footer}
                </p>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" aria-hidden />
              </div>
              <span className="mt-4 h-px w-10 bg-signal" aria-hidden />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

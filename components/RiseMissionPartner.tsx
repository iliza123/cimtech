import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { homeContent } from "@/content/home";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const RISE_LOGO_SRC = "/images/logos/rise-mission-power.png";

function RiseIcon({ type }: { type: string }) {
  const props = {
    width: 60,
    height: 60,
    viewBox: "0 0 32 32",
    fill: "none",
    className: "text-signal",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "perform":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16 11.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M16 8v2.2M16 21.8V24M8 16h2.2M21.8 16H24"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M13.2 18.2c2.2-.4 3.8-1.8 4.6-3.8-1.8.6-3.4 1.8-4.6 3.8Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "scale":
      return (
        <svg {...props}>
          <rect x="6" y="18" width="9" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="11.5" y="12" width="9" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="17" y="6" width="9" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "clean":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M10 22c7-.8 10.5-5.2 12-13-5.5.8-9.5 4.2-12 13Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 19c2.5-4 5.5-6.5 9.5-8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "commit":
      return (
        <svg {...props}>
          <path
            d="M7 14.5c0-2.2 1.6-4 3.6-4h2.2c1.1 0 2.1.5 2.7 1.4L17 14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25 14.5c0-2.2-1.6-4-3.6-4h-2.2c-1.1 0-2.1.5-2.7 1.4L15 14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 18.5h12M11.5 21.5h9"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <path
            d="M9.5 14.5h13v3.2c0 1.8-1.5 3.3-3.3 3.3h-6.4c-1.8 0-3.3-1.5-3.3-3.3v-3.2Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

function RiseLogo({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center rounded-md bg-black px-4 py-3 transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      aria-label="Rise Mission Power — visit website"
    >
      <Image
        src={RISE_LOGO_SRC}
        alt="Rise Mission Power"
        width={280}
        height={80}
        className="h-11 w-auto object-contain sm:h-12"
      />
    </a>
  );
}

export function RiseMissionPartner() {
  const c = homeContent.riseMission;

  return (
    <section className="overflow-hidden bg-[#f7f8f6] text-slate-900">
      {/* Top header */}
      <div className="mx-auto max-w-[1400px] px-4 pb-5 pt-10 sm:px-6 sm:pb-6 sm:pt-12 lg:px-8">
        <Reveal variant="fadeLeft">
          <SectionLabel tone="light">{c.eyebrow}</SectionLabel>
        </Reveal>
      </div>

      {/* Split: media frame + copy — image fills its column, no letterbox gaps */}
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2 lg:items-stretch">
        <Reveal
          variant="fadeUp"
          className="relative isolate w-full min-w-0"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a2420] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[480px] xl:min-h-[520px]">
            <Image
              src={c.image}
              alt={c.imageAlt}
              fill
              quality={95}
              priority={false}
              className="object-cover object-[center_42%]"
              sizes="(max-width: 1023px) 100vw, 700px"
            />
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-col justify-center px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16 xl:px-14">
          <Reveal variant="fadeRight" delay={0.12}>
            <h2 className={`max-w-full uppercase ${typography.sectionHeading}`}>
              <span className="text-slate-900">{c.title} </span>
              <span className={`${typography.sectionAccent} normal-case`}>
                {c.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal variant="softRise" delay={0.22}>
            <p className={`mt-6 max-w-full sm:mt-7 ${typography.bodyLight}`}>
              {c.body1}
            </p>
          </Reveal>
          <Reveal variant="softRise" delay={0.32}>
            <p className={`mt-4 max-w-full ${typography.bodyLight}`}>
              {c.body2}
            </p>
          </Reveal>

          <Reveal variant="scaleIn" delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center gap-5 sm:mt-10 sm:gap-6">
              <div className="shrink-0">
                <RiseLogo href={c.cta.href} />
              </div>
              <Button href={c.cta.href} external className="shrink-0">
                {c.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Feature pillars */}
      <div className="border-t border-slate-200/80 bg-white pb-2 sm:pb-4">
        <Stagger
          stagger={0.08}
          className="mx-auto grid max-w-[1400px] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8"
        >
          {c.pillars.map((pillar, index) => {
            const isLeftCol = index % 2 === 0;
            const isTopRow = index < 2;

            return (
              <StaggerItem
                key={pillar.title}
                variant="blur"
                className={[
                  "relative flex flex-col items-center px-4 py-8 text-center sm:px-7 sm:py-14 lg:px-8",
                  isLeftCol ? "border-r border-slate-200 lg:border-r-0" : "",
                  isTopRow ? "border-b border-slate-200 lg:border-b-0" : "",
                  index > 0 ? "lg:border-l lg:border-slate-200" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <RiseIcon type={pillar.icon} />
                <h3 className="mt-4 max-w-[240px] text-base font-semibold uppercase leading-snug tracking-[0.1em] text-slate-900 sm:mt-5 sm:text-[13px] lg:text-base lg:tracking-[0.08em]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 max-w-[240px] text-base leading-relaxed text-[#0b1220] sm:mt-3 lg:text-lg lg:leading-[1.75]">
                  {pillar.body}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

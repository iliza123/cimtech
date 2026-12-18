import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { homeContent } from "@/content/home";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

function PillarIcon({ type }: { type: string }) {
  const props = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    className: "mx-auto text-signal",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "bulb":
      return (
        <svg {...props}>
          <path
            d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.8c.7.5 1.1 1.2 1.2 2V17h4.6v-1.2c.1-.8.5-1.5 1.2-2A6 6 0 0 0 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "people":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4 18c.6-2.5 2.5-4 5-4s4.4 1.5 5 4M13.5 14.2c1.4-.4 3-.1 4 1.2.7.9 1.1 2 1.3 2.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg {...props}>
          <path
            d="M5 19c8-1 12-6 14-14-7 1-12 5-14 14Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M5 19c3-5 7-8 12-10" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "chart":
      return (
        <svg {...props}>
          <path
            d="M4 19h16M7 16V11M12 16V8M17 16v-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="m14 7 3-3 3 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function Leadership() {
  const c = homeContent.leadership;

  return (
    <section className="relative overflow-hidden bg-[#0b1220] text-white">
      {/* Left industrial atmosphere */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] opacity-[0.32] lg:block"
        style={{
          backgroundImage: "url(/images/rise-partnership-building.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(0.7) brightness(0.4)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-[#0b1220]/35 via-[#0b1220]/6 to-[#0b1220] lg:block"
        aria-hidden
      />

      {/* Right map atmosphere */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] opacity-[0.18] lg:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 700' fill='none'%3E%3Ccircle cx='620' cy='320' r='210' stroke='%2329b34b' stroke-width='1' stroke-dasharray='3 7'/%3E%3Ccircle cx='620' cy='320' r='155' stroke='%2329b34b' stroke-width='0.8' opacity='0.7'/%3E%3Cpath stroke='%2329b34b' stroke-width='0.9' d='M410 320h420M620 110v420M480 210c90 45 180 45 280 0M480 430c90-45 180-45 280 0M500 260c70 20 160 20 240 0M500 380c70-20 160-20 240 0'/%3E%3Ccircle cx='520' cy='250' r='3' fill='%2329b34b'/%3E%3Ccircle cx='700' cy='280' r='2.5' fill='%2329b34b'/%3E%3Ccircle cx='640' cy='390' r='2.5' fill='%2329b34b'/%3E%3Ccircle cx='760' cy='340' r='2' fill='%2329b34b'/%3E%3C/svg%3E\")",
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10 xl:gap-12">
          {/* Left: portrait with quote + identity overlays */}
          <Reveal variant="fadeLeft" duration={1.0} className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[3/4] w-full overflow-hidden sm:aspect-[4/5] lg:aspect-auto lg:h-[540px]">
              <Image
                src={c.portrait}
                alt={c.portraitAlt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 720px"
                quality={95}
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070d16]/55 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070d16] via-[#070d16]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                <p className="font-serif text-3xl italic tracking-wide text-white sm:text-4xl">
                  Paul Ghotra
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-white sm:text-xs lg:text-sm">
                  {c.name}
                </p>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-white sm:text-[11px] lg:text-xs">
                  {c.role}
                </p>
                <p className="mt-0.5 text-sm uppercase tracking-[0.14em] text-white/90 sm:text-[11px] lg:text-xs">
                  {c.company}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: copy + pillars + CTAs */}
          <div className="relative mx-auto flex w-full max-w-2xl flex-col justify-center text-center lg:mx-0 lg:max-w-none lg:pl-2 lg:text-left">
            <Reveal variant="fadeDown" delay={0.1}>
              <SectionLabel
                tone="dark"
                className="justify-center lg:justify-start"
              >
                {c.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal variant="fadeRight" delay={0.2}>
              <h2
                className={`mx-auto max-w-xl lg:mx-0 ${typography.sectionHeading}`}
              >
                <span className="block text-white">{c.title}</span>
                <span className={`mt-1.5 block ${typography.sectionAccent}`}>
                  {c.titleAccent}
                </span>
              </h2>
            </Reveal>

            <Reveal variant="blurIn" delay={0.32}>
              <p
                className={`mx-auto mt-5 max-w-xl sm:mt-6 lg:mx-0 ${typography.bodyDark}`}
              >
                {c.body}
              </p>
            </Reveal>

            <Stagger
              stagger={0.08}
              delay={0.35}
              className="mx-auto mt-7 grid w-full max-w-lg grid-cols-2 sm:mt-9 sm:grid-cols-4 lg:mx-0"
            >
              {c.pillars.map((pillar, index) => {
                const isLeftCol = index % 2 === 0;
                const isTopRow = index < 2;

                return (
                  <StaggerItem
                    key={pillar.label}
                    variant="fadeRight"
                    className={[
                      "flex flex-col items-center px-2 py-4 text-center sm:flex-1 sm:px-3 sm:py-0",
                      isLeftCol ? "border-r border-white/15 sm:border-r-0" : "",
                      isTopRow ? "border-b border-white/15 sm:border-b-0" : "",
                      index > 0 ? "sm:border-l sm:border-white/15" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <PillarIcon type={pillar.icon} />
                    <p className="mt-2.5 text-sm font-semibold uppercase leading-snug tracking-[0.12em] text-white sm:text-[11px] lg:text-xs">
                      {pillar.label}
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal variant="softRise" delay={0.45}>
              <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4 lg:items-start lg:justify-start">
                <Button href={c.primaryCta.href}>{c.primaryCta.label}</Button>
                <Button
                  variant="ghost"
                  href={c.secondaryCta.href}
                  external
                >
                  {c.secondaryCta.label}
                </Button>
              </div>
            </Reveal>

            <Reveal variant="softRise" delay={0.55}>
              <div className="mt-6 w-full border border-white/10 bg-[#121a2a] sm:mt-8">
                <div className="grid items-center gap-5 p-5 sm:grid-cols-[0.95fr_1.05fr] sm:gap-4 sm:p-5 md:gap-6 md:p-6">
                  <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
                    <SectionLabel
                      tone="dark"
                      spaced={false}
                      className="justify-center lg:justify-start"
                    >
                      {c.publications.eyebrow}
                    </SectionLabel>
                    <h3 className="mt-3 font-serif text-[1.65rem] font-normal leading-tight tracking-[-0.01em] text-white sm:text-3xl md:text-[2rem]">
                      {c.publications.title}
                    </h3>
                    <p className="mt-2.5 text-sm font-medium uppercase tracking-[0.22em] text-white sm:text-[11px]">
                      {c.publications.tagline}
                    </p>
                    <a
                      href={c.publications.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:mt-7 sm:text-xs"
                    >
                      {c.publications.cta.label}
                      <span aria-hidden className="text-[0.85em] opacity-80">
                        →
                      </span>
                    </a>
                  </div>

                  <div className="relative mx-auto aspect-[4/3] w-full max-w-[340px] sm:mx-0 sm:max-w-none sm:min-h-[160px] md:min-h-[180px]">
                    <Image
                      src={c.publications.image}
                      alt={c.publications.imageAlt}
                      fill
                      className="object-contain object-center sm:object-right"
                      sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                      quality={95}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

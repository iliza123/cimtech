"use client";

import { AppImage as Image } from "@/components/AppImage";
// import { AmbientVideo } from "@/components/AmbientVideo";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { homeContent } from "@/content/home";
// import { HERO_VIDEO_HOME } from "@/lib/video";

function StatIcon({ type }: { type: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    className: "shrink-0 text-signal/90",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "gear":
      return (
        <svg {...common}>
          <path
            d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M19.4 13a7.6 7.6 0 0 0 .05-2l2.05-1.2-2-3.46-2.2.7a7.7 7.7 0 0 0-1.73-1L15.3 3h-4.6l-.27 2.04a7.7 7.7 0 0 0-1.73 1l-2.2-.7-2 3.46L6.55 11a7.6 7.6 0 0 0 0 2l-2.05 1.2 2 3.46 2.2-.7a7.7 7.7 0 0 0 1.73 1L10.7 21h4.6l.27-2.04a7.7 7.7 0 0 0 1.73-1l2.2.7 2-3.46L19.4 13Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "units":
      return (
        <svg {...common}>
          <path
            d="M3 8.5 12 4l9 4.5v7L12 20l-9-4.5v-7Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12 12v8M3 8.5l9 3.5 9-3.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path
            d="M12 3 5 6.5v5.2c0 4.2 2.9 7.2 7 8.3 4.1-1.1 7-4.1 7-8.3V6.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path
            d="M5 19c8-1 12-6 14-14-7 1-12 5-14 14Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M5 19c3-5 7-8 12-10" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return null;
  }
}

const imageAlt =
  "CIMtech Green Energy clean energy facility with hydrogen storage and renewable power";

function HeroCopy() {
  const { hero } = homeContent;

  return (
    <div className="flex min-w-0 w-full max-w-[30rem] flex-col items-center lg:max-w-[34rem] lg:items-start">
      <Reveal variant="fadeDown" immediate delay={0.08}>
        <SectionLabel
          tone="dark"
          className="mb-3 justify-center sm:mb-4 lg:justify-start"
        >
          {hero.eyebrow}
        </SectionLabel>
      </Reveal>

      <Reveal variant="luxuryZoom" immediate delay={0.18}>
        <h1 className={typography.heroHeadingHome}>
          <span className="block text-balance">{hero.headlineLead}</span>
          <span className={typography.heroAccent}>
            {hero.headlineAccent.replace(/\.$/, "")}
            <span className="not-italic">.</span>
          </span>
          <span className="mt-1.5 block text-balance text-white sm:mt-2">
            {hero.headlineLine2}
          </span>
        </h1>
      </Reveal>

      <Reveal variant="blurIn" immediate delay={0.32}>
        <p
          className={`mx-auto mt-4 max-w-[28rem] sm:mt-5 lg:mx-0 ${typography.bodyDarkHome}`}
        >
          {hero.body}
        </p>
      </Reveal>

      <Reveal variant="softRise" immediate delay={0.48} className="w-full self-stretch">
        {/* Centered on mobile/tablet; left-aligned on desktop */}
        <div className="mt-6 flex w-full flex-col items-center justify-center gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap lg:justify-start">
          <Button href={hero.primaryCta.href} className="w-full max-w-xs sm:w-auto">
            {hero.primaryCta.label}
          </Button>
          <Button
            href={hero.secondaryCta.href}
            variant="ghost"
            className="w-full max-w-xs sm:w-auto"
          >
            {hero.secondaryCta.label}
          </Button>
        </div>
      </Reveal>
    </div>
  );
}

function HeroStats() {
  const { heroStats } = homeContent;

  return (
    <div className="relative z-10 border-t border-white/10 bg-[#070d16]/55 backdrop-blur-xl">
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Stagger
          className="grid w-full min-w-0 grid-cols-2 lg:grid-cols-5"
          stagger={0.1}
          delay={0.55}
          amount={0.1}
          immediate
        >
          {heroStats.map((stat, index) => {
            const isLast = index === heroStats.length - 1;
            const isLeftCol = index % 2 === 0;
            const isTopRow = index < 2;

            return (
              <StaggerItem
                key={stat.title}
                variant="rise"
                className={[
                  "flex min-w-0 items-center gap-2.5 px-2.5 pb-3.5 pt-2.5 sm:gap-3.5 sm:px-4 sm:pb-5 sm:pt-3 lg:gap-3.5 lg:px-4 xl:px-5",
                  isLast
                    ? "col-span-2 justify-center border-t border-white/10 lg:col-span-1 lg:justify-start lg:border-t-0 lg:border-l lg:border-white/10"
                    : [
                        "border-white/10",
                        isLeftCol ? "border-r lg:border-r-0" : "",
                        isTopRow ? "border-b lg:border-b-0" : "",
                        index > 0 ? "lg:border-l" : "",
                      ]
                        .filter(Boolean)
                        .join(" "),
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <StatIcon type={stat.icon} />
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold uppercase leading-snug tracking-[0.06em] text-white sm:text-[13px] sm:tracking-[0.08em] lg:text-sm">
                    {stat.title}
                  </p>
                  <p className="mt-1 break-words text-sm font-normal leading-snug tracking-wide text-white/90 sm:mt-1.5 sm:text-xs lg:text-[13px]">
                    {stat.subtitle}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </div>
  );
}

function HeroVideo() {
  const { hero } = homeContent;
  // Video temporarily disabled — poster image only
  // const videoSrc = HERO_VIDEO_HOME || hero.video?.trim() || "/videos/cnc-machining.mp4";

  return (
    <>
      <Image
        src={hero.image}
        alt={imageAlt}
        fill
        priority
        quality={95}
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Short, slowed clip — re-enable when ready
      <AmbientVideo
        src={videoSrc}
        poster={hero.image}
        className="z-[1] motion-reduce:hidden"
        playbackRate={0.42}
        opacity={0.55}
      />
      */}
    </>
  );
}

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="relative -mt-[65px] flex flex-col overflow-hidden bg-[#070d16] pt-[65px] text-white sm:-mt-[73px] sm:pt-[73px] lg:min-h-[85svh] xl:min-h-[90svh]">
      {/* Mobile / tablet: image band above content */}
      <div className="relative h-[min(56vw,300px)] min-h-[200px] w-full shrink-0 bg-[#070d16] lg:hidden">
        <Image
          src={hero.image}
          alt={imageAlt}
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-bg-fade-top" aria-hidden />
        <div className="hero-bg-fade-bottom" aria-hidden />
      </div>

      {/* Desktop: full-bleed background with soft top/bottom edges */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden>
        <HeroVideo />
        <div className="hero-bg-fade-top" />
        <div className="hero-bg-fade-bottom" />
        <div className="hero-panel-remainder absolute inset-0 z-[2]" />
      </div>

      {/* Content: centered below image on mobile/tablet; left panel on lg+ */}
      <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-[1400px] flex-1 flex-col bg-[#070d16] px-4 pb-8 pt-8 lg:bg-transparent lg:px-8 lg:pb-0 lg:pt-0">
        <div className="flex flex-1 flex-col items-center justify-center text-center lg:items-start lg:py-10 lg:text-left xl:py-12">
          <HeroCopy />
        </div>
      </div>

      <HeroStats />
    </section>
  );
}

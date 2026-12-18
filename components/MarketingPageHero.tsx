import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";

export type MarketingPageHeroProps = {
  image: string;
  imageAlt: string;
  /** Optional portrait artwork for the mobile image band. */
  mobileImage?: string;
  mobileImageAlt?: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  headlineLine2?: string;
  body: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Extra classes for the hero image (object-position / fit). */
  imageClassName?: string;
  /** Slow scale-in animation. Default false — keep photos sharp. */
  kenBurns?: boolean;
};

function HeroImageEdgeFades() {
  return (
    <>
      <div className="hero-bg-fade-top" aria-hidden />
      <div className="hero-bg-fade-bottom" aria-hidden />
    </>
  );
}

/**
 * Shared inner-page hero: copy left, image right, soft overlay between.
 *
 * Below lg (1024px): stacked image on top, centered content + CTAs below.
 * Bg image always gets soft top/bottom edge fades into navy.
 */
export function MarketingPageHero({
  image,
  imageAlt,
  mobileImage,
  mobileImageAlt,
  eyebrow,
  headlineLead,
  headlineAccent,
  headlineLine2,
  body,
  primaryCta,
  secondaryCta,
  imageClassName,
  kenBurns = false,
}: MarketingPageHeroProps) {
  const accentCore = headlineAccent.replace(/\.$/, "");
  const accentHasPeriod = headlineAccent.endsWith(".");

  return (
    <section className="relative -mt-[65px] flex flex-col overflow-hidden bg-[#070d16] pt-[65px] text-white sm:-mt-[73px] sm:pt-[73px] lg:min-h-[85svh] xl:min-h-[90svh]">
      {/* Mobile / tablet: image band above content */}
      <div className="relative h-[min(56vw,300px)] min-h-[200px] w-full shrink-0 bg-[#070d16] lg:hidden">
        <Image
          src={mobileImage ?? image}
          alt={mobileImageAlt ?? imageAlt}
          fill
          priority
          quality={95}
          className={[
            "max-w-full object-cover object-center",
            imageClassName,
          ]
            .filter(Boolean)
            .join(" ")}
          sizes="100vw"
        />
        <HeroImageEdgeFades />
      </div>

      {/* Desktop: image right + soft top/bottom edges into navy */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          quality={95}
          className={[
            kenBurns ? "hero-kenburns" : null,
            "object-cover object-right object-center",
            imageClassName,
          ]
            .filter(Boolean)
            .join(" ")}
          sizes="100vw"
        />
        <HeroImageEdgeFades />
        <div className="hero-panel-remainder absolute inset-0 z-[2]" aria-hidden />
      </div>

      {/* Content: centered below image on mobile/tablet; left panel on lg+ */}
      <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-[1400px] flex-1 flex-col bg-[#070d16] px-4 pb-10 pt-8 lg:bg-transparent lg:px-8 lg:pb-0 lg:pt-0">
        <div className="flex flex-1 flex-col items-center justify-center text-center lg:items-start lg:py-14 lg:text-left xl:py-16">
          <div className="flex min-w-0 w-full max-w-[38rem] flex-col items-center lg:max-w-[42rem] lg:items-start">
            <Reveal variant="fadeDown" immediate delay={0.08}>
              <SectionLabel
                tone="dark"
                className="justify-center lg:justify-start"
              >
                {eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal variant="luxuryZoom" immediate delay={0.18}>
              <h1 className={typography.heroHeading}>
                <span className="block text-balance">{headlineLead}</span>
                <span className={typography.heroAccent}>
                  {accentCore}
                  {accentHasPeriod ? <span className="not-italic">.</span> : null}
                </span>
                {headlineLine2 ? (
                  <span className="mt-2 block text-balance text-white sm:mt-2.5">
                    {headlineLine2}
                  </span>
                ) : null}
              </h1>
            </Reveal>

            <Reveal variant="blurIn" immediate delay={0.32}>
              <p
                className={`mx-auto mt-6 max-w-full break-words text-pretty sm:mt-7 lg:mx-0 lg:max-w-[34rem] ${typography.bodyDark}`}
              >
                {body}
              </p>
            </Reveal>

            {primaryCta || secondaryCta ? (
              <Reveal
                variant="softRise"
                immediate
                delay={0.48}
                className="w-full self-stretch"
              >
                {/* Centered on mobile/tablet; left-aligned on desktop */}
                <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap lg:justify-start">
                  {primaryCta ? (
                    <Button href={primaryCta.href} className="w-full max-w-xs sm:w-auto">
                      {primaryCta.label}
                    </Button>
                  ) : null}
                  {secondaryCta ? (
                    <Button
                      href={secondaryCta.href}
                      variant="ghost"
                      className="w-full max-w-xs sm:w-auto"
                    >
                      {secondaryCta.label}
                    </Button>
                  ) : null}
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

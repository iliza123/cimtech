import { AppImage as Image } from "@/components/AppImage";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { aboutContent } from "@/content/about";

function IsoMark({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={
        compact
          ? "h-11 w-auto max-w-[4.5rem] shrink-0 text-white"
          : "h-14 w-auto max-w-full text-white sm:h-[4.25rem] md:h-[4.75rem]"
      }
      fill="none"
      aria-hidden
    >
      <path
        d="M24 10h72l16 16v44l-16 16H24L8 70V26L24 10Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="44"
        textAnchor="middle"
        fill="currentColor"
        fontSize="26"
        fontWeight="700"
        fontFamily="var(--font-dm-sans), system-ui, sans-serif"
      >
        ISO
      </text>
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill="currentColor"
        fontSize="12"
        fontWeight="600"
        letterSpacing="0.06em"
        fontFamily="var(--font-dm-sans), system-ui, sans-serif"
      >
        9001:2015
      </text>
    </svg>
  );
}

function As9100Mark({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <svg
        viewBox="0 0 96 96"
        className="h-11 w-auto max-w-[3.25rem] shrink-0 text-white"
        fill="none"
        aria-hidden
      >
        <circle cx="48" cy="48" r="32" stroke="currentColor" strokeWidth="2.5" />
        <ellipse
          cx="48"
          cy="48"
          rx="13"
          ry="32"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M16 48h64M48 16v64" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M30 54c10-2.5 22-12 34-24l8 1.5-5 10c-10 5-22 10-34 12.5l-3 1Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 168 96"
      className="h-14 w-auto max-w-full text-white sm:h-[4.25rem] md:h-[4.75rem]"
      fill="none"
      aria-hidden
    >
      <circle cx="46" cy="48" r="32" stroke="currentColor" strokeWidth="2.5" />
      <ellipse
        cx="46"
        cy="48"
        rx="13"
        ry="32"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M14 48h64M46 16v64" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M28 54c10-2.5 22-12 34-24l8 1.5-5 10c-10 5-22 10-34 12.5l-3 1Z"
        fill="currentColor"
      />
      <text
        x="92"
        y="42"
        fill="currentColor"
        fontSize="16"
        fontWeight="700"
        fontFamily="var(--font-dm-sans), system-ui, sans-serif"
      >
        AS9100D
      </text>
      <text
        x="92"
        y="62"
        fill="currentColor"
        fontSize="11"
        fontWeight="600"
        letterSpacing="0.14em"
        fontFamily="var(--font-dm-sans), system-ui, sans-serif"
      >
        CERTIFIED
      </text>
    </svg>
  );
}

export function AboutCertifications() {
  const { certifications } = aboutContent;
  const [iso, as9100] = certifications.items;

  return (
    <section className="relative overflow-hidden bg-[#0a1118] text-white">
      <div className="mx-auto grid w-full min-w-0 max-w-[1400px] md:grid-cols-2 md:items-center lg:items-stretch">
        {/* Copy — below photo on mobile, left of photo from tablet up */}
        <div className="order-2 flex min-w-0 flex-col justify-center px-5 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 md:order-1 md:px-6 md:py-12 lg:px-10 lg:py-16 xl:px-12 xl:py-20">
          <Reveal variant="fadeLeft">
            <SectionLabel tone="dark">{certifications.eyebrow}</SectionLabel>
          </Reveal>

          <Reveal variant="clipUp" delay={0.12}>
            <h2 className={`max-w-xl text-balance ${typography.sectionHeading}`}>
              {certifications.titleLead}{" "}
              <span className={typography.sectionAccent}>
                {certifications.titleAccent}
              </span>
            </h2>
          </Reveal>

          {/* Mobile: compact 2-up certs */}
          <Stagger
            className="mt-8 grid w-full min-w-0 max-w-xl grid-cols-2 gap-0 border-t border-white/15 lg:hidden"
            stagger={0.1}
            delay={0.08}
            amount={0.2}
          >
            <StaggerItem
              variant="rise"
              className="min-w-0 border-r border-white/15 pr-3.5 pt-5 pb-1"
            >
              <IsoMark compact />
              <span className="mt-3 block h-0.5 w-7 bg-signal" aria-hidden />
              <h3 className="mt-2.5 text-base font-bold leading-snug tracking-tight sm:text-[13px]">
                {iso.title}
              </h3>
              <p className={`mt-1.5 ${typography.bodyDark}`}>
                {iso.body}
              </p>
            </StaggerItem>

            <StaggerItem variant="rise" className="min-w-0 pl-3.5 pt-5 pb-1">
              <As9100Mark compact />
              <span className="mt-3 block h-0.5 w-7 bg-signal" aria-hidden />
              <h3 className="mt-2.5 text-base font-bold leading-snug tracking-tight sm:text-[13px]">
                {as9100.title}
              </h3>
              <p className={`mt-1.5 ${typography.bodyDark}`}>
                {as9100.body}
              </p>
            </StaggerItem>
          </Stagger>

          {/* Desktop: side-by-side certs */}
          <Stagger
            className="mt-9 hidden w-full min-w-0 max-w-2xl gap-0 lg:mt-8 lg:grid lg:grid-cols-2 xl:mt-10"
            stagger={0.14}
            delay={0.08}
            amount={0.2}
          >
            <StaggerItem variant="fadeLeft" className="min-w-0 pr-6 xl:pr-8">
              <IsoMark />
              <span className="mt-5 block h-0.5 w-9 bg-signal" aria-hidden />
              <h3 className="mt-4 text-lg font-bold tracking-tight xl:text-xl">
                {iso.title}
              </h3>
              <p className={`mt-3 ${typography.bodyDark}`}>
                {iso.body}
              </p>
            </StaggerItem>

            <StaggerItem
              variant="fadeLeft"
              className="min-w-0 border-l border-white/25 pl-6 xl:pl-8"
            >
              <As9100Mark />
              <span className="mt-5 block h-0.5 w-9 bg-signal" aria-hidden />
              <h3 className="mt-4 text-lg font-bold tracking-tight xl:text-xl">
                {as9100.title}
              </h3>
              <p className={`mt-3 ${typography.bodyDark}`}>
                {as9100.body}
              </p>
            </StaggerItem>
          </Stagger>
        </div>

        {/* Mobile — original stacked photo above copy */}
        <div className="order-1 relative isolate w-full min-w-0 md:hidden">
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4]">
            <Image
              src="/images/about-certifications.png"
              alt="CIMtech Green Energy quality technician inspecting a precision part under a digital microscope"
              fill
              quality={92}
              className="object-cover object-[88%_18%]"
              sizes="100vw"
              priority={false}
            />
            <div
              className="certifications-image-edge-shadow pointer-events-none absolute inset-0"
              aria-hidden
            />
          </div>
        </div>

        {/* Tablet — full uncropped photo to the right of copy */}
        <Reveal
          variant="fadeRight"
          className="order-1 hidden min-w-0 w-full px-6 py-12 md:block md:order-2 lg:hidden"
        >
          <Image
            src="/images/about-certifications.png"
            alt="CIMtech Green Energy quality technician inspecting a precision part under a digital microscope"
            width={1086}
            height={1448}
            quality={95}
            className="mx-auto h-auto w-full object-contain"
            sizes="50vw"
            priority={false}
          />
        </Reveal>

        {/* Desktop — original full-bleed right column */}
        <Reveal
          variant="fadeRight"
          className="relative isolate hidden min-w-0 w-full lg:order-2 lg:block"
        >
          <div className="relative min-h-[520px] w-full overflow-hidden xl:min-h-[580px] lg:absolute lg:inset-0">
            <Image
              src="/images/about-certifications.png"
              alt="CIMtech Green Energy quality technician inspecting a precision part under a digital microscope"
              fill
              quality={92}
              className="object-cover object-[88%_18%]"
              sizes="50vw"
              priority={false}
            />
            <div
              className="certifications-image-edge-shadow pointer-events-none absolute inset-0"
              aria-hidden
            />
          </div>
          <div className="lg:min-h-[520px] xl:min-h-[580px]" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}

import { AppImage as Image } from "@/components/AppImage";
import { Button } from "@/components/Button";
import { SectionLabel, typography } from "@/components/HudLabel";
import { homeContent } from "@/content/home";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

function ContactIcon({ type }: { type: string }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-4 w-4 shrink-0 text-white sm:h-[18px] sm:w-[18px]",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "phone":
      return (
        <svg {...props}>
          <path
            d="M7 3h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L21 14v3a2 2 0 0 1-2 2A14 14 0 0 1 5 7a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "email":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "location":
      return (
        <svg {...props}>
          <path
            d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}

export function ContactCloseCTA() {
  const c = homeContent.contactCta;

  return (
    <section className="relative isolate overflow-hidden bg-white text-slate-900">
      {/* Mobile / tablet: natural-ratio photo, then copy below */}
      <div className="lg:hidden">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "2103 / 748" }}>
          <Image
            src={c.image}
            alt={c.imageAlt}
            fill
            quality={100}
            className="object-cover object-center"
            sizes="100vw"
            priority={false}
          />
        </div>

        <div className="px-4 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-12">
          <div className="mx-auto w-full max-w-xl">
            <SectionLabel tone="light">{c.eyebrow}</SectionLabel>
            <h2 className={typography.sectionHeading}>
              <span className="text-slate-900">{c.titleBefore} </span>
              <span className={typography.sectionAccent}>{c.titleAccent}</span>
              <span className="mt-1 block text-slate-900">{c.titleAfter}</span>
            </h2>
            <p className={`mt-4 text-pretty ${typography.bodyLight}`}>
              {c.body}
            </p>
            <div className="mt-6">
              <Button href={c.cta.href} className="w-full sm:w-auto">
                {c.cta.label}
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-lg bg-[#0b1220] sm:mt-10">
              {c.contacts.map((item, index) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={[
                      "flex items-center gap-3 px-4 py-3.5 text-white",
                      index > 0 ? "border-t border-white/15" : "",
                    ].join(" ")}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-signal/50">
                      <ContactIcon type={item.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold uppercase tracking-[0.14em] sm:text-[11px]">
                        {item.label}
                      </span>
                      <span
                        className={[
                          "mt-0.5 block text-sm font-medium",
                          item.icon === "email" ? "break-all" : "break-words",
                        ].join(" ")}
                      >
                        {item.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b1220] sm:text-xs">
              {c.chips.map((chip, index) => (
                <span key={chip} className="flex items-center gap-3">
                  <span>{chip}</span>
                  {index < c.chips.length - 1 && (
                    <span className="text-[#0b1220]/50" aria-hidden>
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: photo fills the section; height follows content so nothing clips */}
      <div className="relative hidden w-full lg:block">
        <div className="absolute inset-0">
          <Image
            src={c.image}
            alt={c.imageAlt}
            fill
            quality={100}
            className="object-cover object-[68%_center]"
            sizes="100vw"
            priority={false}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.97) 22%, rgba(255,255,255,0.82) 34%, rgba(255,255,255,0.4) 46%, rgba(255,255,255,0.08) 58%, transparent 68%)",
            }}
            aria-hidden
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[640px] w-full max-w-[1400px] flex-col justify-center px-10 py-16 xl:min-h-[720px] xl:px-12 xl:py-20">
          <div className="w-full max-w-[34rem]">
            <Reveal variant="fadeDown" delay={0}>
              <SectionLabel tone="light">{c.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal variant="clipUp" delay={0.1}>
              <h2 className={typography.sectionHeading}>
                <span className="text-slate-900">{c.titleBefore} </span>
                <span className={typography.sectionAccent}>{c.titleAccent}</span>
                <span className="mt-1 block text-slate-900">{c.titleAfter}</span>
              </h2>
            </Reveal>
            <Reveal variant="blurIn" delay={0.22}>
              <p className={`mt-4 max-w-md text-pretty ${typography.bodyLight}`}>
                {c.body}
              </p>
            </Reveal>
            <Reveal variant="scaleIn" delay={0.34}>
              <div className="mt-8">
                <Button href={c.cta.href}>{c.cta.label}</Button>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-col items-start gap-5 xl:mt-12 xl:gap-6">
            <Stagger className="grid w-fit max-w-full grid-cols-3 overflow-hidden rounded-lg bg-[#0b1220]/78 backdrop-blur-md">
              {c.contacts.map((item, index) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <StaggerItem key={item.label} variant="rise" className="min-w-0">
                    <a
                      href={item.href}
                      className={[
                        "flex items-center gap-3 px-4 py-4 text-white",
                        index > 0 ? "border-l border-white/15" : "",
                      ].join(" ")}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-signal/50">
                        <ContactIcon type={item.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold uppercase tracking-[0.14em] sm:text-xs">
                          {item.label}
                        </span>
                        <span
                          className={[
                            "mt-0.5 block text-sm font-medium lg:text-base",
                            item.icon === "email" ? "break-all" : "break-words",
                          ].join(" ")}
                        >
                          {item.value}
                        </span>
                      </span>
                    </a>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal variant="fadeUp" delay={0.28}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#0b1220] md:text-[13px] lg:text-sm">
                {c.chips.map((chip, index) => (
                  <span key={chip} className="flex items-center gap-4">
                    <span>{chip}</span>
                    {index < c.chips.length - 1 && (
                      <span className="text-[#0b1220]/50" aria-hidden>
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

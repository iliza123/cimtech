import type { ReactNode } from "react";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

function ContactInfoIcon({ type }: { type: "phone" | "email" | "location" }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-[17px] w-[17px] text-signal",
    "aria-hidden": true as const,
  };

  switch (type) {
    case "phone":
      return (
        <svg {...props}>
          <path
            d="M7 3h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L21 14v3a2 2 0 0 1-2 2A14 14 0 0 1 5 7a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "email":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "location":
      return (
        <svg {...props}>
          <path
            d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

type ContactInfoCardProps = {
  icon: "phone" | "email" | "location";
  title: string;
  body: string;
  href?: string;
};

function ContactInfoCard({ icon, title, body, href }: ContactInfoCardProps) {
  const isLocation = icon === "location";

  const inner = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#01221E]/10 bg-[#f7faf7] sm:h-10 sm:w-10">
        <ContactInfoIcon type={icon} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col justify-center">
        <span className="block text-sm font-semibold tracking-wide text-[#0c1f1a] sm:text-sm lg:text-base">
          {title}
        </span>
        {body ? (
          <span
            className={[
              "mt-0.5 block break-words text-sm leading-snug text-[#4a5a55] sm:mt-1 sm:text-sm sm:leading-relaxed lg:text-[15px]",
              isLocation ? "whitespace-pre-line" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {body}
          </span>
        ) : null}
      </span>
    </>
  );

  const className =
    "group flex h-full min-w-0 items-start gap-3 overflow-hidden p-3.5 transition-[background,color] duration-300 sm:gap-3.5 sm:p-4";

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        className={`${className} hover:bg-[#f7faf7] active:bg-[#eef3ef]`}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {inner}
      </a>
    );
  }

  return <div className={className}>{inner}</div>;
}

type ContactSectionProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  body: string;
  children: ReactNode;
  cards: ContactInfoCardProps[];
};

export function ContactSection({
  eyebrow,
  titleLead,
  titleAccent,
  body,
  children,
  cards,
}: ContactSectionProps) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 70% 55% at 12% 20%, rgba(43, 191, 82, 0.10) 0%, transparent 55%),
            radial-gradient(ellipse 55% 45% at 88% 78%, rgba(1, 34, 30, 0.06) 0%, transparent 50%),
            linear-gradient(165deg, #f7faf7 0%, #eef3ef 42%, #e8eee6 100%)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative mx-auto w-full min-w-0 max-w-[1400px] px-0 py-0 sm:px-6 sm:py-12 md:px-8 md:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="grid min-w-0 overflow-hidden bg-white sm:border sm:border-[#01221E]/[0.08] sm:bg-white/55 sm:shadow-[0_24px_80px_-40px_rgba(1,34,30,0.35)] sm:backdrop-blur-md lg:grid-cols-2">
          {/* Left — contact info */}
          <div className="relative flex min-w-0 flex-col justify-start gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-12 md:px-10 md:py-14 lg:gap-12 lg:px-12 lg:py-16 xl:px-14 xl:py-20">
            <div
              className="pointer-events-none absolute inset-y-8 left-0 hidden w-px bg-gradient-to-b from-transparent via-signal/40 to-transparent lg:block"
              aria-hidden
            />

            <div className="min-w-0">
              <Reveal variant="fadeDown" delay={0}>
                <SectionLabel tone="light">{eyebrow}</SectionLabel>
              </Reveal>

              <Reveal variant="clipUp" delay={0.08}>
                <h2
                  className={`max-w-xl text-balance text-[#102018] ${typography.sectionHeading}`}
                >
                  <span className="block">{titleLead}</span>
                  <span className={`mt-1 block sm:mt-1.5 ${typography.sectionAccent}`}>
                    {titleAccent.replace(/\.$/, "")}
                    {titleAccent.endsWith(".") ? (
                      <span className="not-italic text-[#102018]">.</span>
                    ) : null}
                  </span>
                </h2>
              </Reveal>

              <Reveal variant="blurIn" delay={0.18}>
                <p
                  className={`mt-5 max-w-md text-pretty sm:mt-6 ${typography.bodyLight}`}
                >
                  {body}
                </p>
              </Reveal>
            </div>

            <Stagger className="mt-0 grid min-w-0 grid-cols-1 border border-[#01221E]/[0.08] sm:grid-cols-2">
              {cards.map((card, index) => {
                const isLeftCol = index % 2 === 0;
                const isTopRow = index < 2;
                const isLast = index === cards.length - 1;

                return (
                  <StaggerItem
                    key={card.title}
                    variant="rise"
                    className={[
                      "min-w-0",
                      !isLast ? "border-b border-[#01221E]/[0.08] sm:border-b-0" : "",
                      isLeftCol ? "sm:border-r sm:border-[#01221E]/[0.08]" : "",
                      isTopRow ? "sm:border-b sm:border-[#01221E]/[0.08]" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <ContactInfoCard {...card} />
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          {/* Right — form panel */}
          <div className="relative min-w-0 overflow-hidden bg-[#01221E] px-4 py-10 sm:px-8 sm:py-12 md:px-10 md:py-14 lg:px-12 lg:py-16 xl:px-14 xl:py-20">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background: `
                  radial-gradient(ellipse 80% 60% at 100% 0%, rgba(43, 191, 82, 0.16) 0%, transparent 55%),
                  radial-gradient(ellipse 50% 40% at 0% 100%, rgba(43, 191, 82, 0.08) 0%, transparent 50%),
                  linear-gradient(165deg, #05332c 0%, #01221E 48%, #011916 100%)
                `,
              }}
            />
            <div className="relative min-w-0">
              <Reveal variant="softRise" delay={0.12}>
                {children}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

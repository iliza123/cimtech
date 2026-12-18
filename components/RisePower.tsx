import { Button } from "@/components/Button";
import { SectionEyebrow } from "@/components/HudLabel";
import { homeContent } from "@/content/home";

export function RisePower({
  eyebrow = homeContent.rise.eyebrow,
  title = homeContent.rise.title,
  body = homeContent.rise.body,
  ctaLabel = homeContent.rise.cta.label,
  ctaHref = homeContent.rise.cta.href,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="border-b border-ghost-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:py-16 md:grid-cols-2 md:items-center md:px-6 md:py-20">
        <div className="min-w-0">
          <SectionEyebrow className="mb-3">{eyebrow}</SectionEyebrow>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white sm:mt-5 lg:text-lg lg:leading-[1.75]">
            {body}
          </p>
          <div className="mt-8">
            <Button href={ctaHref} external className="w-full justify-center sm:w-auto">
              {ctaLabel}
            </Button>
          </div>
        </div>
        <div className="relative min-h-[220px] overflow-hidden border border-ghost-border bg-bg-elevated md:min-h-[280px]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, rgba(41,179,75,0.35), transparent 50%), linear-gradient(145deg, #0a2e26, #041f1a 60%)",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center sm:p-8">
            <p className="font-mono text-sm uppercase tracking-[0.28em] text-signal sm:text-[11px]">
              Rise Mission Power
            </p>
            <p className="text-balance text-xl font-medium text-ink sm:text-2xl">
              Clean Energy Products
            </p>
            <p className="max-w-xs text-balance text-sm text-meta">
              Fuel cell stacks · Electrolyzers · Hydrogen power systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

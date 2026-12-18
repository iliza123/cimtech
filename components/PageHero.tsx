import { SectionLabel, typography } from "@/components/HudLabel";

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  label?: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ghost-border">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 0%, rgba(41,179,75,0.1), transparent 45%), linear-gradient(180deg, #121a2a 0%, #0b1220 100%)",
        }}
      />
      <div className="relative mx-auto flex w-full min-w-0 max-w-[1400px] flex-col justify-center px-4 py-10 sm:px-6 sm:py-12 md:py-14 lg:px-8 lg:py-16 xl:px-12">
        <SectionLabel tone="dark">{eyebrow}</SectionLabel>
        <h1 className={typography.heroHeading}>{title}</h1>
        <p
          className={`mt-4 max-w-full break-words text-pretty sm:mt-5 sm:max-w-2xl md:mt-6 ${typography.bodyDark}`}
        >
          {body}
        </p>
      </div>
    </section>
  );
}

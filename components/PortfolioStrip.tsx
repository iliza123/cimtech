import { SectionEyebrow } from "@/components/HudLabel";
import { homeContent } from "@/content/home";
import { portfolio } from "@/content/site";

export function PortfolioStrip({
  eyebrow = homeContent.work.eyebrow,
  title,
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="border-b border-ghost-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:px-6 md:py-20">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        {title && (
          <h2 className="mb-8 text-balance text-2xl font-semibold tracking-tight text-ink sm:mb-10 sm:text-3xl md:text-4xl">
            {title}
          </h2>
        )}
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item) => (
            <article
              key={item.id}
              className="group relative flex h-full min-h-[200px] overflow-hidden border border-ghost-border sm:min-h-[220px]"
            >
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{
                  background: `linear-gradient(160deg, rgba(4,31,26,0.2), rgba(4,31,26,0.85)),
                    radial-gradient(circle at ${30 + Number(item.id) * 8}% 40%, rgba(41,179,75,0.25), transparent 50%),
                    linear-gradient(145deg, #0d3d33, #041f1a)`,
                }}
              />
              <div className="relative flex h-full min-h-[200px] w-full flex-col justify-end p-4 sm:min-h-[220px] sm:p-5">
                <p className="break-words font-mono text-sm uppercase tracking-[0.14em] text-signal sm:text-[10px] sm:tracking-[0.2em]">
                  {item.id} {"//"} {item.sector}
                </p>
                <h3 className="mt-2 text-balance text-lg font-medium leading-snug text-ink sm:text-xl">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

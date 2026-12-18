import { site } from "@/content/site";

export function StatusTicker() {
  const items = [...site.tickerItems, ...site.tickerItems];

  return (
    <div className="overflow-hidden border-y border-ghost-border bg-bg-elevated/60 py-2">
      <div className="animate-marquee-fast flex w-max items-center gap-6 whitespace-nowrap px-4 font-mono text-sm uppercase tracking-[0.14em] text-meta sm:gap-8 sm:text-xs sm:tracking-[0.18em]">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-6 sm:gap-8">
            <span>{item}</span>
            <span className="text-signal" aria-hidden>
              ●
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

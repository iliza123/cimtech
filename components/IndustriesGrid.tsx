import Link from "next/link";
import { SectionEyebrow } from "@/components/HudLabel";
import { homeContent, industriesHome } from "@/content/home";

export function IndustriesGrid() {
  const { industries } = homeContent;

  return (
    <section className="border-b border-ghost-border">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:py-16 md:px-6 md:py-20">
        <SectionEyebrow className="mb-3">{industries.eyebrow}</SectionEyebrow>
        <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
          {industries.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
          {industries.body}
        </p>

        <div className="mt-10 divide-y divide-ghost-border border-y border-ghost-border sm:mt-12">
          {industriesHome.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="group flex flex-col gap-3 px-1 py-7 transition-colors hover:bg-bg-elevated/40 sm:py-8 md:grid md:grid-cols-[80px_minmax(0,1fr)_auto] md:items-center md:gap-8 md:px-2"
            >
              <span className="font-mono text-base text-signal sm:text-lg">{item.number}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-medium text-ink group-hover:text-signal sm:text-xl md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
                  {item.body}
                </p>
              </div>
              <span className="mt-1 self-start font-mono text-sm uppercase tracking-[0.16em] text-meta group-hover:text-signal sm:text-xs md:mt-0 md:self-auto">
                View Sector
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

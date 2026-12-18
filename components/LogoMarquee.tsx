import { trustedBy } from "@/content/site";
import { homeContent } from "@/content/home";

export function LogoMarquee() {
  const logos = [...trustedBy, ...trustedBy, ...trustedBy];
  const label = `${homeContent.trustedBy.title} ${homeContent.trustedBy.titleAccent}`;

  return (
    <section className="overflow-hidden border-b border-ghost-border py-10 sm:py-12 md:py-14">
      <p className="mb-6 px-4 text-balance text-center font-mono text-sm uppercase tracking-[0.14em] text-meta sm:text-xs sm:tracking-[0.18em]">
        {label}
      </p>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap px-6 sm:gap-16 sm:px-8">
        {logos.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="text-xl font-semibold tracking-tight text-ink/40 sm:text-2xl md:text-3xl"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}

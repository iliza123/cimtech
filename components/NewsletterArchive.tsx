import Link from "next/link";
import { AppImage as Image } from "@/components/AppImage";
import { MarketingPageHero } from "@/components/MarketingPageHero";
import { articles } from "@/content/articles";

const newsletterArticles = [
  {
    slug: "october-2026",
    date: "2026-10-21",
    dateLabel: "October 21, 2026",
    title: "Operations expansion, engineering insight, and a new partnership",
    description:
      "A look at CIMtech’s expanded machining and molding capabilities, practical design-for-manufacturing insight, and our work with Rise Mission Power.",
    image: "/images/newsletter/hero-qa.png",
    imageAlt: "CIMtech manufacturing team and facility",
  },
] as const;

export function NewsletterArchive() {
  const entries = [
    ...newsletterArticles.map((article) => ({
      href: `/newsletter/articles/${article.slug}`,
      type: "Newsletter Article",
      date: article.date,
      dateLabel: article.dateLabel,
      title: article.title,
      description: article.description,
      image: article.image,
      imageAlt: article.imageAlt,
      action: "Read article",
    })),
    ...articles.map((article) => ({
      href: `/newsletter/${article.slug}`,
      type: article.eyebrow,
      date: article.date,
      dateLabel: article.displayDate,
      title: article.title,
      description: article.description,
      image: article.hero.src,
      imageAlt: article.hero.alt,
      action: "Read article",
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="bg-[#070d16] text-white">
      <MarketingPageHero
        image="/images/newsletter/newsletter-hero-desktop.png"
        imageAlt="Engineer inspecting equipment at a hydrogen facility"
        mobileImage="/images/newsletter/newsletter-hero-mobile.png"
        mobileImageAlt="Hydrogen facility engineering inspection"
        eyebrow="CIMTECH NEWSLETTER"
        headlineLead="NEWS FROM"
        headlineAccent="CIMTECH."
        headlineLine2="INSIGHTS & UPDATES."
        body="Monthly updates, manufacturing perspectives, and stories from the people building what’s next. Browse CIMtech newsletter articles and editorial features in one place."
        primaryCta={{ label: "Browse the archive", href: "#newsletter-articles" }}
        secondaryCta={{ label: "Explore resources", href: "/resources" }}
      />

      <section
        id="newsletter-articles"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#77d88b]">
              The archive
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
              Newsletters & articles
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white">
            Newsletter articles and CIMtech editorial features are listed together here.
            New monthly articles will be added as they are published.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {entries.map((entry) => (
            <article
              key={entry.href}
              className="group overflow-hidden border border-white/10 bg-white/[0.035]"
            >
              <Link
                href={entry.href}
                className="block"
                aria-label={`${entry.action}: ${entry.title}`}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#111a25]">
                  <Image
                    src={entry.image}
                    alt={entry.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#77d88b]">
                    {entry.type} / {entry.dateLabel}
                  </p>
                  <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-white">
                    {entry.description}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#77d88b]">
                    {entry.action} <span aria-hidden>↗</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}

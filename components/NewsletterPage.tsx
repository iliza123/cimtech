import Link from "next/link";
import { AppImage as Image } from "@/components/AppImage";
import { newsletterContent } from "@/content/newsletter";

type TextPart = { text: string; bold?: boolean };

function RichText({ parts }: { parts: readonly TextPart[] }) {
  return (
    <>
      {parts.map((part) =>
        part.bold ? (
          <strong key={part.text.slice(0, 32)} className="font-bold">
            {part.text}
          </strong>
        ) : (
          <span key={part.text.slice(0, 32)}>{part.text}</span>
        ),
      )}
    </>
  );
}

function ChipMark({ icon }: { icon: "site" | "linkedin" }) {
  if (icon === "linkedin") {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        aria-hidden
        className="shrink-0"
      >
        <path
          fill="#0A66C2"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"
        />
      </svg>
    );
  }

  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="shrink-0 text-[#3c4250]"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M3 12h18M12 3c2.4 2.7 3.6 5.7 3.6 9s-1.2 6.3-3.6 9c-2.4-2.7-3.6-5.7-3.6-9s1.2-6.3 3.6-9z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NewsletterCta({
  href,
  children,
  external,
  highlight,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  highlight?: boolean;
}) {
  const className = highlight
    ? "inline font-bold text-white underline decoration-transparent"
    : "inline font-bold text-[#29b34b] underline underline-offset-2";

  const content = highlight ? (
    <span className="bg-[#ffbc33] px-1 font-bold text-white">{children}</span>
  ) : (
    children
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export function NewsletterPage() {
  const c = newsletterContent;

  return (
    <div className="min-h-screen bg-[#f0f1f5] py-6 sm:py-10">
      <article className="mx-auto w-full max-w-[640px] overflow-hidden bg-white font-[Helvetica,Arial,sans-serif] text-[18px] leading-[1.4] text-black shadow-sm">
        {/* Header */}
        <header className="bg-[#eff0f9] px-6 py-4">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="relative w-full max-w-[280px] shrink-0">
              <Image
                src={c.logo.src}
                alt={c.logo.alt}
                width={c.logo.width}
                height={c.logo.height}
                className="h-auto w-full"
                priority
                unoptimized
              />
            </div>
            <div className="min-w-0 text-center">
              <p className="text-[19.3px] font-bold leading-tight text-[#29b34b] sm:text-[19.3px]">
                {c.masthead}
              </p>
              <p className="mt-2 text-[16.7px] leading-tight text-[#29b34b]">
                {c.issueLine}
              </p>
            </div>
          </div>
        </header>

        <div className="px-0 pb-4 pt-6 sm:px-0">
          {/* Featured story card */}
          <section className="mx-6 rounded-[14px] bg-[#eff0f9] p-6 sm:p-10">
            <div className="mx-auto w-full">
              <Image
                src={c.featured.image.src}
                alt={c.featured.image.alt}
                width={c.featured.image.width}
                height={c.featured.image.height}
                className="h-auto w-full"
                priority
              />
            </div>

            <h1 className="mt-4 text-center text-[20.7px] font-bold leading-[1.4] text-[#0b1e5b]">
              {c.featured.headline}
            </h1>

            {c.featured.paragraphs.map((paragraph) => (
              <p
                key={paragraph.parts[0]?.text.slice(0, 40)}
                className="mt-4 text-center text-[18px] leading-[1.4] text-[#0b1e5b]"
              >
                <RichText parts={paragraph.parts} />
              </p>
            ))}

            <p className="mt-4 text-center text-[18px] font-bold leading-[1.4]">
              <NewsletterCta href={c.featured.cta.href}>
                {c.featured.cta.label}
              </NewsletterCta>
            </p>

            <div className="mx-auto mt-4 w-full">
              <Image
                src={c.featured.facilityImage.src}
                alt={c.featured.facilityImage.alt}
                width={c.featured.facilityImage.width}
                height={c.featured.facilityImage.height}
                className="h-auto w-full"
              />
            </div>

            <p className="mt-4 text-center text-[18px] leading-[1.4] text-[#0b1e5b]">
              <RichText parts={c.featured.endToEnd.parts} />
            </p>

            <p className="mt-4 text-center text-[18px] font-bold leading-[1.4] text-[#0b1e5b]">
              {c.featured.closer}
            </p>
          </section>

          {/* Website promo */}
          <section className="px-6 pt-4 text-center">
            <p className="text-[18px] font-bold underline leading-[1.4]">
              {c.websitePromo.headline}
            </p>
            <p className="mt-4 text-[18px] font-bold leading-[1.4]">
              <NewsletterCta href={c.websitePromo.cta.href}>
                {c.websitePromo.cta.label}
              </NewsletterCta>
            </p>
          </section>

          {/* Editorial series */}
          <section className="px-6 pt-6 text-center">
            <p className="text-[13px] font-bold uppercase leading-[1.4] tracking-[0.12em] text-[#29b34b]">
              {c.editorial.eyebrow}
            </p>
            <p className="mt-2 text-[18px] font-bold leading-[1.4]">
              {c.editorial.headline}
            </p>
            <p className="mt-3 text-[18px] leading-[1.4] text-black">
              {c.editorial.body}
            </p>
            <p className="mt-4 text-[18px] font-bold leading-[1.4]">
              <NewsletterCta href={c.editorial.cta.href}>
                {c.editorial.cta.label}
              </NewsletterCta>
            </p>
          </section>

          {/* Stats 2x2 */}
          <section className="px-6 pt-4">
            <div className="grid grid-cols-2">
              {c.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="border-2 border-[#cccccc] p-2.5 text-center sm:p-4"
                >
                  <p className="text-[18px] font-bold leading-[1.4] text-black">
                    {stat.value}
                  </p>
                  <p className="text-[18px] leading-[1.4] text-black">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Journey */}
          <section className="px-6 pt-4">
            <h2 className="text-center text-[30px] font-bold leading-[1.4] text-[#0b1e5b]">
              {c.journey.headline}
            </h2>
            <p className="mt-4 text-center text-[20.7px] font-bold leading-[1.4] text-[#0b1e5b]">
              {c.journey.subtitle}
            </p>
            <p className="mt-4 text-left text-[18px] leading-[1.4] text-black">
              {c.journey.body}
            </p>
            <p className="mt-4 text-center text-[18px] font-bold leading-[1.4] text-black">
              {c.journey.pipeline}
            </p>
            <p className="mt-4 text-left text-[18px] italic leading-[1.4] text-black">
              {c.journey.capabilities}
            </p>
            <p className="mt-4 text-left text-[18px] leading-[1.4] text-black">
              {c.journey.markets}
            </p>
            <p className="mt-4 text-center text-[18px] leading-[1.4]">
              <NewsletterCta href={c.journey.cta.href}>
                {c.journey.cta.label}
              </NewsletterCta>
            </p>
            <div className="mx-auto mt-4 h-px w-full rounded-full bg-black" />
          </section>

          {/* DFM — image left / text right */}
          <section className="px-6 pt-4">
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-[17px]">
              <div className="overflow-hidden rounded-[20px]">
                <Image
                  src={c.dfm.image.src}
                  alt={c.dfm.image.alt}
                  width={c.dfm.image.width}
                  height={c.dfm.image.height}
                  className="h-auto w-full"
                />
              </div>
              <div className="rounded-[20px] bg-[#eff0f9] p-4 sm:p-[11px]">
                <h2 className="text-center text-[20.7px] font-bold leading-[1.4] text-[#0b1e5b]">
                  {c.dfm.headline}
                </h2>
                <p className="mt-4 text-left text-[18px] leading-[1.4] text-[#0b1e5b]">
                  <RichText parts={c.dfm.bodyParts} />
                </p>
              </div>
            </div>
            <p className="mt-4 text-center text-[18px] leading-[1.4]">
              <NewsletterCta href={c.dfm.cta.href}>
                {c.dfm.cta.label}
              </NewsletterCta>
            </p>
          </section>

          {/* Book — copy left, cover and caption right */}
          <section className="px-6 pt-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-[13px]">
              <div className="min-w-0 sm:w-[48.82%]">
                <p className="text-center text-[20.7px] font-bold leading-[1.4] text-[#0b1e5b]">
                  {c.book.eyebrow}
                </p>
                <h2 className="mt-4 whitespace-pre-line text-center text-[23.3px] font-bold leading-[1.4] text-[#0b1e5b]">
                  {c.book.headline}
                </h2>
                <p className="mt-4 text-center text-[18px] font-bold leading-[1.4] text-black">
                  {c.book.author}
                </p>
                <p className="mt-4 pl-8 text-left text-[18px] leading-[1.4] text-black">
                  {c.book.body}
                </p>
              </div>
              <div className="min-w-0 sm:w-[48.82%]">
                <div className="mx-auto w-full max-w-[242px]">
                  <Image
                    src={c.book.image.src}
                    alt={c.book.image.alt}
                    width={c.book.image.width}
                    height={c.book.image.height}
                    className="h-auto w-full"
                  />
                </div>
                <p className="mt-4 text-center text-[14px] leading-[24.4px] text-black">
                  {c.book.caption}
                </p>
                <p className="mt-4 text-center text-[15.3px] font-bold leading-[1.4] text-black">
                  {c.book.status}
                </p>
              </div>
            </div>
          </section>

          {/* Rise */}
          <section className="px-6 pt-4">
            <h2 className="text-center text-[30px] font-bold leading-[1.4] text-[#0b1e5b]">
              {c.rise.headline}
            </h2>
            <div className="mx-auto mt-4 w-full">
              <Image
                src={c.rise.productsImage.src}
                alt={c.rise.productsImage.alt}
                width={c.rise.productsImage.width}
                height={c.rise.productsImage.height}
                className="h-auto w-full"
              />
            </div>
            <p className="mt-4 text-center text-[18px] leading-[1.4] text-black">
              {c.rise.bodyBefore}
              {c.rise.markets.map((market, index) => (
                <span key={market.label}>
                  {index > 0
                    ? index === c.rise.markets.length - 1
                      ? ", and "
                      : ", "
                    : null}
                  <a
                    href={market.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#1a62ff] underline"
                  >
                    {market.label}
                  </a>
                </span>
              ))}
              <strong className="font-bold">{c.rise.bodyApplications}</strong>
              {c.rise.bodyAfter}
            </p>
            <div className="mt-4 bg-[#f3f0e8] px-3 pb-4 pt-3">
              <div className="mx-auto flex justify-center">
                <Image
                  src={c.rise.contextGallery.logo.src}
                  alt={c.rise.contextGallery.logo.alt}
                  width={c.rise.contextGallery.logo.width}
                  height={c.rise.contextGallery.logo.height}
                  className="h-auto w-full max-w-[148px] object-contain"
                  unoptimized
                />
              </div>

              <div className="mt-2 grid grid-cols-4 items-start gap-2">
                {c.rise.contextGallery.images.map((item, index) => (
                  <div
                    key={item.src}
                    className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-[#101713] ${
                      index % 2 === 1 ? "mt-3" : ""
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-[20.7px] leading-[1.4]">
              <NewsletterCta
                href={c.rise.cta.href}
                external={c.rise.cta.external}
                highlight
              >
                {c.rise.cta.label}
              </NewsletterCta>
            </p>
          </section>

          {/* Closing */}
          <section className="px-6 pt-4 pb-2 text-center">
            <h2 className="text-[34px] font-bold leading-[1.4] text-[#0b1e5b] sm:text-[50px]">
              {c.closing.headline}
            </h2>
            <p className="mt-4 text-[18px] leading-[1.4] text-black">
              {c.closing.body}
            </p>
            <p className="mt-4 text-[18px] italic leading-[1.4] text-black">
              {c.closing.tagline}
            </p>
            <p className="mt-4 text-[18px] font-bold leading-[1.4]">
              <NewsletterCta href={c.closing.cta.href}>
                {c.closing.cta.label}
              </NewsletterCta>
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-[#eff0f9] px-5 py-5 text-center">
          <p className="text-[20.7px] font-bold leading-[0.9]">
            <NewsletterCta href={c.footer.brand.href}>
              {c.footer.brand.label}
            </NewsletterCta>
          </p>
          <p className="mt-4 text-[13px] leading-[16.4px] text-black">
            {c.footer.tagline}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {c.footer.chips.map((chip) => {
              const chipClass =
                "inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#d7d8e0] px-2 py-1 text-[13px] leading-[16.4px] text-black no-underline";
              const chipInner = (
                <>
                  <ChipMark icon={chip.icon} />
                  <span className="min-w-0 whitespace-nowrap">{chip.label}</span>
                </>
              );

              if ("external" in chip && chip.external) {
                return (
                  <a
                    key={chip.label}
                    href={chip.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={chipClass}
                  >
                    {chipInner}
                  </a>
                );
              }

              return (
                <Link key={chip.label} href={chip.href} className={chipClass}>
                  {chipInner}
                </Link>
              );
            })}
          </div>
          <p className="mt-3 text-[13px] leading-[16.4px] text-black">
            {c.footer.copyright}
          </p>
        </footer>
      </article>
    </div>
  );
}

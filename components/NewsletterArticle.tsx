import Image from "next/image";
import Link from "next/link";

import type { Article, ArticleBlock, CoverSegment } from "@/content/articles";

/**
 * Standalone editorial document. The newsletter is deliberately its own
 * world — it does not inherit the site chrome or the dark marketing theme.
 * Every value below is taken from the source PDF: an A4 page (794 x 1123pt)
 * with a 340pt masthead, 37pt side margins and a 16 / 24 / 42.66pt type scale.
 */

const INK = "#404040";
const HEADING = "#111111";
const ACCENT = "#185943";
const ACCENT_ALT = "#1f6972";
const RULE = "#bfc3c8";
const TABLE_BG = "#eef2f5";
const TABLE_BORDER = "#dbdbdb";
const CALLOUT_BG = "#eef5f1";

/** The source PDF is A4: 794pt wide with 37pt side margins. The page is
 *  rendered 1pt = 1px so the measure matches the document exactly, framed
 *  like the newsletter issue at /newsletter. */
const GUTTER = "px-5 sm:px-[37px]";

function toneColor(tone: CoverSegment["tone"]) {
  if (tone === "accent") return ACCENT;
  if (tone === "accentAlt") return ACCENT_ALT;
  return INK;
}

/**
 * The cover splits on a curve that bulges left: the photo is clipped to it
 * and the PDF strokes the same path in brand green. Both use the one path,
 * in objectBoundingBox units so it stretches with the masthead.
 *
 * The divider is the supplied curve-divider.svg: two parallel strokes that
 * lean steadily left as they fall, the heavier one outermost. Its artwork is
 * kept verbatim in DIVIDER_PATHS and placed over the band by DIVIDER_BOX;
 * COVER_CURVE is that file's inner path mapped into the photo panel, so the
 * photo's edge sits just inside the thinner stroke.
 */
const COVER_CURVE =
  "M0.2175,0 C0.1494,0.2067 0.1477,0.4703 0.0966,0.7003 C0.0728,0.8088 0.0438,0.9173 0.0132,1";
const COVER_CLIP_ID = "cge-cover-clip";

/** Where curve-divider.svg sits on the band, as percentages of its width. */
const DIVIDER_BOX = { left: "41.905%", width: "13.592%" };

/** Verbatim from curve-divider.svg; outer stroke first. */
const DIVIDER_PATHS = [
  { d: "M 124 -8 C 84 72, 83 174, 53 263 C 39 305, 22 347, 4 379", width: 6 },
  { d: "M 139 -8 C 99 72, 98 174, 68 263 C 54 305, 37 347, 19 379", width: 4 },
] as const;
const DIVIDER_GREEN = "#17634F";

function CoverClipDef() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <clipPath id={COVER_CLIP_ID} clipPathUnits="objectBoundingBox">
          <path d={`${COVER_CURVE} L1,1 L1,0 Z`} />
        </clipPath>
      </defs>
    </svg>
  );
}

function Masthead({ article }: { article: Article }) {
  const { cover, hero } = article;

  return (
    <header className="relative bg-white">
      <CoverClipDef />

      <div className="relative md:aspect-[794/340]">
        {/* Copy leads on mobile, then sits over the photo from md up. */}
        <div className="relative z-10 px-5 py-9 md:absolute md:inset-y-0 md:left-0 md:flex md:w-[47%] md:flex-col md:justify-center md:px-0 md:py-0 md:pl-[37px]">
          <h1 className="font-sans text-[7.5vw] font-bold uppercase leading-[1.22] tracking-[-0.01em] sm:text-[34px] md:text-[33px]">
            {cover.lines.map((line, i) => (
              <span key={i} className="block">
                {line.map((segment, j) => (
                  <span key={j} style={{ color: toneColor(segment.tone) }}>
                    {segment.text}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p
            className="mt-3.5 font-sans text-[3.3vw] font-bold uppercase leading-[1.35] sm:text-[15px] md:text-[15px]"
            style={{ color: INK }}
          >
            {cover.subtitle}
          </p>

          <p
            className="mt-5 font-sans text-[3vw] leading-[1.55] sm:text-[11.5px] md:text-[11.5px]"
            style={{ color: INK }}
          >
            {cover.standfirst}
          </p>
        </div>

        {/* Photo: stacked on mobile, clipped to the curve from md up. */}
        <div className="relative aspect-[4/3] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[57%] md:[clip-path:url(#cge-cover-clip)]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="(min-width: 768px) 453px, 100vw"
            className="object-cover"
          />
        </div>

        {/* The supplied two-stroke divider, stretched over the band. */}
        <svg
          viewBox="0 -8 140 387"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 hidden h-full md:block"
          style={DIVIDER_BOX}
        >
          {DIVIDER_PATHS.map((path) => (
            <path
              key={path.d}
              d={path.d}
              stroke={DIVIDER_GREEN}
              strokeWidth={path.width}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
    </header>
  );
}


function Divider() {
  return <hr className="my-9 border-0 border-t md:my-11" style={{ borderColor: RULE }} />;
}

function Table({ block }: { block: Extract<ArticleBlock, { type: "table" }> }) {
  return (
    <div
      className="my-7 overflow-hidden rounded-[3px] border"
      style={{ backgroundColor: TABLE_BG, borderColor: TABLE_BORDER }}
    >
      <div
        className="hidden sm:grid sm:grid-cols-2 sm:border-b"
        style={{ borderColor: TABLE_BORDER }}
      >
        {block.columns.map((column) => (
          <div
            key={column}
            className="px-5 py-3 font-sans text-[15px] font-bold sm:border-r sm:last:border-r-0"
            style={{ color: HEADING, borderColor: TABLE_BORDER }}
          >
            {column}
          </div>
        ))}
      </div>

      <dl className="font-sans">
        {block.rows.map(([term, detail]) => (
          <div
            key={term}
            className="grid grid-cols-1 border-b last:border-b-0 sm:grid-cols-2"
            style={{ borderColor: TABLE_BORDER }}
          >
            <dt
              className="px-5 pb-1 pt-4 text-[16px] font-bold sm:border-r sm:pb-4 sm:pt-4"
              style={{ color: HEADING, borderColor: TABLE_BORDER }}
            >
              {term}
            </dt>
            <dd
              className="px-5 pb-4 pt-0 text-[16px] leading-relaxed sm:pt-4"
              style={{ color: INK }}
            >
              {detail}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          className="mt-9 font-sans text-[22px] font-bold leading-snug md:mt-11 md:text-[26px]"
          style={{ color: HEADING }}
        >
          {block.text}
        </h2>
      );

    case "paragraph":
      return (
        <p
          className="mt-4 font-sans text-[16px] leading-[1.75] md:text-[17px]"
          style={{ color: INK }}
        >
          {block.text}
        </p>
      );

    case "callout":
      return (
        <aside
          className="my-7 rounded-[3px] px-6 py-5"
          style={{ backgroundColor: CALLOUT_BG }}
        >
          <p
            className="font-sans text-[15px] font-bold"
            style={{ color: ACCENT }}
          >
            {block.title}
          </p>
          <p
            className="mt-1.5 font-sans text-[16px] leading-[1.7]"
            style={{ color: INK }}
          >
            {block.body}
          </p>
        </aside>
      );

    case "list":
      return (
        <ul className="mt-4 space-y-3">
          {block.items.map((item) => (
            <li
              key={item.lead}
              className="relative pl-6 font-sans text-[16px] leading-[1.75] md:text-[17px]"
              style={{ color: INK }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.6em] block size-[7px]"
                style={{ backgroundColor: ACCENT }}
              />
              <strong className="font-bold" style={{ color: HEADING }}>
                {item.lead}
              </strong>{" "}
              {item.text}
            </li>
          ))}
        </ul>
      );

    case "table":
      return <Table block={block} />;

    default:
      return null;
  }
}

export function NewsletterArticle({ article }: { article: Article }) {
  return (
    <div className="min-h-screen bg-[#f0f1f5] py-0 sm:py-10">
      <article className="mx-auto w-full max-w-[794px] overflow-hidden bg-white pb-14 shadow-sm">
        <Masthead article={article} />

        <div className={GUTTER}>
        <Divider />

        <p
          className="font-sans text-[15px] font-bold uppercase tracking-[0.08em]"
          style={{ color: ACCENT }}
        >
          {article.eyebrow}
        </p>

        <h2
          className="mt-3 max-w-[38rem] font-sans text-[30px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[40px]"
          style={{ color: HEADING }}
        >
          {article.title}
        </h2>

        <p
          className="mt-3 font-sans text-[15px]"
          style={{ color: ACCENT_ALT }}
        >
          {article.displayDate} · {article.readTime}
        </p>

        <div className="mt-7">
          {article.body.map((block, index) => {
            const previous = index > 0 ? article.body[index - 1] : undefined;
            const needsRule = block.type === "heading" && previous !== undefined;

            return (
              <div key={`${block.type}-${index}`}>
                {needsRule ? <Divider /> : null}
                <Block block={block} />
              </div>
            );
          })}
        </div>

        <div
          className="mt-12 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: RULE }}
        >
          <p className="font-sans text-[14px] font-semibold" style={{ color: ACCENT }}>
            {article.footerNote}
          </p>
          <Link
            href="/newsletter"
            className="font-sans text-[14px] underline underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: ACCENT_ALT }}
          >
            Back to the newsletter
          </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

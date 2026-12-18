import { SectionLabel, typography } from "@/components/HudLabel";
import { privacyPolicyContent } from "@/content/privacy";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy — CIMtech Green Energy",
  description: privacyPolicyContent.description,
  path: "/privacy",
  absoluteTitle: true,
});

export default function PrivacyPage() {
  const c = privacyPolicyContent;

  return (
    <section className="relative overflow-hidden bg-[#f7f8f6] text-[#12201a]">
      <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <header>
          <SectionLabel tone="light">{c.eyebrow}</SectionLabel>
          <h1
            className={`text-balance text-[#102018] ${typography.heroHeading}`}
          >
            {c.titleLead}{" "}
            <span className={typography.sectionAccent}>{c.titleAccent}</span>
          </h1>
          <p className="mt-4 text-sm font-medium tracking-wide text-[#5c6a63] sm:text-[15px]">
            Last updated: {c.lastUpdated}
          </p>
        </header>

        <div className="mt-8 space-y-5 sm:mt-10">
          {c.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className={`text-pretty ${typography.bodyLight}`}
            >
              {paragraph}
            </p>
          ))}
          <p className="border-l-2 border-signal/60 pl-4 text-pretty text-sm leading-relaxed text-[#5c6a63] sm:text-[15px] sm:leading-[1.7]">
            {c.counselNotice}
          </p>
        </div>

        <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
          {c.sections.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-balance text-xl font-bold tracking-tight text-[#102018] sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 56)}
                    className="whitespace-pre-line text-pretty text-[15px] leading-relaxed text-[#2f3a35] sm:text-base sm:leading-[1.75] lg:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

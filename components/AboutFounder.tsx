import { AppImage as Image } from "@/components/AppImage";
import { SectionLabel, typography } from "@/components/HudLabel";
import { Reveal } from "@/components/motion";
import { aboutContent } from "@/content/about";

export function AboutFounder() {
  const { founder } = aboutContent;
  const portraitAlt = `${founder.name}, ${founder.role} of CIMtech Green Energy`;

  return (
    <section className="relative overflow-hidden bg-white text-[#12201a]">
      <div className="relative mx-auto grid w-full min-w-0 max-w-[1400px] lg:grid-cols-2 lg:items-stretch">
        {/* Portrait — contained in this section only (no overlap into hero) */}
        <div className="relative isolate w-full">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm sm:max-w-md md:max-w-lg lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[440px] lg:max-w-none xl:min-h-[500px]">
            <Image
              src="/images/about-founder.png"
              alt={portraitAlt}
              fill
              className="object-cover object-[center_top]"
              sizes="(max-width: 1023px) 100vw, 60vw"
              quality={95}
              priority={false}
            />
          </div>
        </div>

        {/* Copy */}
        <div className="relative flex w-full min-w-0 flex-col justify-center bg-white px-5 py-12 sm:px-8 sm:py-14 md:px-10 md:py-16 lg:px-12 lg:py-24 xl:px-14 xl:py-28">
          <Reveal variant="fadeRight">
            <SectionLabel tone="light">{founder.eyebrow}</SectionLabel>
          </Reveal>

          <Reveal variant="fadeRight" delay={0.1}>
            <h2 className={`text-[#102018] ${typography.sectionHeading}`}>
              {founder.titleLead}{" "}
              <span className={typography.sectionAccent}>{founder.titleAccent}</span>
            </h2>
          </Reveal>

          <Reveal variant="softRise" delay={0.2}>
            <blockquote className="mt-6 sm:mt-7">
              <p className="text-pretty text-base font-semibold leading-relaxed text-[#1c2a24] sm:text-lg lg:text-xl xl:text-[1.35rem] xl:leading-[1.65]">
                “{founder.quote}”
              </p>
            </blockquote>
          </Reveal>

          <Reveal variant="softRise" delay={0.3}>
            <p className={`mt-6 text-pretty sm:mt-7 ${typography.bodyLight}`}>
              {founder.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

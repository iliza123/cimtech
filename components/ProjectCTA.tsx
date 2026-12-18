import { ContactForm } from "@/components/ContactForm";
import { SectionEyebrow } from "@/components/HudLabel";

/** Legacy form CTA — prefer ContactCloseCTA on the homepage. */
export function ProjectCTA() {
  return (
    <section className="border-b border-ghost-border bg-bg-elevated/30">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 sm:gap-10 sm:py-16 md:px-6 md:py-20 lg:grid-cols-2">
        <div className="min-w-0">
          <SectionEyebrow className="mb-3">● RESPONDING WITHIN 24H</SectionEyebrow>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Start a project with CIMtech Green Energy.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
            Our engineering team is ready to discuss your manufacturing needs —
            from NPI prototyping to scaled production across any industry.
          </p>
        </div>
        <div className="min-w-0">
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}

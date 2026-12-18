import { ContactForm } from "@/components/ContactForm";
import { ContactSection } from "@/components/ContactSection";
import { MarketingPageHero } from "@/components/MarketingPageHero";
import { contactContent } from "@/content/pages";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact CIMtech — Advanced Manufacturing Company Canada",
  description:
    "Contact Canada's advanced manufacturing company for CNC, aerospace, defence, and hydrogen components. Prototype to production partnership. Response within 24 hours.",
  path: "/contact",
  image: "/images/contact-hero.png",
  absoluteTitle: true,
});

export default function ContactPage() {
  const c = contactContent;

  return (
    <>
      <MarketingPageHero
        eyebrow={c.eyebrow}
        headlineLead={c.headlineLead}
        headlineAccent={c.headlineAccent}
        headlineLine2={c.headlineLine2}
        body={c.body}
        primaryCta={c.primaryCta}
        secondaryCta={c.secondaryCta}
        image={c.image}
        imageAlt={c.imageAlt}
        imageClassName="object-cover object-right object-center lg:translate-x-[10%]"
      />

      <ContactSection
        eyebrow={c.reachEyebrow}
        titleLead={c.reachTitleLead}
        titleAccent={c.reachTitleAccent}
        body={c.reachBody}
        cards={[
          {
            icon: "phone",
            title: "Contact",
            body: site.phone,
            href: site.phoneHref,
          },
          {
            icon: "email",
            title: "Email",
            body: site.email,
            href: `mailto:${site.email}`,
          },
          {
            icon: "location",
            title: site.addresses.canada.label,
            body: site.addresses.canada.lines.join("\n"),
            href: site.addresses.canada.mapsHref,
          },
          {
            icon: "location",
            title: site.addresses.usa.label,
            body: site.addresses.usa.lines.join("\n"),
            href: site.addresses.usa.mapsHref,
          },
        ]}
      >
        <ContactForm variant="panel" />
      </ContactSection>
    </>
  );
}

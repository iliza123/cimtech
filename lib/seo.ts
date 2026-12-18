import type { Metadata } from "next";
import { site } from "@/content/site";

export const SITE_URL = site.url;

const DEFAULT_OG_IMAGE = "/images/hero-home.png";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** When true, title is used as-is (skips root template). */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...site.seoKeywords],
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_CA",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: site.name,
    alternateName: site.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logos/cim-green-energy.svg`,
    image: `${SITE_URL}/images/hero-home.png`,
    description: site.description,
    email: site.email,
    telephone: "+1-604-575-8853",
    foundingDate: site.est,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vancouver",
      addressRegion: "BC",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 49.2827,
      longitude: -123.1207,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:00",
    },
    sameAs: [
      site.social.facebook,
      site.social.linkedin,
      site.social.instagram,
      site.social.x,
    ],
    areaServed: [
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: [...site.seoKeywords],
    hasCredential: site.certifications.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name,
    })),
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "5-Axis CNC Machining",
          description:
            "5-axis CNC machining company in Canada delivering micro-millimeter precision for aerospace, defence, and industrial components.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Aerospace & Defence Contract Manufacturing",
          description:
            "AS9100D certified machine shop in Canada and contract manufacturer for aerospace components and defence programs.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hydrogen & Electrolyzer Component Manufacturing",
          description:
            "Hydrogen component manufacturing company and electrolyzer component manufacturer serving clean energy OEMs.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "NPI & Prototype Manufacturing",
          description:
            "NPI and prototype manufacturing service — engineering and manufacturing partner for startups from prototype to production.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Low-Volume Precision Manufacturing",
          description:
            "Low-volume precision manufacturing company supporting bridge builds, startups, and specialty production runs in Canada.",
        },
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    description: site.description,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: SITE_URL,
    },
    inLanguage: "en-CA",
  };
}

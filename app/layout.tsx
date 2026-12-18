import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { HashScroll } from "@/components/HashScroll";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8eee6" },
    { media: "(prefers-color-scheme: dark)", color: "#070d16" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Advanced Manufacturing Company Canada | CIMtech Green Energy",
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  category: "manufacturing",
  keywords: [...site.seoKeywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: site.name,
    title: "Advanced Manufacturing Company Canada | CIMtech Green Energy",
    description: site.description,
    images: [
      {
        url: "/images/hero-home.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — Advanced manufacturing company Canada`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Advanced Manufacturing Company Canada | CIMtech Green Energy",
    description: site.description,
    images: ["/images/hero-home.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body
        className={`${dmSans.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        <JsonLd />
        <HashScroll />
        {children}
      </body>
    </html>
  );
}

export const site = {
  name: "CIMtech Green Energy",
  shortName: "CIMtech",
  description:
    "Advanced manufacturing company Canada — AS9100D machine shop for 5-axis CNC, aerospace, defence, hydrogen and electrolyzer components. Vancouver.",
  tagline: "Engineering Cleaner Futures",
  est: "2005",
  location: "Vancouver, Canada",
  coords: "49.2827°N 123.1207°W",
  email: "info@cimtech.green",
  phone: "+1 (604) 575-8853",
  phoneHref: "tel:+16045758853",
  hours: "Monday – Friday, 8:30 AM – 5:00 PM PT",
  response: "RESPONDING WITHIN 24H",
  url: "https://www.cimtechgreenenergy.com",
  risePowerUrl: "https://www.risepower.com/",
  drPaulUrl: "https://www.drpaulghotra.com/",
  social: {
    facebook: "https://www.facebook.com/CIMtechGreenEnergy",
    linkedin: "https://www.linkedin.com/company/cimtechgreenenergy",
    instagram: "https://www.instagram.com/cimtechgreenenergy",
    x: "https://x.com/CIMtechGreen",
  },
  addresses: {
    canada: {
      label: "Canada — Headquarters",
      lines: ["Vancouver, BC, Canada"],
      mapsHref:
        "https://www.google.com/maps/search/?api=1&query=CIMtech+Green+Energy+Vancouver+BC+Canada",
    },
    usa: {
      label: "USA — Warehouse",
      lines: [
        // "1755 Grant Avenue",
        "Blaine, WA 98230",
        "United States",
      ],
      mapsHref:
        "https://www.google.com/maps/search/?api=1&query=Blaine+WA+98230+United+States",
    },
  },
  certifications: ["ISO 9001:2015", "AS9100D · AEROSPACE", "Controlled Goods Program"],
  /** Priority SEO keywords mapped across the site. */
  seoKeywords: [
    "Advanced manufacturing company Canada",
    "5-axis CNC machining company in Canada",
    "AS9100D certified machine shop in Canada",
    "Contract manufacturer for aerospace components",
    "Hydrogen component manufacturing company",
    "Electrolyzer component manufacturer",
    "Prototype to production manufacturing partner",
    "Low-volume precision manufacturing company",
    "Engineering and manufacturing partner for startups",
    "NPI and prototype manufacturing service",
    "Defence manufacturing company",
    "CIMtech Green Energy",
    "precision CNC machining Vancouver",
    "fuel cell manufacturing Canada",
  ],
  tickerItems: [
    "RUNTIME: 21Y",
    "49.2827°N 123.1207°W",
    "STATUS: OPERATIONAL",
    "ISO 9001:2015",
    "AS9100D · AEROSPACE",
    "NPI IN 10 WORKING DAYS",
    "EST. 2005",
    "VANCOUVER / CANADA",
  ],
  footerTagline:
    "Canada's advanced manufacturing partner for aerospace, defence, hydrogen, and electrolyzer components — from prototype to production.",
  copyright: "© 2005 CIMtech Green Energy. All rights reserved.",
  footerCenter: "Innovation Today. A Cleaner Tomorrow.",
  footerRight: "Designed for a More Sustainable World.",
  footerMapLabel: "Global Solutions for a Cleaner Tomorrow",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Capabilities",
    href: "/capabilities",
    children: [
      {
        label: "Six manufacturing disciplines",
        href: "/capabilities#processes",
      },
      {
        label: "Facility specifications",
        href: "/capabilities#facility",
      },
      {
        label: "Engineering real impact",
        href: "/capabilities#impact",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Defence & Military", href: "/industries#defense" },
      { label: "Commercial & Industrial", href: "/industries#commercial" },
      { label: "Consumer Products", href: "/industries#consumer" },
      { label: "Clean Energy", href: "/industries#clean-energy" },
    ],
  },
  {
    label: "Solutions",
    href: "/services",
  },
  { label: "Products", href: "/what-we-build" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Insights", href: "/resources#insights" },
      { label: "Case Studies", href: "/resources#case-studies" },
      { label: "Certifications", href: "/resources#certifications" },
      { label: "Capability Briefs", href: "/resources#capability-briefs" },
      { label: "Newsletter", href: "/newsletter" },
    ],
  },
  { label: "Careers", href: "/contact" },
] as const;

function navSectionChildren(label: (typeof nav)[number]["label"]) {
  const item = nav.find((entry) => entry.label === label);
  return item && "children" in item && item.children ? item.children : [];
}

/** Footer columns share the same labels/hrefs as the header navbar. */
export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/what-we-build" },
    { label: "Solutions", href: "/services" },
    { label: "Careers", href: "/contact" },
    { label: "Contact Us", href: "/contact" },
    { label: "Request a Quote", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  capabilities: navSectionChildren("Capabilities"),
  industries: navSectionChildren("Industries"),
  resources: navSectionChildren("Resources"),
} as const;

export const stats = [
  { label: "Years Experience", value: 20, suffix: "+" },
  { label: "Devices Delivered", value: 60000, suffix: "+", format: "comma" as const },
  { label: "Industries Served", value: 4, suffix: "" },
  { label: "Sq Ft Facility", value: 20000, suffix: "", format: "comma" as const },
];

export const trustedBy = ["BMW", "Mercedes-Benz", "Ballard Power Systems"];

export const portfolio = [
  {
    id: "001",
    sector: "AEROSPACE",
    title: "Aerospace Assembly",
    image: "/images/portfolio-aerospace.png",
  },
  {
    id: "002",
    sector: "HYDROGEN FUEL CELL",
    title: "Hydrogen Fuel Cell Stack",
    image: "/images/portfolio-fuel-cell.png",
  },
  {
    id: "003",
    sector: "ELECTROLYSERS",
    title: "Electrolyser Assembly",
    image: "/images/portfolio-electrolyser.png",
  },
  {
    id: "004",
    sector: "ELECTRONICS",
    title: "Electronics Assembly",
    image: "/images/portfolio-electronics.png",
  },
  {
    id: "005",
    sector: "MARINE",
    title: "Marine Assembly",
    image: "/images/portfolio-marine.png",
  },
  {
    id: "006",
    sector: "MINING",
    title: "Mining Assembly",
    image: "/images/portfolio-mining.png",
  },
];

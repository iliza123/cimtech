import { site } from "@/content/site";

export const homeContent = {
  hero: {
    eyebrow: "ADVANCED MANUFACTURING COMPANY CANADA",
    headlineLead: "ENGINEERING",
    headlineAccent: "CLEANER FUTURES.",
    headlineLine2: "MANUFACTURING GLOBAL IMPACT.",
    body: "CIMtech Green Energy is an advanced manufacturing company in Canada and an AS9100D certified machine shop — your prototype to production manufacturing partner for hydrogen, electrolyzer, aerospace, and defence programs.",
    primaryCta: { label: "Explore Our Capabilities", href: "/capabilities" },
    secondaryCta: { label: "About Us", href: "/about" },
    image: "/images/hero-home.png",
    // Calm homepage clip: short early segment (see HERO_VIDEO_HOME in lib/video.ts).
    // Override base asset with NEXT_PUBLIC_HERO_VIDEO_URL if needed.
    video:
      process.env.NEXT_PUBLIC_HERO_VIDEO_URL ||
      "https://res.cloudinary.com/xr6jyxtv/video/upload/f_mp4,q_auto/cnc-machining-hero.mp4",
  },
  heroStats: [
    {
      icon: "gear" as const,
      title: "20+ YEARS",
      subtitle: "Engineering Excellence",
    },
    {
      icon: "units" as const,
      title: "70,000+ UNITS DELIVERED",
      subtitle: "Powering Global Industries",
    },
    {
      icon: "globe" as const,
      title: "GLOBAL MANUFACTURING",
      subtitle: "Scalable Solutions Worldwide",
    },
    {
      icon: "shield" as const,
      title: "98%+ FIRST PASS YIELD",
      subtitle: "Commitment to Quality",
    },
    {
      icon: "leaf" as const,
      title: "A SUSTAINABLE TOMORROW",
      subtitle: "Clean Energy for Future Generations",
    },
  ],
  provenImpact: {
    eyebrow: "Real Solutions. Measurable Impact.",
    title: "Proven Impact.",
    titleAccent: "Trusted Results.",
    body: "Delivering advanced manufacturing and defence manufacturing solutions that power aerospace, hydrogen, and a cleaner, more sustainable world.",
    footer: "A Cleaner Tomorrow Is A Stronger Tomorrow",
    image: "/images/proven-impact.png",
    imageAlt:
      "CIMtech Green Energy engineer reviewing hydrogen systems on a tablet in a clean energy facility",
    stats: [
      {
        icon: "calendar" as const,
        value: "20+",
        label: "Years",
        detail: "In Green Energy & Manufacturing Excellence",
      },
      {
        icon: "cube" as const,
        value: "70,000+",
        label: "Fuel Cell Devices Launched",
        detail: "Powering Global Industries",
      },
      {
        icon: "value" as const,
        value: "$5M – $50M",
        label: "Potential Customer Value / Impact",
        detail: "Creating a Cleaner, Stronger Tomorrow",
      },
      {
        icon: "shield" as const,
        value: "98%+",
        label: "First Pass Yield",
        detail: "Commitment to Quality and Precision",
      },
      {
        icon: "globe" as const,
        value: "Global",
        label: "Client Base",
        detail: "Trusted by Industry Leaders Worldwide",
      },
    ],
  },
  industries: {
    eyebrow: "Industries We Serve",
    title: "Built for Your Industry",
    body: "The same engineering rigor and manufacturing depth, tailored to your sector.",
  },
  capabilities: {
    eyebrow: "Advanced Manufacturing Capabilities",
    titleOur: "Our",
    titleAccent: "Capabilities",
    body: "From concept to global production, CIMtech Green Energy is a low-volume precision manufacturing company delivering 5-axis CNC machining and engineering partnership for startups and OEMs across clean energy and high-performance industries.",
    cta: { label: "Explore All Capabilities", href: "/capabilities" },
    cards: [
      {
        id: "engineering",
        title: "Engineering Development",
        body: "Engineering and manufacturing partner for startups and OEMs — from concept to detailed design.",
        href: "/services#engineering",
        icon: "gear" as const,
        image: "/images/capabilities/engineering-development.png",
        imageAlt: "CIMtech Green Energy engineer reviewing 3D CAD models on dual monitors",
      },
      {
        id: "npi",
        title: "NPI & Prototype Development",
        body: "NPI and prototype manufacturing service with rapid turnaround and precision.",
        href: "/services#npi-prototype",
        icon: "cube" as const,
        image: "/images/capabilities/npi-prototype.png",
        imageAlt: "CNC machine precision milling a metal component",
      },
      {
        id: "manufacturing",
        title: "Precision Manufacturing",
        body: "5-axis CNC machining, fabrication, injection molding, 3D printing and assembly in Canada.",
        href: "/capabilities",
        icon: "factory" as const,
        image: "/images/capabilities/precision-manufacturing.png",
        imageAlt: "CIMtech Green Energy technician on a modern manufacturing factory floor",
      },
      {
        id: "fuel-cell",
        title: "Fuel Cell Components & Assemblies",
        body: "Hydrogen component manufacturing company and electrolyzer component manufacturer for clean energy OEMs.",
        href: "/industries#clean-energy",
        icon: "battery" as const,
        image: "/images/capabilities/fuel-cell-assemblies.png",
        imageAlt: "High-voltage fuel cell and power assembly with cooling and cabling",
      },
      {
        id: "ai-power",
        title: "AI Data Backup Power Systems",
        body: "Reliable, scalable and clean power for critical AI and data infrastructure.",
        href: "/what-we-build",
        icon: "server" as const,
        image: "/images/capabilities/ai-backup-power.png",
        imageAlt: "CIMtech Green Energy server racks in a data center",
      },
      {
        id: "supply-chain",
        title: "Global Scaling & Supply Chain",
        body: "End-to-end support from pilot builds to global volume production.",
        href: "/services#repeat",
        icon: "globe" as const,
        image: "/images/capabilities/global-supply-chain.png",
        imageAlt: "CIMtech Green Energy shipping container at a global logistics terminal",
      },
    ],
  },
  trustedBy: {
    eyebrow: "Global Partnerships. Real Progress.",
    title: "Trusted by",
    titleAccent: "Industry Leaders.",
    body: "We are proud to collaborate with world-leading companies across industries to deliver advanced manufacturing and clean energy solutions.",
    partners: [
      {
        name: "Amazon",
        logo: "/images/logos/partners/amazon.svg",
        width: 120,
        height: 36,
      },
      {
        name: "Walmart",
        logo: "/images/logos/partners/walmart.svg",
        width: 150,
        height: 36,
      },
      {
        name: "FedEx",
        logo: "/images/logos/partners/fedex.svg",
        width: 110,
        height: 32,
      },
      {
        name: "BMW",
        logo: "/images/logos/partners/bmw.svg",
        width: 48,
        height: 48,
      },
      {
        name: "Mercedes-Benz",
        logo: "/images/logos/partners/mercedes.svg",
        width: 48,
        height: 48,
      },
      {
        name: "Ballard Power",
        logo: "/images/logos/partners/ballard.svg",
        width: 190,
        height: 29,
      },
    ],
  },
  leadership: {
    eyebrow: "Vision. Experience. Impact.",
    title: "Leadership That",
    titleAccent: "Drives Innovation.",
    body: "Dr. Paul Ghotra is a globally recognized leader in clean energy, advanced manufacturing and hydrogen technologies. With decades of experience in engineering, innovation and business leadership, he is driving CIMtech Green Energy's mission to deliver scalable clean energy solutions for a more sustainable world.",
    quote:
      "Clean energy is not just a possibility — it is a responsibility. Together we can build a cleaner, stronger and more sustainable tomorrow.",
    name: "Dr. Paul Ghotra",
    role: "CEO & Founder",
    company: "CIMtech Green Energy",
    portrait: "/images/paul-ghotra.jpg",
    portraitAlt: "Dr. Paul Ghotra, CEO and Founder of CIMtech Green Energy",
    primaryCta: { label: "Meet Dr. Paul Ghotra", href: "/about" },
    secondaryCta: {
      label: "Visit Dr. Paul's Website",
      href: site.drPaulUrl,
    },
    publications: {
      eyebrow: "Publications",
      title: "Books & Magazines",
      tagline: "Ideas for a cleaner tomorrow.",
      cta: { label: "Explore", href: `${site.drPaulUrl}books/` },
      image: "/images/energy-unlock-power-of-water.jpg",
      imageAlt:
        "ENERGY — Unlock The Power Of Water by Dr. Paul Ghotra, full book cover",
    },
    pillars: [
      { icon: "bulb" as const, label: "Technology Innovation" },
      { icon: "people" as const, label: "Global Leadership" },
      { icon: "leaf" as const, label: "Sustainable Impact" },
      { icon: "chart" as const, label: "Industry Expertise" },
    ],
  },
  riseMission: {
    eyebrow: "Strategic Partnership",
    title: "Manufacturing Partner for",
    titleAccent: "Rise Mission Power",
    body1:
      "CIMtech Green Energy is the exclusive engineering and manufacturing partner for Rise Mission Power products, including Plug & Play Hydrogen Cartridges, Portable Power Generators, and Power Cubes.",
    body2:
      "Together, we are delivering world-class portable clean energy solutions for defence, commercial, and consumer applications worldwide — from prototype to production.",
    cta: {
      label: "Explore Rise Mission Power",
      href: site.risePowerUrl,
    },
    image: "/images/rise-mission-drone-hq.png",
    imageAlt:
      "Military drone powered by Rise Mission Power in a field operation",
    pillars: [
      {
        icon: "perform" as const,
        title: "Engineered to Perform",
        body: "Precision manufacturing for next-generation power",
      },
      {
        icon: "scale" as const,
        title: "Built to Scale",
        body: "From prototype to global production",
      },
      {
        icon: "clean" as const,
        title: "Clean Energy for a Stronger Tomorrow",
        body: "Innovative solutions for a more sustainable world",
      },
      {
        icon: "commit" as const,
        title: "A Shared Commitment",
        body: "Engineering a cleaner, brighter future together",
      },
    ],
  },
  rise: {
    eyebrow: "+ Our Clean Energy Brand",
    title: "Rise Mission Power",
    body: "We didn't just manufacture clean energy products — we built the brand. Rise Mission Power is CIMtech Green Energy's dedicated clean energy division, delivering fuel cell stack units, electrolyzer components, and hydrogen power systems to the global market.",
    cta: { label: "Visit Rise Mission Power", href: site.risePowerUrl },
  },
  contactCta: {
    eyebrow: "A Cleaner Tomorrow Is Within Reach",
    titleBefore: "Let's Build a",
    titleAccent: "Cleaner Future,",
    titleAfter: "Together.",
    body: "Partner with CIMtech Green Energy — Canada's advanced manufacturing company for aerospace, defence, hydrogen, and electrolyzer components.",
    cta: { label: "Contact Us Today", href: "/contact" },
    image: "/images/contact-cta-building.png",
    imageAlt:
      "CIMtech Green Energy headquarters building with company branding",
    chips: ["People", "Technology", "A Cleaner Tomorrow"],
    contacts: [
      {
        icon: "phone" as const,
        label: "Phone",
        value: "+1 (604) 575-8853",
        href: "tel:+16045758853",
      },
      {
        icon: "email" as const,
        label: "Email",
        value: "info@cimtech.green",
        href: "mailto:info@cimtech.green",
      },
      {
        icon: "location" as const,
        label: "Location",
        value: "Vancouver, Canada",
        href: site.addresses.canada.mapsHref,
      },
    ],
  },
  work: {
    eyebrow: "Our Work",
  },
};

export const industriesHome = [
  {
    number: "01",
    title: "Defence & Military",
    body: "A defence manufacturing company for mil-spec components, ruggedized assemblies, and controlled-goods programs with full traceability.",
    href: "/industries#defense",
  },
  {
    number: "02",
    title: "Commercial & Industrial",
    body: "Contract manufacturer for aerospace components and industrial OEMs — production scaling and supply chain reliability.",
    href: "/industries#commercial",
  },
  {
    number: "03",
    title: "Consumer Products",
    body: "Engineering and manufacturing partner for startups — rapid NPI and prototype to production manufacturing.",
    href: "/industries#consumer",
  },
  {
    number: "04",
    title: "Clean Energy",
    body: "Hydrogen component manufacturing company and electrolyzer component manufacturer. Home of Rise Mission Power.",
    href: "/industries#clean-energy",
  },
];

export const capabilitiesHome = [
  {
    id: "cnc",
    number: "01",
    title: "Precision CNC Machining",
    body: "5-axis CNC machining company in Canada — CNC turning, grinding, and die & mold manufacturing with 4th & 5th axis capabilities for intricate shapes across metals, engineered plastics, and G10 / G7 composites.",
  },
  {
    id: "injection",
    number: "02",
    title: "Injection Molding",
    body: "As a low-volume precision manufacturing company, we also deliver high-volume injection molding for plastic parts — precision, repeatability, and efficiency across prototyping and production.",
  },
  {
    id: "fabrication",
    number: "03",
    title: "Fabrication & Welding",
    body: "Laser cutting, waterjet cutting, sheet metal fabrication, and various welding techniques including MIG, TIG, and resistance welding.",
  },
  {
    id: "3d-printing",
    number: "04",
    title: "3D Printing",
    body: "FDM, SLA, and Metal 3D printing for rapid prototyping and production of complex geometries with exceptional precision.",
  },
  {
    id: "assembly",
    number: "05",
    title: "Assembly & Integration",
    body: "Soup-to-nuts assembly: heat staking, autoclaving, hydraulic press, and full multi-component integration. You ship complete, tested units — not parts in a box.",
  },
  {
    id: "qa",
    number: "06",
    title: "Quality Assurance",
    body: "CMM inspection, ISO 9001 and AS9100D certified machine shop in Canada, Controlled Goods Program compliant. Rigorous quality management throughout production.",
  },
];

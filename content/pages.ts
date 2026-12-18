import { site } from "@/content/site";

export const whatWeBuildContent = {
  eyebrow: "/ WHAT WE BUILD",
  label: "+ PORTFOLIO",
  title: "From prototype to production.",
  body: "Hydrogen component manufacturing company and electrolyzer component manufacturer — aerospace assemblies and low-volume precision manufacturing across four industries.",
  pillars: [
    {
      number: "01",
      title: "Precision Components",
      body: "CNC-machined parts with tight tolerances and complex geometries. From defence housings requiring full traceability to consumer device internals demanding surface-finish perfection — multi-axis machining with 4th and 5th axis capabilities delivers micro-millimeter precision on every part, across metals, engineered plastics, and G10 / G7 composites.",
    },
    {
      number: "02",
      title: "Full Assemblies",
      body: "Multi-component system integration from sub-assembly to complete product. We handle heat staking, autoclaving, hydraulic press operations, and full system integration. Our turnkey assembly services mean you get tested, production-ready units — not just parts.",
    },
    {
      number: "03",
      title: "Prototypes & NPI",
      body: "NPI and prototype manufacturing service — rapid first articles and NPI runs in as few as 10 working days. Our in-house 3D printing (FDM, SLA, Metal), CNC machining, and injection molding capabilities enable fast iteration. DFM feedback loops catch manufacturing issues before they become production problems.",
    },
    {
      number: "04",
      title: "Production at Scale",
      body: "Prototype to production manufacturing partner with consistent quality at volume. Over 60,000 devices shipped. Our zero-inventory programs, ERP-driven scheduling, and lean manufacturing processes keep your supply chain reliable and your costs predictable.",
    },
  ],
  galleryTitle: "Our work.",
  rise: {
    title: "Rise Mission Power: Our Clean Energy Brand",
    body: "We didn't just manufacture clean energy products — we built the brand. Rise Mission Power is CIMtech Green Energy's dedicated clean energy division — a hydrogen component manufacturing company and electrolyzer component manufacturer delivering fuel cell stacks and hydrogen power systems to the global market.",
    cta: { label: "Visit Rise Mission Power", href: site.risePowerUrl },
  },
  cta: {
    title: "Ready to build something?",
    label: "Start a project",
    href: "/contact",
  },
};

export const resourcesContent = {
  eyebrow: "/ RESOURCES",
  label: "+ ENGINEERING NOTES",
  title: "Insights, certifications, and case studies.",
  body: "Two decades as an advanced manufacturing company in Canada — across defence, aerospace, commercial, consumer, and clean energy — packaged as engineering notes, sector case studies, and the documentation behind the work.",
  notes: {
    eyebrow: "+ Insights",
    titleLead: "Engineering perspectives",
    titleAccent: "from the shop floor.",
    body: "Real-world insights, technical knowledge, and manufacturing expertise from the people who build what's next.",
    cta: { label: "View All Insights", href: "/resources" },
    items: [
      {
        number: "01",
        category: "Engineering Note",
        readTime: "6 Min Read",
        title: "Why DFM Matters Before You Tool",
        body: "Design-for-manufacturing reviews catch the issues that quietly inflate unit cost — wall thickness, draft angles, secondary ops. We walk through the early-stage decisions that compound across volume.",
        image: "/images/resources-insight-01.png",
        href: "/resources",
      },
      {
        number: "02",
        category: "Process",
        readTime: "8 Min Read",
        title: "From Prototype to 60,000 Units",
        body: "How we scale a single first-article into repeat-manufacturing runs without rebuilding the supply chain — zero-inventory programs, ERP scheduling, and the lean processes that hold quality at volume.",
        image: "/images/resources-insight-02.png",
        href: "/resources",
      },
      {
        number: "03",
        category: "Clean Energy",
        readTime: "7 Min Read",
        title: "Manufacturing for the Hydrogen Economy",
        body: "What we have learned shipping 60,000+ fuel cell devices globally — membrane handling, G10/G7 composite end plates, autoclave bonding, and the assembly tolerances that define stack performance.",
        image: "/images/resources-insight-03.png",
        href: "/resources",
      },
    ],
  },
  caseStudies: {
    eyebrow: "+ Case Studies",
    titleLead: "How partners move from",
    titleAccent: "prototype to production.",
    body: "Real-world partnerships. Measurable outcomes. See how we help innovative companies bring their ideas to life at scale.",
    cta: { label: "View All Case Studies", href: "/resources" },
    items: [
      {
        sector: "Clean Energy",
        title: "Rise Mission Power: Building a Brand, Not Just a Product Line",
        body: "Launched and scaled an entire clean-energy sub-brand under CIMtech Green Energy — fuel cell stacks, electrolyzer components, and hydrogen power systems shipping to global OEMs.",
        image: "/images/resources-case-01.png",
        href: "/resources",
      },
      {
        sector: "Commercial & Industrial",
        title: "OEM Volume with Zero-Inventory Operations",
        body: "ERP-driven scheduling, repeat manufacturing, and supply-chain partnership — keeping commercial OEM clients on-time at volume while protecting unit cost.",
        image: "/images/resources-case-02.png",
        href: "/resources",
      },
      {
        sector: "Defence & Military",
        title: "AS9100D + Controlled Goods, End to End",
        body: "Mil-spec components and ruggedized assemblies under full traceability, controlled facility access, and the documentation rigor defense programs require.",
        image: "/images/resources-case-03.png",
        imageClassName: "object-cover object-[center_62%]",
        href: "/resources",
      },
    ],
  },
  certifications: {
    eyebrow: "+ Certifications",
    titleLead: "Audited, accredited,",
    titleAccent: "traceable.",
    body: "Global standards. Real-world performance. Our certifications reflect our commitment to quality, security, and continuous improvement.",
    cta: { label: "View All Certifications", href: "/resources" },
    items: [
      {
        number: "01",
        code: "ISO 9001",
        badge: "ISO 9001",
        title: "Quality Management",
        body: "Rigorous QMS governing every stage of design, manufacturing, inspection, and customer delivery.",
        image: "/images/resources-cert-01.jpg",
        href: "/resources",
      },
      {
        number: "02",
        code: "AS9100D",
        badge: "AS9100D",
        title: "Aerospace & Defence",
        body: "AS9100D certified machine shop in Canada — aerospace-grade quality for mil-spec and aerospace contract manufacturing.",
        image: "/images/resources-cert-02.png",
        href: "/resources",
      },
      {
        number: "03",
        code: "CGP",
        badge: "CGP Controlled Goods Program",
        title: "Controlled Goods Program",
        body: "Canadian compliance program for safeguarding controlled goods, technologies, and program data.",
        image: "/images/resources-cert-03.png",
        href: "/resources",
      },
    ],
  },
  briefs: {
    eyebrow: "+ Capability Briefs",
    titleLead: "The full capability set,",
    titleAccent: "in one place.",
    body: "5-axis CNC machining company in Canada — injection molding, fabrication and welding, additive manufacturing, full assembly and integration, and CMM-laser quality. Six disciplines under one roof, serving four industry verticals.",
    cta: { label: "View Capabilities", href: "/capabilities" },
    items: [
      {
        number: "01",
        title: "Precision CNC Machining",
        image: "/images/resources-brief-01.png",
        href: "/capabilities#cnc",
      },
      {
        number: "02",
        title: "Injection Molding",
        image: "/images/resources-brief-02.png",
        href: "/capabilities#injection",
      },
      {
        number: "03",
        title: "Fabrication & Welding",
        image: "/images/resources-brief-03.png",
        href: "/capabilities#fabrication",
      },
      {
        number: "04",
        title: "3D Printing",
        image: "/images/resources-brief-04.png",
        href: "/capabilities#3d-printing",
      },
      {
        number: "05",
        title: "Assembly & Integration",
        image: "/images/resources-brief-05.png",
        href: "/capabilities#assembly",
      },
      {
        number: "06",
        title: "Quality Assurance",
        image: "/images/resources-brief-06.png",
        href: "/capabilities#qa",
      },
    ],
  },
};

export const contactContent = {
  eyebrow: "GET IN TOUCH",
  title: "Open a line.",
  headlineLead: "OPEN A",
  headlineAccent: "LINE.",
  headlineLine2: "LET'S BUILD WHAT'S NEXT.",
  body: "Have a question about 5-axis CNC, aerospace or defence manufacturing, hydrogen components, or NPI services? Need a quote? Complete the form and we will respond within 24 hours.",
  primaryCta: { label: "View capabilities", href: "/capabilities" },
  secondaryCta: { label: "About us", href: "/about" },
  image: "/images/contact-hero.png",
  imageAlt:
    "CIMtech Green Energy operator at a CNC milling machine on the manufacturing floor",
  reachEyebrow: "RESPONDING WITHIN 24H",
  reachTitleLead: "OPEN A LINE WITH",
  reachTitleAccent: "CIMTECH.",
  reachBody:
    "Contact Canada's advanced manufacturing company for CNC machining, aerospace contract manufacturing, hydrogen and electrolyzer components, or prototype-to-production partnership. We respond within 24 hours.",
  formNote:
    "Attach CAD files, 3D models (STEP, IGES, STL), PDFs, and supporting briefs. Up to 10 MB total — email larger files directly to info@cimtech.green.",
};

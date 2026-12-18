/**
 * Long-form editorial articles published under /newsletter/<slug>.
 * Content mirrors the supplied editorial PDFs; blocks map 1:1 to the
 * renderer in components/NewsletterArticle.tsx.
 */

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "callout"; title: string; body: string }
  | { type: "list"; items: readonly { lead: string; text: string }[] }
  | {
      type: "table";
      columns: readonly [string, string];
      rows: readonly (readonly [string, string])[];
    };

/** A run of cover title text; `tone` picks one of the masthead accents. */
export type CoverSegment = { text: string; tone?: "accent" | "accentAlt" };

/** The masthead reproduces the PDF cover: stacked lines of coloured runs. */
export type ArticleCover = {
  lines: readonly (readonly CoverSegment[])[];
  subtitle: string;
  standfirst: string;
};

export type Article = {
  slug: string;
  eyebrow: string;
  cover: ArticleCover;
  /** Flat title for <title>, OG tags and card listings. */
  title: string;
  subtitle: string;
  standfirst: string;
  /** ISO date for metadata. */
  date: string;
  displayDate: string;
  readTime: string;
  description: string;
  hero: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  body: readonly ArticleBlock[];
  footerNote: string;
};

export const articles: readonly Article[] = [
  {
    slug: "from-innovation-to-industrialization",
    eyebrow: "Editorial Series",
    cover: {
      lines: [
        [{ text: "FROM" }],
        [{ text: "INNOVATION", tone: "accent" }, { text: " TO" }],
        [{ text: "INDUSTRIALIZATION", tone: "accentAlt" }, { text: ":" }],
      ],
      subtitle: "WHY GREAT TECHNOLOGY NEEDS GREAT MANUFACTURING",
      standfirst:
        "The journey from an exciting idea to a reliable commercial product depends on decisions made long before the first production run.",
    },
    title:
      "From Innovation to Industrialization: Why Great Technology Needs Great Manufacturing",
    subtitle: "Why great technology needs great manufacturing",
    standfirst:
      "The journey from an exciting idea to a reliable commercial product depends on decisions made long before the first production run.",
    date: "2026-12-12",
    displayDate: "December 12, 2026",
    readTime: "8 min read",
    description:
      "Why commercialization depends on repeatability: design for manufacturing, manufacturing readiness, integrated engineering, and what hydrogen programs demand from production.",
    hero: {
      src: "/images/newsletter/articles/innovation-to-industrialization.jpg",
      alt: "CIMtech Green Energy operator at the control panel of a 5-axis CNC machining centre",
      width: 828,
      height: 1105,
    },
    body: [
      {
        type: "paragraph",
        text: "Many technologies prove their value in a controlled demonstration. Far fewer remain dependable when exposed to variation in materials, operators, environments and operating conditions. A proof of concept that works once is an important milestone, but it is not yet a product. Commercialization depends on repeatability. It requires disciplined engineering decisions, clear evidence and manufacturing thinking introduced early, rather than added at the end when the design is already difficult to change.",
      },

      { type: "heading", text: "The Prototype Is Only the Beginning" },
      {
        type: "paragraph",
        text: "A prototype answers an important question: is the idea technically possible? Industrialisation asks a harder one: can the same result be achieved consistently, by different people, with controlled inputs and a process that can be understood and improved? That shift brings practical considerations into focus. Tolerances must be defined and maintained. Materials must be procured reliably. Assemblies must be straightforward enough to build without fragile workarounds. Documentation must communicate intent clearly, while traceability must connect each build to the parts, processes and decisions behind it.",
      },
      {
        type: "paragraph",
        text: "A successful prototype can conceal difficult-to-source materials, delicate assembly steps or a tolerance scheme that cannot be sustained at scale. None of these issues necessarily invalidate the original idea. They do show why manufacturing cannot be treated as a final handoff. The earlier these constraints are understood, the more options remain for solving them.",
      },

      { type: "heading", text: "Designing for Manufacturing from Day One" },
      {
        type: "paragraph",
        text: "Design for manufacturing, or DFM, begins while the product is still being shaped. Engineers consider tolerance stack-ups, material choice, machining accessibility, injection molding requirements, fasteners, joining methods and the sequence in which an assembly will be built. These decisions are part of design quality, not paperwork that follows it. Each choice carries consequences beyond the drawing. It can influence yield, inspection effort, serviceability, cost and schedule. A part that is technically elegant may be difficult to hold, inspect or replace. A joining method that works in a prototype may introduce unnecessary variation in a repeatable build.",
      },
      {
        type: "table",
        columns: ["Design focus", "Practical question"],
        rows: [
          ["Tolerance stack-ups", "Can variation remain within functional limits?"],
          [
            "Materials and processes",
            "Can inputs be sourced consistently and processed accessibly?",
          ],
          [
            "Joining and assembly",
            "Can the build sequence be repeated and inspected?",
          ],
          ["Serviceability", "Can faults be found, corrected and documented?"],
        ],
      },
      {
        type: "paragraph",
        text: "The strongest DFM work is collaborative. It brings design, production, quality, supply chain and service perspectives into the same conversation, so trade-offs are visible while they can still be changed. DFM is not a late-stage compliance check. It is a shared design discipline.",
      },

      { type: "heading", text: "Why Manufacturing Readiness Matters" },
      {
        type: "paragraph",
        text: "Manufacturing readiness creates a controlled path from engineering intent to a product that can be built and tested consistently. That path depends on more than a finished design. It includes quality systems, process documentation, inspection planning, configuration control, supplier resilience and clear acceptance criteria. When these elements are defined, a team can distinguish an intentional design change from an unexplained variation. It can identify what must be checked, record what was built and use evidence from each build to improve the next one. The result is not bureaucracy for its own sake. It is a clearer basis for making technical decisions.",
      },
      {
        type: "callout",
        title: "Manufacturing readiness",
        body: "It is the bridge between engineering intent and a controlled, repeatable build process.",
      },
      {
        type: "paragraph",
        text: "Readiness also makes uncertainty more visible. A supplier dependency, an incomplete work instruction or an ambiguous acceptance criterion can be addressed before it becomes a production disruption. This disciplined preparation supports learning without confusing experimentation with release.",
      },

      {
        type: "heading",
        text: "The Value of Integrated Engineering and Manufacturing",
      },
      {
        type: "paragraph",
        text: "Close coordination between R&D, production, quality, supply chain and test teams improves the quality of decisions. It creates feedback loops in which manufacturability concerns reach the people who can change the design, while test results return to the teams responsible for materials, processes and requirements. That coordination is most useful when it is built into everyday work rather than reserved for formal reviews.",
      },
      { type: "paragraph", text: "Practical mechanisms include:" },
      {
        type: "list",
        items: [
          {
            lead: "Manufacturability reviews",
            text: " that examine parts, processes and assembly sequences together.",
          },
          {
            lead: "Build records",
            text: " that capture what happened, not only what was intended to happen.",
          },
          {
            lead: "Disciplined change management",
            text: " that preserves configuration clarity as the product evolves.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "When test results are treated as shared learning, iterations become more controlled. A failed build or unexpected result can reveal a design assumption, a process weakness or a measurement gap. Integration does not guarantee that every decision will be correct. It makes the reasoning behind decisions more visible, timely and useful.",
      },

      { type: "heading", text: "Hydrogen Technologies Raise the Stakes" },
      {
        type: "paragraph",
        text: "Hydrogen-related products bring additional manufacturing and validation considerations because small variations can matter across the full system. Sealing strategy, leak testing, material compatibility, thermal conditions and pressure-related behaviour all need to be considered alongside the intended function of the product. These requirements affect how components are selected, joined, inspected and tested. A design that performs in a controlled laboratory setup may require further evidence across realistic operating conditions, including start-up, shut-down, thermal changes and repeated use. The goal is not simply to demonstrate a peak result. It is to understand whether the product behaves predictably within the conditions it is meant to face.",
      },
      {
        type: "paragraph",
        text: "That is why manufacturing consistency is part of technical credibility in hydrogen. Repeatable processes support meaningful test results, while clear records make it possible to understand differences between builds. Validation is strongest when engineering assumptions, production methods and real-world use are considered together.",
      },

      { type: "heading", text: "Canada’s Opportunity to Turn Ideas into Industry" },
      {
        type: "paragraph",
        text: "Canada has an opportunity to connect research, engineering development, advanced manufacturing, supply chains and commercialisation more deliberately. Strong ideas can move further when the pathway from laboratory learning to a dependable product is designed as a connected system rather than a series of isolated handoffs.",
      },
      {
        type: "paragraph",
        text: "That pathway requires manufacturing capacity as well as technical ambition. It includes capable suppliers, practical production knowledge, testing infrastructure, documentation habits and teams that can support a product after development. Building these capabilities takes time, but it also creates a foundation for learning that is difficult to develop through prototypes alone.",
      },
      {
        type: "paragraph",
        text: "CIMtech Green Energy is a Canadian engineering development and advanced manufacturing company supporting product development, industrialisation and commercialisation across hydrogen, aerospace and other technically demanding sectors. The broader opportunity is to make this kind of connection more routine, so promising technologies can become dependable products made and supported in Canada.",
      },

      { type: "heading", text: "From Potential to Product" },
      {
        type: "paragraph",
        text: "The journey from innovation to industry is shaped by decisions that are easy to overlook: how a part will be sourced, how an assembly will be inspected, how a change will be recorded and how performance will be demonstrated over time. Bringing those questions forward helps teams protect the original intent while making the product more repeatable, serviceable and trustworthy. The next step is not to choose between invention and manufacturing. It is to treat them as connected parts of the same engineering task. Innovation succeeds when it can be built, tested, repeated and trusted.",
      },
    ],
    footerNote: "CIMtech Green Energy | cimtechgreenenergy.com",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

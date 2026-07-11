export type ServiceVisualPreset =
  | "editorial"
  | "catalogue"
  | "pathways"
  | "modules";

export type ServiceLayout = "standard" | "reversed" | "light" | "dense";

export type RelatedServiceProject = {
  slug: string;
  description: string;
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  examples: string[];
  cta: string;
  purposeHeading: string;
  purposeBody: string;
  capabilities: string[];
  fitHeading: string;
  fitBody: string;
  relatedProjects: RelatedServiceProject[];
  visualPreset: ServiceVisualPreset;
  layout: ServiceLayout;
  internal?: {
    notes?: string[];
  };
};

export const services: Service[] = [
  {
    slug: "premium-websites",
    number: "01",
    title: "Premium Websites",
    description:
      "Sharp public websites for brands that need to explain the offer, build trust, and move visitors toward a clear next step.",
    detail:
      "Sharp public websites for brands and service businesses that need to explain the offer, establish trust, and make the next step obvious.",
    examples: ["Brand Sites", "Service Pages", "Landing Systems"],
    cta: "Start a Website Project",
    purposeHeading: "A stronger public presence.",
    purposeBody:
      "The website is often the first serious proof that a business can deliver. This service focuses on structure, visual direction, content hierarchy, and responsive execution so visitors understand the offer and know where to go next.",
    capabilities: [
      "Brand websites",
      "Service pages",
      "Landing systems",
      "Homepage and navigation structure",
      "Responsive page design",
      "Content hierarchy",
      "Reusable page sections",
      "Inquiry-focused calls to action",
    ],
    fitHeading: "This is the right fit when:",
    fitBody:
      "The business has a real offer, but its current site feels unclear, dated, generic, or disconnected from the quality of the work itself.",
    relatedProjects: [
      {
        slug: "embody",
        description:
          "A brand-led commerce experience balancing presentation, product discovery, and clearer customer movement.",
      },
      {
        slug: "tutorcruise",
        description:
          "A service-platform experience connecting public discovery and inquiry with a clearer path into the service.",
      },
    ],
    visualPreset: "editorial",
    layout: "standard",
  },
  {
    slug: "ecommerce-shopify",
    number: "02",
    title: "E-commerce / Shopify",
    description:
      "Commerce experiences with stronger product storytelling, clearer buying paths, and a cleaner visual standard.",
    detail:
      "Commerce experiences that give products stronger presentation, cleaner discovery, and a more direct path from interest to purchase.",
    examples: ["Shopify Sections", "Product Pages", "Conversion Systems"],
    cta: "Start an E-commerce Project",
    purposeHeading: "Brand and buying path, working together.",
    purposeBody:
      "An online store has to carry the brand while still helping customers find, understand, and act on the right product. This service focuses on the relationship between presentation, product structure, mobile shopping, and the next commerce action.",
    capabilities: [
      "Shopify storefront structure",
      "Homepage and campaign sections",
      "Collection navigation",
      "Product-page hierarchy",
      "Product storytelling",
      "Mobile shopping experience",
      "Reusable Shopify sections",
      "Conversion-aware content hierarchy",
    ],
    fitHeading: "This is the right fit when:",
    fitBody:
      "The products are strong, but the store does not yet present them clearly, guide discovery well, or feel consistent with the brand.",
    relatedProjects: [
      {
        slug: "embody",
        description:
          "An activewear storefront shaped around brand presentation, product discovery, and mobile buying paths.",
      },
      {
        slug: "tcg-platform",
        description:
          "A specialised commerce system connecting product browsing, customer inventory, and operational workflows.",
      },
    ],
    visualPreset: "catalogue",
    layout: "reversed",
  },
  {
    slug: "custom-digital-systems",
    number: "03",
    title: "Custom Digital Systems",
    description:
      "Focused digital tools, portals, and workflows that help a business operate with less manual friction.",
    detail:
      "Focused portals, workflows, and platform experiences built around how a business actually operates.",
    examples: ["Internal Tools", "Dashboards", "Workflow Apps"],
    cta: "Start a Systems Project",
    purposeHeading: "Less friction behind the public experience.",
    purposeBody:
      "Some projects need more than a public website. This service shapes the tools, flows, and system structure used to move information, customers, products, or operational work through the business.",
    capabilities: [
      "Service platforms",
      "Client or customer portals",
      "Internal tools",
      "Workflow applications",
      "Operational interfaces",
      "Product and inventory systems",
      "Guided inquiry flows",
      "Connected customer and operator journeys",
    ],
    fitHeading: "This is the right fit when:",
    fitBody:
      "The business relies on disconnected tools, repeated manual steps, or a workflow that needs to become clearer for customers, operators, or both.",
    relatedProjects: [
      {
        slug: "tutorcruise",
        description:
          "A tutoring-service platform connecting discovery, inquiry, matching, and operational handoff.",
      },
      {
        slug: "tcg-platform",
        description:
          "A specialised commerce and inventory system spanning customer actions and platform operations.",
      },
    ],
    visualPreset: "pathways",
    layout: "light",
  },
  {
    slug: "ai-workflows-product-prototypes",
    number: "04",
    title: "AI Workflows / Product Prototypes",
    description:
      "AI-assisted workflows and early product systems that turn useful ideas into something testable and usable.",
    detail:
      "AI-assisted workflows and early product systems that turn useful ideas into something testable, usable, and easier to improve.",
    examples: ["AI Workflows", "Product Systems", "Automation Tests"],
    cta: "Start a Product Project",
    purposeHeading: "Move from idea to working direction.",
    purposeBody:
      "This service is for businesses or founders who need to test a product idea, improve a repetitive workflow, or understand where AI can create practical value without adding technology for its own sake.",
    capabilities: [
      "Workflow mapping",
      "AI-assisted operator tools",
      "Product prototypes",
      "Interface and system direction",
      "Automation tests",
      "Structured prompt or agent workflows",
      "Early user-flow validation",
      "Technical feasibility exploration",
    ],
    fitHeading: "This is the right fit when:",
    fitBody:
      "There is a useful idea or repeated process, but the business needs a working direction before committing to a larger build.",
    relatedProjects: [
      {
        slug: "tutorcruise",
        description:
          "A service-platform direction turning discovery, inquiry, matching, and operator movement into one clearer system.",
      },
    ],
    visualPreset: "modules",
    layout: "dense",
    internal: {
      notes: [
        "Do not describe related work as AI-enabled unless that capability is confirmed.",
      ],
    },
  },
];

export type ProjectCategory =
  | "Websites"
  | "E-commerce"
  | "Custom Systems"
  | "AI / Automation"
  | "Product Builds"
  | "Brand / Creative";

export type ProjectPreviewImage = {
  src: string;
  alt: string;
};

export type ProjectAnimatedPreview = {
  src: string;
  poster?: string;
  label: string;
};

export type ProjectMedia = {
  kind: "image" | "video";
  src: string;
  alt: string;
  width?: number;
  height?: number;
  poster?: string;
  caption?: string;
  decorative?: boolean;
};

export type ProjectPlaceholderVariant =
  | "hero"
  | "catalogue"
  | "detail"
  | "texture"
  | "mobile";

export type ProjectVisual = {
  media?: ProjectMedia;
  placeholder: ProjectPlaceholderVariant;
};

export type ProjectShowcaseModule = {
  type: "showcase";
  id: string;
  label: string;
  visual: ProjectVisual;
};

export type ProjectGalleryModule = {
  type: "gallery";
  id: string;
  label: string;
  lead: ProjectVisual;
  supporting: [ProjectVisual, ProjectVisual];
};

export type ProjectSplitModule = {
  type: "split";
  id: string;
  label: string;
  heading: string;
  body: string;
  mediaSide: "left" | "right";
  visual: ProjectVisual;
};

export type ProjectMobileGroupModule = {
  type: "mobile-group";
  id: string;
  label: string;
  heading: string;
  body: string;
  visuals: ProjectVisual[];
};

export type ProjectJourneyModule = {
  type: "journey";
  id: string;
  label: string;
  heading: string;
  intro: string;
  steps: Array<{
    title: string;
    body: string;
  }>;
};

export type ProjectVisualModule =
  | ProjectShowcaseModule
  | ProjectGalleryModule
  | ProjectSplitModule
  | ProjectMobileGroupModule
  | ProjectJourneyModule;

export type ProjectDetail = {
  theme: {
    accent: string;
    accentSoft: string;
    foreground: string;
    softForeground?: string;
    textAccent?: string;
    placeholderPreset: "editorial" | "pathways" | "inventory";
  };
  hero: {
    label: string;
    headline: string;
    visual: ProjectShowcaseModule;
  };
  overview: {
    heading: string;
    body: string;
  };
  opportunity: {
    heading: string;
    body: string;
  };
  contribution: {
    heading: string;
    body: string;
  };
  keyFeatures: Array<{
    title: string;
    body: string;
  }>;
  keyFeaturesHeading: string;
  visualModules: ProjectVisualModule[];
  closing: {
    heading: string;
    body: string;
  };
  roleSummary: string;
  projectAreas?: string[];
  roleItems?: string[];
  year?: string;
  externalUrl?: string;
  externalLabel?: string;
  seo: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    openGraphImage?: string;
  };
};

export type ProjectInternal = {
  publicationState: "private" | "foundation" | "public";
  nameApproval: "confirmed" | "pending";
  assetApproval: "none" | "partial" | "approved";
  copyNotes?: string[];
  featureConfirmation?: Record<string, boolean>;
};

export type Project = {
  slug: string;
  name: string;
  href: string;
  summary: string;
  overview: string;
  categories: ProjectCategory[];
  accent: string;
  accentSoft: string;
  accentForeground: string;
  tags: string[];
  previewImages?: {
    primary?: ProjectPreviewImage;
    supporting?: ProjectPreviewImage[];
  };
  animatedPreview?: ProjectAnimatedPreview;
  detail?: ProjectDetail;
  internal: ProjectInternal;
};

export const projects: Project[] = [
  {
    slug: "embody",
    name: "EMBODY",
    href: "/work/embody",
    summary:
      "A sharper activewear commerce experience built around product story, storefront clarity, and cleaner buying paths.",
    overview:
      "A focused commerce experience bringing together brand presentation, product discovery, and conversion-aware storefront pages.",
    categories: ["E-commerce", "Brand / Creative"],
    accent: "#e8611b",
    accentSoft: "#f0a16f",
    accentForeground: "#090a08",
    tags: ["Commerce", "Shopify", "Brand Site"],
    detail: {
      theme: {
        accent: "#D85F43",
        accentSoft: "#F0AE94",
        foreground: "#090A08",
        placeholderPreset: "editorial",
      },
      hero: {
        label: "Commerce experience",
        headline:
          "Activewear, presented with clarity and built around cleaner buying paths.",
        visual: {
          type: "showcase",
          id: "embody-hero",
          label: "Abstract EMBODY editorial composition",
          visual: { placeholder: "hero" },
        },
      },
      overview: {
        heading: "Brand and buying path, in one system.",
        body:
          "EMBODY brings brand presentation and shopping structure into one focused commerce experience. The work centres on how collections are introduced, how products are discovered, and how that clarity carries from the homepage into mobile shopping.",
      },
      opportunity: {
        heading: "The opportunity",
        body:
          "Activewear stores have to carry brand energy without making the path to product harder. The opportunity was to create a storefront where campaign-led presentation, collection discovery, and buying hierarchy support one another.",
      },
      contribution: {
        heading: "What RushiCo shaped",
        body:
          "RushiCo shaped a storefront system connecting brand presentation, product discovery, and the core shopping journey across desktop and mobile.",
      },
      keyFeatures: [
        {
          title: "Brand-led homepage",
          body:
            "A stronger opening experience that introduces the brand, product world, and next shopping action with greater clarity.",
        },
        {
          title: "Collection discovery",
          body:
            "Clearer pathways into the range so visitors can move from brand interest into relevant products without unnecessary friction.",
        },
        {
          title: "Product storytelling",
          body:
            "A more focused hierarchy for presenting the product, its visual identity, and the information needed to continue the buying journey.",
        },
        {
          title: "Buying-path hierarchy",
          body:
            "A storefront structure that keeps the next action visible while allowing the brand presentation to remain expressive.",
        },
        {
          title: "Mobile commerce",
          body:
            "A mobile experience designed around readable product information, comfortable navigation, and direct shopping movement.",
        },
      ],
      keyFeaturesHeading: "The storefront experience.",
      visualModules: [
        {
          type: "gallery",
          id: "embody-storefront-gallery",
          label: "Abstract storefront study",
          lead: { placeholder: "catalogue" },
          supporting: [
            { placeholder: "detail" },
            { placeholder: "texture" },
          ],
        },
        {
          type: "split",
          id: "embody-brand-discovery",
          label: "Brand and discovery",
          heading: "Brand presence that still leads somewhere.",
          body:
            "The storefront balances the visual character of the brand with a clear route into collection and product discovery.",
          mediaSide: "right",
          visual: { placeholder: "detail" },
        },
        {
          type: "mobile-group",
          id: "embody-mobile",
          label: "Mobile commerce",
          heading: "Built around the mobile buying path.",
          body:
            "The experience carries the same hierarchy into smaller screens, keeping product movement, navigation, and next actions easy to follow.",
          visuals: [
            { placeholder: "mobile" },
            { placeholder: "mobile" },
            { placeholder: "mobile" },
          ],
        },
        {
          type: "journey",
          id: "embody-shopping-journey",
          label: "Storefront journey",
          heading: "The shopping journey",
          intro:
            "The experience is organised around a direct sequence: meet the brand, discover the range, understand the product, and move into a clear buying path.",
          steps: [
            {
              title: "Meet the brand",
              body:
                "The opening experience establishes the visual world and the reason to continue.",
            },
            {
              title: "Discover the range",
              body:
                "Collection and product pathways help turn brand interest into focused exploration.",
            },
            {
              title: "Understand the product",
              body:
                "Product hierarchy brings together imagery, information, and the buying decision.",
            },
            {
              title: "Enter the buying path",
              body:
                "Clear actions move the visitor from consideration into the next commerce step.",
            },
            {
              title: "Continue on mobile",
              body:
                "The same structure remains readable and direct on smaller screens.",
            },
          ],
        },
      ],
      closing: {
        heading: "A sharper commerce foundation.",
        body:
          "EMBODY is a commerce experience where brand presentation and shopping clarity work as one system—giving the activewear range a sharper storefront and customers a more direct path through it.",
      },
      roleSummary:
        "Commerce direction, storefront structure, and digital experience design.",
      seo: {
        title: "EMBODY Commerce Experience | RushiCo",
        description:
          "EMBODY is an activewear commerce experience shaped around brand presentation, product discovery, mobile shopping, and clearer buying paths.",
        openGraphTitle: "EMBODY — Commerce Experience | RushiCo",
        openGraphDescription:
          "EMBODY is an activewear commerce experience shaped around brand presentation, product discovery, mobile shopping, and clearer buying paths.",
      },
    },
    internal: {
      publicationState: "public",
      nameApproval: "confirmed",
      assetApproval: "none",
      copyNotes: ["Replace abstract media only with approved project assets."],
    },
  },
  {
    slug: "tutorcruise",
    name: "TutorCruise",
    href: "/work/tutorcruise",
    summary:
      "A tutor-service platform designed to make discovery, inquiry, matching, and client movement feel clearer.",
    overview:
      "A structured workflow platform connecting the public service experience with the operational systems needed to manage tutoring relationships.",
    categories: ["Websites", "Custom Systems"],
    accent: "#c79a5c",
    accentSoft: "#e5c58f",
    accentForeground: "#090a08",
    tags: ["Education", "Workflow", "Platform"],
    detail: {
      theme: {
        accent: "#C59A4A",
        accentSoft: "#E5C88C",
        foreground: "#090A08",
        placeholderPreset: "pathways",
      },
      hero: {
        label: "Education service platform",
        headline:
          "A clearer path from finding the right tutor to starting the relationship.",
        visual: {
          type: "showcase",
          id: "tutorcruise-hero",
          label: "Abstract TutorCruise service pathway composition",
          visual: { placeholder: "hero" },
        },
      },
      overview: {
        heading: "One service journey, front to back.",
        body:
          "TutorCruise connects the public tutoring experience with the workflow behind it. The platform helps people understand the service, explore relevant tutor information, make an inquiry, and move into the right next step without losing context.",
      },
      opportunity: {
        heading: "The opportunity",
        body:
          "Tutoring services can become fragmented between service pages, tutor information, inquiry forms, matching decisions, and manual follow-up. The opportunity was to shape those touchpoints as one coherent journey for prospective clients and operators.",
      },
      contribution: {
        heading: "What RushiCo shaped",
        body:
          "RushiCo shaped the platform structure across service discovery, tutor profiles, inquiry, matching, and the operational handoff that follows.",
      },
      keyFeatures: [
        {
          title: "Service discovery",
          body:
            "A clearer way to understand the tutoring offer, available support, and the most relevant next step.",
        },
        {
          title: "Tutor information",
          body:
            "Structured tutor information that helps prospective clients understand experience, fit, and service context without unnecessary complexity.",
        },
        {
          title: "Guided inquiry",
          body:
            "An inquiry path designed to collect the right context while keeping the process approachable and easy to follow.",
        },
        {
          title: "Matching journey",
          body:
            "A clearer structure for moving from tutoring needs into a suitable tutor or service direction.",
        },
        {
          title: "Client movement",
          body:
            "A connected journey that carries context forward instead of making people restart at each stage.",
        },
        {
          title: "Operational handoff",
          body:
            "A practical structure for moving inquiry and matching context into the workflow used to continue the tutoring relationship.",
        },
      ],
      keyFeaturesHeading: "The platform experience.",
      visualModules: [
        {
          type: "gallery",
          id: "tutorcruise-service-gallery",
          label: "Abstract service discovery, tutor information, and inquiry study",
          lead: { placeholder: "catalogue" },
          supporting: [
            { placeholder: "texture" },
            { placeholder: "detail" },
          ],
        },
        {
          type: "split",
          id: "tutorcruise-public-operational",
          label: "Public and operational",
          heading: "One journey on the surface, one workflow behind it.",
          body:
            "The public experience helps people understand the service and share what they need. The operational structure carries that context into the next stage without separating the journey into disconnected steps.",
          mediaSide: "left",
          visual: { placeholder: "detail" },
        },
        {
          type: "mobile-group",
          id: "tutorcruise-mobile-inquiry",
          label: "Mobile inquiry",
          heading: "Clarity at the point of inquiry.",
          body:
            "The mobile experience keeps service information, tutor context, and inquiry movement readable when prospective clients are most likely to act quickly.",
          visuals: [
            { placeholder: "mobile" },
            { placeholder: "mobile" },
            { placeholder: "mobile" },
          ],
        },
        {
          type: "journey",
          id: "tutorcruise-service-flow",
          label: "Service flow",
          heading: "From discovery to the right next step.",
          intro:
            "The service journey moves from understanding the offer and exploring tutor information into inquiry, matching, and a managed operational handoff.",
          steps: [
            {
              title: "Understand the service",
              body:
                "The visitor learns how the tutoring service works and what kind of support is available.",
            },
            {
              title: "Explore tutor information",
              body:
                "Relevant tutor information helps build context around experience, fit, and service direction.",
            },
            {
              title: "Share tutoring needs",
              body:
                "The inquiry captures the details needed to understand the learner, subject, goals, and preferred support.",
            },
            {
              title: "Move through matching",
              body:
                "The collected context supports a clearer transition toward a suitable tutor or next service step.",
            },
            {
              title: "Continue into the relationship",
              body:
                "The same context carries into the operational workflow used to begin and manage the tutoring relationship.",
            },
          ],
        },
      ],
      closing: {
        heading: "A platform designed around movement.",
        body:
          "TutorCruise is a service platform built around movement: from understanding the offer to finding a tutor, making an inquiry, and carrying that context into the operational workflow.",
      },
      roleSummary:
        "Service-platform direction, inquiry-flow structure, and operational journey design.",
      seo: {
        title: "TutorCruise Education Platform | RushiCo",
        description:
          "Explore TutorCruise, a tutoring service platform connecting service discovery, tutor information, inquiry, matching, and operational workflow.",
        openGraphTitle:
          "TutorCruise — Education Service Platform | RushiCo",
        openGraphDescription:
          "Explore TutorCruise, a tutoring service platform connecting service discovery, tutor information, inquiry, matching, and operational workflow.",
      },
    },
    internal: {
      publicationState: "public",
      nameApproval: "confirmed",
      assetApproval: "none",
      copyNotes: ["Replace abstract media only with approved project assets."],
    },
  },
  {
    slug: "tcg-platform",
    name: "TCG Platform",
    href: "/work/tcg-platform",
    summary:
      "A custom TCG commerce system covering inventory, browsing, pack experiences, and platform operations.",
    overview:
      "A specialised commerce platform bringing product discovery, pack-based experiences, customer inventory, and operational tools into one system.",
    categories: ["E-commerce", "Custom Systems", "Product Builds"],
    accent: "#4B6B59",
    accentSoft: "#9FB9A7",
    accentForeground: "#F1E8D2",
    tags: ["Commerce", "Inventory", "Systems"],
    detail: {
      theme: {
        accent: "#4B6B59",
        accentSoft: "#9FB9A7",
        foreground: "#F1E8D2",
        softForeground: "#090A08",
        textAccent: "#9FB9A7",
        placeholderPreset: "inventory",
      },
      hero: {
        label: "Specialised commerce platform",
        headline:
          "One connected system for trading-card shopping, customer inventory, and platform operations.",
        visual: {
          type: "showcase",
          id: "tcg-platform-hero",
          label: "Abstract inventory and commerce system composition",
          visual: { placeholder: "hero" },
        },
      },
      overview: {
        heading: "Commerce, collection, and operations.",
        body:
          "TCG Platform brings standard shopping, pack-based product experiences, customer-held inventory, redemption choices, and operational tools into one specialised commerce structure.",
      },
      opportunity: {
        heading: "The opportunity",
        body:
          "Trading-card commerce has to coordinate product stock, customer actions, fulfilment choices, and operational control. The opportunity was to make those paths understandable without reducing the experience to a conventional store.",
      },
      contribution: {
        heading: "What RushiCo shaped",
        body:
          "RushiCo shaped a connected product experience spanning storefront browsing, product and pack flows, customer inventory, redemption and fulfilment choices, account context, and the operator tools used to manage products and stock.",
      },
      keyFeatures: [
        {
          title: "Storefront browsing",
          body:
            "A clearer way to explore products, categories, and pack-based offerings within one specialised commerce experience.",
        },
        {
          title: "Product-detail structure",
          body:
            "Focused product pages that bring together product information, availability context, and the next commerce action.",
        },
        {
          title: "Pack-based experience",
          body:
            "A structured pack journey connecting the product action with a controlled reveal and the resulting customer inventory state.",
        },
        {
          title: "Customer vault",
          body:
            "A customer-held inventory area designed to make owned items, available actions, and fulfilment choices easier to understand.",
        },
        {
          title: "Store-credit redemption",
          body:
            "A clear path for converting an eligible item into store credit and carrying that value back into the commerce experience.",
        },
        {
          title: "Withdrawal and shipping",
          body:
            "A structured request flow for moving selected items from customer inventory into the fulfilment and shipping process.",
        },
        {
          title: "Product and inventory operations",
          body:
            "An operational structure for managing products, stock, item states, and the actions created by customer activity.",
        },
      ],
      keyFeaturesHeading: "The connected platform experience.",
      visualModules: [
        {
          type: "gallery",
          id: "tcg-commerce-gallery",
          label:
            "Abstract storefront, product-detail, and pack-based experience study",
          lead: { placeholder: "catalogue" },
          supporting: [
            { placeholder: "detail" },
            { placeholder: "texture" },
          ],
        },
        {
          type: "split",
          id: "tcg-product-to-inventory",
          label: "Product to inventory",
          heading: "From product action to customer inventory.",
          body:
            "The commerce journey continues after the product action. Items move into a customer-held inventory where the next choice can be keeping the item, using store credit, or beginning a withdrawal and shipping request.",
          mediaSide: "right",
          visual: { placeholder: "detail" },
        },
        {
          type: "mobile-group",
          id: "tcg-mobile-choices",
          label: "Mobile inventory experience",
          heading: "Customer choices, kept readable.",
          body:
            "The mobile experience keeps product activity, inventory state, and the available next actions clear without turning the system into a dense operational interface.",
          visuals: [
            { placeholder: "mobile" },
            { placeholder: "mobile" },
            { placeholder: "mobile" },
          ],
        },
        {
          type: "journey",
          id: "tcg-customer-journey",
          label: "Customer commerce and inventory journey",
          heading: "From browsing to the next inventory action.",
          intro:
            "The customer journey connects product discovery, a pack or product action, customer-held inventory, and the next fulfilment or store-credit choice.",
          steps: [
            {
              title: "Browse products",
              body:
                "The customer explores standard products and pack-based offerings through one storefront structure.",
            },
            {
              title: "Complete the commerce action",
              body:
                "The selected product path moves into the relevant commerce and product experience.",
            },
            {
              title: "Add the resulting item to inventory",
              body:
                "The resulting item is represented inside the customer inventory with its available next actions.",
            },
            {
              title: "Choose the next action",
              body:
                "The customer can keep the item, move toward store-credit redemption, or begin a withdrawal and shipping request.",
            },
            {
              title: "Continue into operations",
              body:
                "The selected action carries into the inventory and fulfilment workflow used to manage the next stage.",
            },
          ],
        },
        {
          type: "split",
          id: "tcg-customer-operations",
          label: "Customer and operator system",
          heading: "One system behind both sides of the platform.",
          body:
            "The customer-facing experience and the operational workflow share the same product and inventory context, helping browsing, ownership, redemption, fulfilment, and stock management remain connected.",
          mediaSide: "left",
          visual: { placeholder: "catalogue" },
        },
      ],
      closing: {
        heading: "One system behind the customer and operator experience.",
        body:
          "TCG Platform is a specialised commerce system connecting the customer journey with the inventory, fulfilment, and operational structure behind it.",
      },
      roleSummary:
        "Commerce architecture, customer experience, and operational system design.",
      projectAreas: [
        "Storefront",
        "Pack experience",
        "Customer inventory",
        "Fulfilment and operations",
      ],
      seo: {
        title: "TCG Commerce Platform | RushiCo",
        description:
          "Explore TCG Platform, a specialised trading-card commerce system connecting storefront browsing, customer inventory, fulfilment choices, and operations.",
        openGraphTitle:
          "TCG Platform — Specialised Commerce System | RushiCo",
        openGraphDescription:
          "Explore TCG Platform, a specialised trading-card commerce system connecting storefront browsing, customer inventory, fulfilment choices, and operations.",
      },
    },
    internal: {
      publicationState: "public",
      nameApproval: "confirmed",
      assetApproval: "none",
    },
  },
];

export const projectFilters: Array<ProjectCategory | "All"> = [
  "All",
  "Websites",
  "E-commerce",
  "Custom Systems",
  "AI / Automation",
  "Product Builds",
  "Brand / Creative",
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbors(slug: string) {
  const projectIndex = projects.findIndex((project) => project.slug === slug);

  if (projectIndex === -1) {
    return null;
  }

  const previousIndex =
    projectIndex === 0 ? projects.length - 1 : projectIndex - 1;
  const nextIndex =
    projectIndex === projects.length - 1 ? 0 : projectIndex + 1;

  return {
    previous: projects[previousIndex],
    next: projects[nextIndex],
  };
}

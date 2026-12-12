// Content for the service detail pages. Copy ported from the previous build
// (v2/services/*), which is stasher's own copy on melon.studio's service layout.

export type ServiceItem = {
  title: string;
  text: string;
};

export type ServiceCase = {
  href: string;
  image: string;
  title: string;
  kind: string;
};

export type ServiceLink = {
  href: string;
  label: string;
};

export type ServicePage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  /** h1 lead, followed by the emphasis in the display face. */
  titleLead: string;
  titleEm: string;
  lede: string;
  included: ServiceItem[];
  cases: ServiceCase[];
  steps: ServiceItem[];
  faq: { q: string; a: string }[];
  more?: ServiceLink[];
  cta: { title: string; text: string };
};

export const services: ServicePage[] = [
  {
    slug: "saas-product-design",
    metaTitle:
      "SaaS product design: apps, dashboards, design systems | stasher studio",
    metaDescription:
      "SaaS and app design from Nairobi: research, UX flows, dashboards, design systems and prototypes in code, made with your developers.",
    titleLead: "SaaS",
    titleEm: " Product Design",
    lede: "I design SaaS products and apps from the first flow to the last edge case: research, UX, the interface and a prototype that proves it. Often in code, always with the people who will build it.",
    included: [
      {
        title: "Research and flows",
        text: "Who uses the product, what they need to get done and where they get stuck. The flows are mapped before the first screen.",
      },
      {
        title: "Apps and dashboards",
        text: "Web and mobile interfaces, from the login to the dense screens where the real work happens.",
      },
      {
        title: "Design systems",
        text: "Posters, album art and print pieces built with bold type and layered visuals.",
      },
      {
        title: "Prototypes",
        text: "Clickable prototypes, often in code, so we judge the real thing, not a picture of it.",
      },
    ],
    cases: [
      {
        href: "/work",
        image: "/media/categories/mockups-print.webp",
        title: "Porsche 3D",
        kind: "3D study, 2025",
      },
      {
        href: "/work",
        image: "/media/categories/posters.webp",
        title: "Q Lounge",
        kind: "Brand identity, 2025",
      },
    ],
    steps: [
      {
        title: "Listen",
        text: "A short call and a written brief: who the product is for, what done looks like, what must not break.",
      },
      {
        title: "Prototype",
        text: "The key flows go into a clickable prototype early, often in code, so decisions rest on something you can use.",
      },
      {
        title: "Build together",
        text: "Structured revisions with mockups and real-world tests.",
      },
      {
        title: "Hand over",
        text: "Documentation, components and a team that can carry the product on without me.",
      },
    ],
    faq: [
      {
        q: "How long does a project take?",
        a: "It depends on the scope. After the brief I propose stages and dates, and we agree on them before the work starts. I reply to every brief within two working days.",
      },
      {
        q: "How do you price a project?",
        a: "There is no price list. I quote after the brief, for the scope we agree on. A rough budget range in the form helps me suggest the right scope.",
      },
      {
        q: "Can you work with our in-house developers?",
        a: "Yes, that is how I work best. I join reviews, hand over components and check the build in the browser. I prototype and build in React, Next.js or HTML myself, so the handover speaks your team's language.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma for the design and the design system. React, Next.js and GSAP for prototypes in code. Cursor to work faster.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes. I'm based in Nairobi, Kenya, on East Africa Time (UTC+3), and work with teams remotely: calls, shared Figma files and your channels.",
      },
    ],
    cta: {
      title: "Have a product to design?",
      text: "Stash your brief here. I usually reply within 24 hours.",
    },
  },
  {
    slug: "web-design",
    metaTitle: "Website design: art direction, UX and motion | stasher studio",
    metaDescription:
      "Website design from Nairobi: art direction, UX, UI and motion, built in WordPress, Next.js or HTML, or in Framer and Webflow with partner developers.",
    titleLead: "Website",
    titleEm: " Design",
    lede: "Games publishers, a law firm, a Microsoft partner, an energy supplier: each site starts from what its visitors came for.",
    included: [
      {
        title: "Art direction",
        text: "A look that belongs to the brand, from the type and the colour to the way the page moves.",
      },
      {
        title: "Structure",
        text: "Information architecture that gets each visitor to the right page: by product, by situation, by the animal being fed.",
      },
      {
        title: "Interface and motion",
        text: "Desktop and mobile layouts, the components and the motion between them, designed together.",
      },
      {
        title: "Build and QA",
        text: "Built by me in WordPress, Next.js or plain HTML, or in Framer or Webflow by partner developers I work with, then checked against the design.",
      },
    ],
    cases: [
      {
        href: "/work",
        image: "/media/categories/promos.webp",
        title: "STASHER / ckay.png",
        kind: "Personal brand, 2024",
      },
      {
        href: "/work",
        image: "/media/categories/apps.svg",
        title: "duo++",
        kind: "Y2K identity, 2025",
      },
      {
        href: "/work",
        image: "/media/categories/cover-albums.webp",
        title: "Apps",
        kind: "Mobile apps, 2025",
      },
    ],
    steps: [
      {
        title: "Listen",
        text: "A short call and a written brief: who visits, what they should do next, what must not break.",
      },
      {
        title: "Prototype",
        text: "The key pages go into a clickable prototype early, motion included, so we judge the real thing, not a picture of it.",
      },
      {
        title: "Build together",
        text: "I work with the developers from day one: reviews, handover and the details checked in the browser.",
      },
      {
        title: "Hand over",
        text: "A site your team can edit, with the components and notes on how they fit together.",
      },
    ],
    faq: [
      {
        q: "How long does a website take?",
        a: "It depends on the number of pages and how much motion they carry. After the brief I propose stages and dates, and we agree on them before the work starts. I reply to every brief within two working days.",
      },
      {
        q: "How do you price a website?",
        a: "There is no price list. I quote after the brief, for the scope we agree on. A rough budget range in the form helps me suggest the right scope.",
      },
      {
        q: "Can you work with our developers?",
        a: "Yes. I design with the build in mind, hand over components and review the site in the browser. On Urban Sanaa I audited the build against the design before launch.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma to design; React, Next.js and GSAP for prototypes in code. I build in WordPress, Next.js or HTML myself; Framer and Webflow sites are built by partner developers I work with. Cursor to work faster.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes. I'm based in Nairobi, Kenya, on East Africa Time (UTC+3), and work with teams remotely: calls, shared Figma files and your channels.",
      },
    ],
    more: [{ href: "/services/saas-product-design", label: "Brand identity" }],
    cta: {
      title: "Need a website?",
      text: "Stash your brief here. I usually reply within 24 hours.",
    },
  },
  {
    slug: "design-for-agencies",
    metaTitle: "White-label UX/UI design partner for agencies | stasher studio",
    metaDescription:
      "UX/UI and web design for agencies, white-label or inside your team. Projects with Freelance, WMC, Urban Sanaa and Brandma.",
    titleLead: "Design Partner for",
    titleEm: " Agencies",
    lede: "I design for agencies, under your name or inside your team. You keep the client; I bring the product and web design your developers can build. So far with Freelance, WMC, Urban Sanaa and Brandma.",
    included: [
      {
        title: "White-label design",
        text: "Work delivered under your agency's name, in your process and in your files.",
      },
      {
        title: "A seat in your team",
        text: "Your calls, your channels and your deadlines, for as long as the project needs.",
      },
      {
        title: "Products and websites",
        text: "From a campaign web app to a company site: UX, the interface, motion and design QA.",
      },
      {
        title: "Your client's brand",
        text: "Design on the identity your client already has, as Poster Art's home page was built on Brandma's.",
      },
    ],
    cases: [
      {
        href: "/work",
        image: "/media/categories/posters.webp",
        title: "Q Lounge",
        kind: "Brand identity, 2025",
      },
      {
        href: "/work",
        image: "/media/categories/logos.webp",
        title: "Generation Now",
        kind: "Brand identity, 2025",
      },
    ],
    steps: [
      {
        title: "Listen",
        text: "A short call with your team and a written brief: the client, the scope, what must not break.",
      },
      {
        title: "Prototype",
        text: "Ideas go into a clickable prototype early, ready for you to show the client.",
      },
      {
        title: "Build together",
        text: "Structured revisions with mockups and real-world tests.",
      },
      {
        title: "Hand over",
        text: "Files, components and documentation that let your team take the next phase on without me.",
      },
    ],
    faq: [
      {
        q: "How long does a project take?",
        a: "It follows your plan. Tell me the dates you have agreed with the client and I will say plainly whether they fit. I reply to every brief within two working days.",
      },
      {
        q: "How do you price agency work?",
        a: "There is no price list. I quote after the brief, for the scope we agree on, so you can build it into your own estimate.",
      },
      {
        q: "Can you work with our developers, or the client's?",
        a: "Yes, either. I join reviews, hand over components and check the build against the design, as I did for WMC on Urban Sanaa.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma, in your files and your libraries. React, Next.js and GSAP for prototypes in code. I build in WordPress, Next.js or HTML myself, and in Framer or Webflow with partner developers I work with. Cursor to work faster.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes. I'm based in Nairobi, Kenya, on East Africa Time (UTC+3), and work with teams remotely: calls, shared Figma files and your channels.",
      },
    ],
    more: [{ href: "/services/saas-product-design", label: "Brand identity" }],
    cta: {
      title: "Need a design partner?",
      text: "Tell me about the project, the client and a rough budget. I usually reply within 24 hours.",
    },
  },
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}

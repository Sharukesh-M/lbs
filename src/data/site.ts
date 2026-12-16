export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export interface ContactChannelConfig {
  isConfigured: boolean;
  displayValue: string;
  href: string;
  placeholderNote: string;
}

export interface SocialLinkConfig {
  platform: string;
  isConfigured: boolean;
  displayHandle: string;
  href: string;
}

export const siteConfig = {
  companyName: "Logic Break Solutions",
  shortName: "Logic Break",
  tagline: "BREAKING LIMITS. BUILDING INTELLIGENCE.",
  heroHeadline: "WE BREAK THE LOGIC. WE BUILD THE FUTURE.",
  description:
    "Transforming ambitious ideas into intelligent digital solutions. From next-generation AI systems to scalable software products, we build technology that moves businesses forward.",
  copyright: "© 2026 LOGIC BREAK SOLUTIONS. All Rights Reserved.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://logicbreaksolutions.example",

  brandLogo: {
    src: null as string | null,
    darkSrc: null as string | null,
    alt: "Logic Break Solutions",
    width: 180,
    height: 40,
  },

  companyStats: [
    { value: "50+", label: "Completed Projects" },
    { value: "4", label: "Co-Partners" },
    { value: "2026", label: "Founded (Aug 22)" },
    { value: "99.9%", label: "System Reliability" },
  ] as const,

  trackRecord: {
    founded: "22 August 2026",
    foundedShort: "Est. Aug 22, 2026",
    completedProjects: "50+ Completed Projects",
    completedSummary: "50+ Projects Successfully Completed",
    globalDeliveries: "50+ Global Deliveries",
    deepTechTag: "Deep-Tech Core",
    operatingLocation: "India // Global Clients",
  } as const,

  leadership: {
    founder: {
      name: "CHANDRU B",
      role: "Founder of Logic Break Solutions",
      statement: null as string | null,
    },
    coPartners: [
      "ASWIN KUMAR",
      "MATHIYAZHAGAN",
      "DARSHAN",
      "KAMESH",
    ] as const,
  },

  contact: {
    whatsapp: {
      isConfigured: true,
      displayValue: "+91 6369959510",
      href: "https://wa.me/916369959510",
      placeholderNote: "",
    } satisfies ContactChannelConfig,
    email: {
      isConfigured: true,
      displayValue: "logicbreaksolutions@gmail.com",
      href: "mailto:logicbreaksolutions@gmail.com",
      placeholderNote: "",
    } satisfies ContactChannelConfig,
    phone: {
      isConfigured: true,
      displayValue: "+91 6369959510",
      href: "tel:+916369959510",
      placeholderNote: "",
    } satisfies ContactChannelConfig,
    workingHours: {
      isConfigured: true,
      displayValue: "Founded: 22 August 2026 · 50+ Completed Projects",
      detail: "Operating Location: India // Global Clients",
    },
    location: {
      isConfigured: true,
      displayValue: "India // Global Clients",
    },
    socials: [] satisfies SocialLinkConfig[],
  },

  navItems: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Software & Product Development",
          href: "/services/software-development",
          description: "Web, mobile, desktop, and SaaS development.",
        },
        {
          label: "AI & Intelligent Automation",
          href: "/services/ai-solutions",
          description: "Scalable AI solutions and AI agent automation.",
        },
        {
          label: "Academic & Project Solutions",
          href: "/services/academic-projects",
          description: "Technical project builds and academic guidance.",
        },
        {
          label: "Creative & Digital Growth",
          href: "/services/digital-creative",
          description: "UI/UX design and digital growth workflows.",
        },
      ],
    },
    { label: "Projects", href: "/projects" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
  ] satisfies NavItem[],

  footerColumns: [
    {
      heading: "Services",
      links: [
        { label: "All Services", href: "/services" },
        { label: "Software & Product Development", href: "/services/software-development" },
        { label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
        { label: "Academic & Project Solutions", href: "/services/academic-projects" },
        { label: "Creative & Digital Growth", href: "/services/digital-creative" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Projects", href: "/projects" },
        { label: "Industries", href: "/industries" },
        { label: "Insights", href: "/insights" },
        { label: "Careers", href: "/careers" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
};

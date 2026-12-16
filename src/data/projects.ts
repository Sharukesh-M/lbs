export type ProjectCategory = "Web" | "Mobile" | "AI" | "SaaS" | "Creative";

export type ProjectStatus = "Supplied Case Study" | "Architecture Pending";

export interface ProjectItem {
  number: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  image: string | null;
  visualFallback: string;
  imageAlt: string;
  description: string | null;
  capabilities: string[];
  techStack: string[];
  architectureSpecHref: string | null;
  featured?: boolean;
}

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "SaaS",
  "Creative",
] as const;

export const portfolioMetadata = {
  noticeTitle: "Project Portfolio & Supplied Content Scope",
  noticeDescription:
    "Listing the six official Logic Break Solutions projects. Full descriptions, key capabilities, technology stacks, and architecture specification links will populate directly when supplied.",
};

export const projects: ProjectItem[] = [
  {
    number: "01",
    slug: "ai-autonomous-seo-website-analyzer",
    name: "AI-Powered Autonomous SEO Website Analyzer",
    category: "AI",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/ai-automation.svg",
    imageAlt: "AI-Powered Autonomous SEO Website Analyzer illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
  {
    number: "02",
    slug: "ai-finance-invoice-automation-saas",
    name: "AI Finance & Invoice Automation SaaS",
    category: "SaaS",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/software-development.svg",
    imageAlt: "AI Finance & Invoice Automation SaaS illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
  {
    number: "03",
    slug: "ai-mobile-chatbot-assistant",
    name: "AI Mobile Chatbot Assistant",
    category: "Mobile",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/software-development.svg",
    imageAlt: "AI Mobile Chatbot Assistant illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
  {
    number: "04",
    slug: "ai-voice-agent-customer-support",
    name: "AI-Based Voice Agent Customer Support",
    category: "AI",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/ai-automation.svg",
    imageAlt: "AI-Based Voice Agent Customer Support illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
  {
    number: "05",
    slug: "customized-enterprise-websites-platforms",
    name: "Customized Enterprise Websites & Platforms",
    category: "Web",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/software-development.svg",
    imageAlt: "Customized Enterprise Websites & Platforms illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
  {
    number: "06",
    slug: "ai-driven-digital-marketing-growth-suite",
    name: "AI-Driven Digital Marketing & Growth Suite",
    category: "Creative",
    status: "Architecture Pending",
    image: null,
    visualFallback: "/images/illustrations/creative-digital-growth.svg",
    imageAlt: "AI-Driven Digital Marketing & Growth Suite illustration",
    description: null,
    capabilities: [],
    techStack: [],
    architectureSpecHref: null,
    featured: true,
  },
];

export interface AudienceGroup {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  illustration: string;
  illustrationAlt: string;
  challenges: string[];
  solutions: string[];
  recommendedServices: {
    label: string;
    href: string;
  }[];
  accent: "electric" | "plum";
}

export const audienceGroups: AudienceGroup[] = [
  {
    id: "businesses",
    eyebrow: "For Businesses & Startups",
    title: "Software, AI Automation & Digital Growth Built for Operations",
    summary:
      "Whether you are launching a new SaaS product, modernizing internal workflows with AI, or sharpening your digital brand presence, we engineer practical systems aligned with business goals.",
    illustration: "/images/illustrations/ai-automation.svg",
    illustrationAlt:
      "Minimalist 2D illustration representing business AI automation and software workflows",
    challenges: [
      "Manual operational workflows slowing down teams",
      "Disconnected tools or legacy software limiting scale",
      "Need for reliable SaaS, web, or mobile product delivery",
      "Inconsistent digital marketing and visual communication",
    ],
    solutions: [
      "Custom web, mobile, desktop, and SaaS application engineering",
      "Agentic AI systems and automated document or support workflows",
      "Clean API integrations connecting your existing business tools",
      "Cohesive video editing, graphic design, and social media execution",
    ],
    recommendedServices: [
      { label: "Software & Product Development", href: "/services/software-development" },
      { label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
      { label: "Creative & Digital Growth", href: "/services/digital-creative" },
    ],
    accent: "electric",
  },
  {
    id: "students",
    eyebrow: "For Students & Colleges",
    title: "Academic Project Solutions & Real Engineering Mentorship",
    summary:
      "We help college students and academic institutions deliver genuine, understandable software and AI projects—built cleanly from concept to final demonstration.",
    illustration: "/images/illustrations/academic-projects.svg",
    illustrationAlt:
      "Minimalist 2D illustration representing student and college technical projects",
    challenges: [
      "Selecting feasible, modern topics for mini or final-year projects",
      "Turning theoretical concepts into working, bug-free implementations",
      "Understanding system architecture ahead of reviews and viva",
      "Bridging classroom fundamentals with production engineering habits",
    ],
    solutions: [
      "Well-structured college mini projects with clean source code",
      "End-to-end final-year major projects across Web, Mobile, and AI",
      "Technical guidance on architecture, debugging, and deployment",
      "Clear module-by-module walkthroughs so students own their work",
    ],
    recommendedServices: [
      { label: "Academic & Project Solutions", href: "/services/academic-projects" },
      { label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
      { label: "Software & Product Development", href: "/services/software-development" },
    ],
    accent: "plum",
  },
];

export const industryDomains = [
  {
    name: "SaaS & Technology Startups",
    description:
      "MVP architecture, multi-tenant web platforms, AI feature integration, and launch creative assets.",
  },
  {
    name: "Small & Mid-Size Businesses",
    description:
      "Custom internal portals, workflow automation, customer-facing web apps, and digital growth execution.",
  },
  {
    name: "Colleges & Academic Departments",
    description:
      "Structured technical project builds, capstone mentoring frameworks, and modern stack demonstrations.",
  },
  {
    name: "Creators & Digital-First Brands",
    description:
      "Consistent visual design systems, short- and long-form video editing, and social media management.",
  },
];

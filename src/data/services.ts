export type ServiceSlug =
  | "software-development"
  | "ai-solutions"
  | "academic-projects"
  | "digital-creative";

export type ServiceIconName =
  | "Code2"
  | "Monitor"
  | "Smartphone"
  | "BrainCircuit"
  | "Bot"
  | "Network"
  | "GraduationCap"
  | "BookOpen"
  | "Lightbulb"
  | "Palette"
  | "Video"
  | "Megaphone";

export interface ServiceOffering {
  title: string;
  iconName: ServiceIconName;
  summary: string;
  deliverables: string[];
}

export interface ServiceCategory {
  id: ServiceSlug;
  code: string;
  title: string;
  shortTitle: string;
  href: `/services/${ServiceSlug}`;
  audience: "Businesses" | "Students & Colleges" | "Businesses & Creators";
  accent: "electric" | "violet" | "plum" | "misty";
  iconName: "Code2" | "BrainCircuit" | "GraduationCap" | "Palette";
  illustration: string;
  illustrationAlt: string;
  headline: string;
  summary: string;
  overview: string;
  highlights: string[];
  offerings: ServiceOffering[];
  capabilities: string[];
  engagementSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "software-development",
    code: "01",
    title: "Software & Product Development",
    shortTitle: "Software & Product",
    href: "/services/software-development",
    audience: "Businesses",
    accent: "electric",
    iconName: "Code2",
    illustration: "/images/illustrations/software-development.svg",
    illustrationAlt:
      "Minimalist 2D illustration of software and web application development",
    headline:
      "Resilient web, mobile, desktop, and SaaS systems built for real-world scale.",
    summary:
      "End-to-end engineering for web platforms, mobile apps, desktop software, and multi-tenant SaaS products.",
    overview:
      "We architect and build maintainable software products using modern TypeScript, React, cloud-native APIs, and cross-platform frameworks. Every build prioritizes clean architecture, predictable performance, and long-term extensibility.",
    highlights: [
      "Web application development",
      "Mobile application development",
      "Desktop application development",
      "SaaS product development",
    ],
    offerings: [
      {
        title: "Web Application Development",
        iconName: "Code2",
        summary:
          "Fast, SEO-aware web applications, internal portals, and customer dashboards engineered with modern frontend and backend stacks.",
        deliverables: [
          "Responsive UI architecture",
          "REST / GraphQL API integration",
          "Role-based access & authentication",
          "Performance and accessibility checks",
        ],
      },
      {
        title: "Mobile Application Development",
        iconName: "Smartphone",
        summary:
          "Cross-platform and native mobile experiences tailored for smooth touch interactions, offline resilience, and reliable API sync.",
        deliverables: [
          "iOS & Android application builds",
          "Clean state & navigation flows",
          "Push notifications & media handling",
          "Store readiness packaging",
        ],
      },
      {
        title: "Desktop Application Development",
        iconName: "Monitor",
        summary:
          "Focused desktop software for operations, local data workflows, utilities, and hardware-adjacent environments.",
        deliverables: [
          "Cross-OS desktop packaging",
          "Local storage & offline execution",
          "Structured system integrations",
          "Maintainable update pathways",
        ],
      },
      {
        title: "SaaS Product Development",
        iconName: "Code2",
        summary:
          "From product blueprint and MVP architecture to subscription workflows, multi-tenancy, and modular feature growth.",
        deliverables: [
          "Multi-tenant data isolation",
          "Billing & plan entitlement design",
          "Admin & analytics foundations",
          "Scalable deployment topology",
        ],
      },
    ],
    capabilities: [
      "Next.js & React",
      "TypeScript",
      "Cross-Platform Mobile",
      "Desktop Runtimes",
      "API & Database Architecture",
      "Cloud Deployment",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Product & Architecture Scoping",
        detail:
          "Define user workflows, technical constraints, data models, and milestone deliverables.",
      },
      {
        step: "02",
        title: "Iterative Engineering",
        detail:
          "Build in clean, testable modules with transparent checkpoints and code quality reviews.",
      },
      {
        step: "03",
        title: "Verification & Handover",
        detail:
          "Run responsive, security, and build checks with clean documentation for your team.",
      },
    ],
  },
  {
    id: "ai-solutions",
    code: "02",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & Automation",
    href: "/services/ai-solutions",
    audience: "Businesses",
    accent: "violet",
    iconName: "BrainCircuit",
    illustration: "/images/illustrations/ai-automation.svg",
    illustrationAlt:
      "Minimalist 2D illustration of AI neural nodes and intelligent workflow automation",
    headline:
      "Practical AI systems, agentic workflows, and automation designed around real operations.",
    summary:
      "Scalable AI solutions, automated pipelines, and agentic systems that reduce manual effort and sharpen decisions.",
    overview:
      "Rather than bolting on novelty widgets, we design AI systems with clear guardrails, structured tool access, observability, and human-in-the-loop controls so your workflows stay dependable.",
    highlights: [
      "Scalable AI solutions",
      "AI-powered automation",
      "Agentic AI solutions",
      "Intelligent business workflows",
    ],
    offerings: [
      {
        title: "Scalable AI Solutions",
        iconName: "BrainCircuit",
        summary:
          "Production-ready LLM integrations, retrieval pipelines, and semantic search tailored to your domain knowledge.",
        deliverables: [
          "Knowledge indexing & retrieval (RAG)",
          "Structured output & validation layers",
          "Latency & token cost optimization",
          "Model-agnostic provider adapters",
        ],
      },
      {
        title: "AI-Powered Automation",
        iconName: "Network",
        summary:
          "Automate repetitive triage, document parsing, summarization, and data routing across existing business tools.",
        deliverables: [
          "Document extraction & classification",
          "Automated reporting pipelines",
          "Webhook & queue orchestration",
          "Audit logs & fallback handling",
        ],
      },
      {
        title: "Agentic AI Solutions",
        iconName: "Bot",
        summary:
          "Goal-oriented AI agents capable of planning multi-step tasks, calling verified APIs, and escalating edge cases.",
        deliverables: [
          "Tool-calling & permission boundaries",
          "Deterministic state orchestration",
          "Evaluation & regression test suites",
          "Human approval checkpoints",
        ],
      },
      {
        title: "Intelligent Business Workflows",
        iconName: "Network",
        summary:
          "Connect CRM, support, operations, and internal data stores into cohesive, insight-driven workflows.",
        deliverables: [
          "Cross-system workflow mapping",
          "Role-scoped assistant interfaces",
          "Operational metrics visibility",
          "Maintainable integration architecture",
        ],
      },
    ],
    capabilities: [
      "LLM Integration",
      "Agentic Orchestration",
      "Retrieval Pipelines",
      "Workflow Automation",
      "Structured Evaluation",
      "API Tooling",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Workflow Audit",
        detail:
          "Identify high-friction manual steps where AI or automation creates measurable clarity.",
      },
      {
        step: "02",
        title: "Controlled Prototype",
        detail:
          "Validate accuracy, latency, and boundary guardrails against real operational scenarios.",
      },
      {
        step: "03",
        title: "Production Integration",
        detail:
          "Deploy into your stack with monitoring, logging, and clear fallback paths.",
      },
    ],
  },
  {
    id: "academic-projects",
    code: "03",
    title: "Academic & Project Solutions",
    shortTitle: "Academic & Projects",
    href: "/services/academic-projects",
    audience: "Students & Colleges",
    accent: "plum",
    iconName: "GraduationCap",
    illustration: "/images/illustrations/academic-projects.svg",
    illustrationAlt:
      "Minimalist 2D illustration of academic engineering study and capstone project solutions",
    headline:
      "Structured engineering builds and technical guidance for students and colleges.",
    summary:
      "College mini projects, final-year major builds, software/AI implementations, and hands-on technical guidance.",
    overview:
      "We help college students and academic departments move beyond copied boilerplate. Every project is built with clean code, clear architecture diagrams, and guided walkthroughs so students understand how every module works.",
    highlights: [
      "College mini projects",
      "Final-year major projects",
      "Technical project development",
      "Academic project guidance and support",
    ],
    offerings: [
      {
        title: "College Mini Projects",
        iconName: "BookOpen",
        summary:
          "Focused, well-structured software, web, and utility builds suited for semester milestones and practical evaluations.",
        deliverables: [
          "Clean, readable source code",
          "Setup & local run instructions",
          "Core feature walkthrough",
          "Architecture overview notes",
        ],
      },
      {
        title: "Final-Year Major Projects",
        iconName: "GraduationCap",
        summary:
          "Comprehensive capstone systems across Full-Stack Web, Mobile, AI/ML, and Cloud with real technical depth.",
        deliverables: [
          "End-to-end implemented system",
          "System design & data flow clarity",
          "Testing & demonstration readiness",
          "Review & viva preparation support",
        ],
      },
      {
        title: "Technical Project Development",
        iconName: "Code2",
        summary:
          "Custom implementation assistance for department prototypes, hackathon builds, and academic research tools.",
        deliverables: [
          "Modular implementation",
          "Dataset & API integration",
          "Reproducible environment setup",
          "Version-controlled repository",
        ],
      },
      {
        title: "Academic Project Guidance & Support",
        iconName: "Lightbulb",
        summary:
          "Mentorship covering topic selection, stack decisions, debugging blockers, and technical presentation clarity.",
        deliverables: [
          "Topic & feasibility review",
          "1-on-1 architecture explanation",
          "Code debugging & optimization",
          "Documentation structure guidance",
        ],
      },
    ],
    capabilities: [
      "Full-Stack Web",
      "AI & Machine Learning",
      "Mobile Applications",
      "Data & Analytics",
      "IoT & Software Dashboards",
      "Code Walkthroughs",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Topic & Scope Alignment",
        detail:
          "Review your department requirements, timeline, and learning goals.",
      },
      {
        step: "02",
        title: "Build & Explain",
        detail:
          "Develop the technical solution cleanly while explaining architecture and implementation choices.",
      },
      {
        step: "03",
        title: "Demo & Viva Readiness",
        detail:
          "Ensure the project runs reliably and that you can confidently present every component.",
      },
    ],
  },
  {
    id: "digital-creative",
    code: "04",
    title: "Creative & Digital Growth",
    shortTitle: "Creative & Growth",
    href: "/services/digital-creative",
    audience: "Businesses & Creators",
    accent: "misty",
    iconName: "Palette",
    illustration: "/images/illustrations/creative-digital-growth.svg",
    illustrationAlt:
      "Minimalist 2D illustration of creative design, video editing, and digital growth",
    headline:
      "Cohesive visual storytelling, video production, design, and digital marketing.",
    summary:
      "Video editing, graphic design, digital marketing, and social media management that elevate brand clarity.",
    overview:
      "Great technology deserves clear communication. Our creative and growth studio helps brands present their products with crisp visual identity, engaging video edits, and consistent digital campaigns.",
    highlights: [
      "Video editing",
      "Digital marketing",
      "Graphic design",
      "Social media management",
    ],
    offerings: [
      {
        title: "Video Editing",
        iconName: "Video",
        summary:
          "Clean, rhythm-driven edits for product explainers, brand reels, educational content, and campaign promos.",
        deliverables: [
          "Short-form & long-form edits",
          "Motion typography & clean cuts",
          "Audio balancing & pacing",
          "Multi-aspect ratio exports",
        ],
      },
      {
        title: "Graphic Design",
        iconName: "Palette",
        summary:
          "Visual assets crafted for digital clarity—brand collateral, campaign creatives, pitch decks, and UI graphics.",
        deliverables: [
          "Campaign & social visual kits",
          "Presentation & deck design",
          "Print & event graphics",
          "Consistent brand layout systems",
        ],
      },
      {
        title: "Digital Marketing",
        iconName: "Megaphone",
        summary:
          "Structured digital campaigns aligned with your product positioning, audience intent, and conversion pathways.",
        deliverables: [
          "Campaign planning & messaging",
          "Landing experience alignment",
          "Content funnel structuring",
          "Creative performance iteration",
        ],
      },
      {
        title: "Social Media Management",
        iconName: "Megaphone",
        summary:
          "Consistent publishing calendars, visual coherence, and audience-focused content across core social platforms.",
        deliverables: [
          "Monthly content planning",
          "Platform-tailored creative assets",
          "Caption & brand voice alignment",
          "Scheduled cadence management",
        ],
      },
    ],
    capabilities: [
      "Product Explainers",
      "Brand Collateral",
      "Campaign Systems",
      "Short-Form Video",
      "Content Calendars",
      "Visual Direction",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Brand & Audience Brief",
        detail:
          "Align on visual tone, platform priorities, and target messaging.",
      },
      {
        step: "02",
        title: "Creative Production",
        detail:
          "Design and edit cohesive assets formatted for each distribution channel.",
      },
      {
        step: "03",
        title: "Publish & Refine",
        detail:
          "Maintain cadence and sharpen creative formats based on audience response.",
      },
    ],
  },
];

export function getServiceById(id: ServiceSlug): ServiceCategory {
  const found = serviceCategories.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown service id: ${id}`);
  }
  return found;
}

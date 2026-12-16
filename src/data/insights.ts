export interface InsightArticle {
  slug: string;
  category: "Engineering" | "AI Systems" | "Academic Guide" | "Digital Craft";
  title: string;
  summary: string;
  readingTime: string;
  status: "Editorial Framework";
  keyTakeaways: string[];
}

export const insightsMetadata = {
  notice:
    "Editorial articles below outline our core engineering and academic guidance frameworks. Full company-authored articles and publication dates can be maintained directly in `src/data/insights.ts`.",
};

export const insightArticles: InsightArticle[] = [
  {
    slug: "designing-maintainable-ai-workflows",
    category: "AI Systems",
    title: "Designing Dependable AI Workflows Without Fragile Prompt Chains",
    summary:
      "Why production AI automation relies on schema validation, deterministic routing, and explicit human review gates rather than unconstrained prompts.",
    readingTime: "Editorial Brief",
    status: "Editorial Framework",
    keyTakeaways: [
      "Separate deterministic business logic from probabilistic model outputs.",
      "Enforce typed output schemas at every tool boundary.",
      "Design fallback paths when confidence or context is incomplete.",
    ],
  },
  {
    slug: "final-year-project-architecture-checklist",
    category: "Academic Guide",
    title: "What Separates a Strong Final-Year Technical Project from Boilerplate",
    summary:
      "A practical checklist for students choosing problem statements, structuring repositories, and preparing confident technical walkthroughs.",
    readingTime: "Editorial Brief",
    status: "Editorial Framework",
    keyTakeaways: [
      "Pick a concrete, verifiable problem over overly broad feature lists.",
      "Keep setup reproducible with clear environment instructions.",
      "Understand data flow and edge cases across every module you present.",
    ],
  },
  {
    slug: "minimalist-2d-interfaces-for-b2b-software",
    category: "Engineering",
    title: "Why Minimalist 2D Hierarchy Outperforms Visual Noise in Product UI",
    summary:
      "How disciplined typography, purposeful color contrast, and clear spacing improve comprehension and speed in modern web applications.",
    readingTime: "Editorial Brief",
    status: "Editorial Framework",
    keyTakeaways: [
      "Use accent colors selectively to direct attention toward primary actions.",
      "Prioritize readable contrast and predictable layout rhythm on mobile.",
      "Keep motion purposeful and modular so performance never degrades.",
    ],
  },
  {
    slug: "aligning-creative-assets-with-product-launches",
    category: "Digital Craft",
    title: "Aligning Video, Design, and Product Messaging for Digital Growth",
    summary:
      "Practical ways growing teams keep product demos, social visuals, and web messaging consistent across channels.",
    readingTime: "Editorial Brief",
    status: "Editorial Framework",
    keyTakeaways: [
      "Anchor every creative asset to one clear user problem and outcome.",
      "Reuse modular visual templates for consistent brand recognition.",
      "Format edits natively for each viewing surface without losing clarity.",
    ],
  },
];

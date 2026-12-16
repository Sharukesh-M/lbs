export interface CareerOpportunity {
  id: string;
  title: string;
  employmentType: string | null;
  description: string | null;
}

export const careersConfig = {
  intro:
    "Explore current engineering and research opportunities at Logic Break Solutions.",
  hiringNotice:
    "Role descriptions and employment types shown below reflect strictly the details supplied in company briefs.",
  opportunities: [
    {
      id: "ai-ml-research-engineer",
      title: "AI / ML Research Engineer",
      employmentType: null,
      description: null,
    },
    {
      id: "full-stack-cloud-architect",
      title: "Full-Stack Cloud Architect",
      employmentType: null,
      description: null,
    },
    {
      id: "bci-signal-processing-fellow",
      title: "BCI & Signal Processing Fellow",
      employmentType: null,
      description: null,
    },
  ] satisfies CareerOpportunity[],
};

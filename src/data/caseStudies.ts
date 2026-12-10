import data from "@/content/case-studies.json";

/**
 * Long-form write-ups for projects flagged `caseStudy` in projects.ts.
 * Only state what the project actually does; no invented metrics. When numbers
 * arrive, add them to `results`.
 */
export interface CaseStudy {
  id: string;
  headline: string;
  role: string;
  timeline: string;
  stack: string;
  badges: string[];
  problem: string;
  approach: string;
  /** Pipeline stages, drawn left to right as a flow. */
  flow: { label: string; detail?: string }[];
  decisions: { title: string; body: string }[];
  results: string[];
}

/** Edited in the admin (/admin) or in src/content/case-studies.json. */
export const caseStudies = data.caseStudies as CaseStudy[];

export const getCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);

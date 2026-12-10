import certData from "@/content/certificates.json";
import educationData from "@/content/education.json";
import jobData from "@/content/experience.json";

export interface Job {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
  /** One-line summary shown instead of bullets when there are none. */
  summary?: string;
  /** Shows a "Promoted" badge next to the role. */
  promoted?: boolean;
}

/** Newest first. Edited in the admin (/admin) or in src/content/experience.json. */
export const experiences = jobData.jobs as Job[];

export interface Education {
  degree: string;
  institution: string;
  years: string;
  gpa: string;
  /** The first one is shown on the final-year project card. */
  achievements: string[];
  /** The final-year project, shown next to the degree with a link to its case study. */
  projectLead: { project: string; caseStudyId: string; summary: string };
}

export const education: Education = educationData;

export interface Certificate {
  name: string;
  issuer: string;
  /** Completion month, as printed on the certificate. */
  date: string;
  hours: number;
  /** Short skill tag on the card. */
  tag: string;
  file: string;
  /** First page of the PDF, rendered large for the hover preview and the popup. */
  image: string;
}

/** Most relevant first. Issuer, dates and hours are read from the certificate PDFs. */
export const certifications = certData.certificates as Certificate[];

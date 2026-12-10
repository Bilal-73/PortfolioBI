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

export const experiences: Job[] = [
  {
    role: "AI Engineer",
    company: "TEO",
    location: "Islamabad",
    duration: "Sep 2026 – Now",
    promoted: true,
    highlights: [
      "Building RAG workflows with a focus on retrieval and answer quality",
      "Designing LangChain pipelines meant to hold up in production",
      "Developing agentic systems with tool use, planning and orchestration",
      "Working with a Danish product team on applied AI delivery",
    ],
  },
  {
    role: "AI Associate Software Engineer",
    company: "TEO",
    location: "Islamabad",
    duration: "Jun – Aug 2026",
    highlights: [],
    summary: "Joined TEO's AI team and was promoted to AI Engineer after three months.",
  },
  {
    role: "AI Intern",
    company: "Systems Limited",
    location: "Islamabad",
    duration: "Feb – May 2026",
    highlights: [
      "Built end-to-end NLP pipelines, from raw data to LLM integration",
      "Migrated an Azure Bot Framework bot to the Azure Agent SDK",
      "Ran NLP training sessions and workshops for the team",
      "Documented how NLP methods evolved and which practices to keep",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Nueroticure",
    location: "Hybrid",
    duration: "Jun – Aug 2025",
    highlights: [
      "Developed AI features for internal applications in Python",
      "Connected backend models to a React front end for real-time use",
      "Built automation pipelines with n8n and cloud services",
    ],
  },
  {
    role: "Tech Intern",
    company: "Forhopp",
    location: "Remote",
    duration: "Jun – Aug 2025",
    highlights: [
      "Built React applications and internal dashboards",
      "Integrated backend APIs and databases",
      "Set up workflow automation with n8n",
    ],
  },
];

export const education = {
  degree: "BS Computer Science, AI specialisation",
  institution: "PMAS Arid Agriculture University",
  years: "2022 – 2026",
  gpa: "3.89",
  achievements: ["Best Final Year Project Award", "Runner-up, university coding competition", "Scholarship recipient"],
  /** The final-year project, shown next to the degree with a link to its case study. */
  projectLead: {
    project: "NS-VQA",
    caseStudyId: "ns-vqa",
    summary: "Neural perception plus symbolic reasoning. Owned the architecture and the team's coding standards.",
  },
};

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
export const certifications: Certificate[] = [
  {
    name: "Designing Agentic Systems with LangChain",
    issuer: "DataCamp",
    date: "Mar 2026",
    hours: 3,
    tag: "Agents",
    file: "/Certifcates/Designing Agentic Systems with LangChain.pdf",
    image: "/Certifcates/thumbs/agentic-langchain-large.jpg",
  },
  {
    name: "Fine-Tuning with Llama 3",
    issuer: "DataCamp",
    date: "Mar 2026",
    hours: 2,
    tag: "LLMs",
    file: "/Certifcates/Fine-Tuning with Llama 3.pdf",
    image: "/Certifcates/thumbs/llama3-large.jpg",
  },
  {
    name: "Understanding Cloud Computing",
    issuer: "DataCamp",
    date: "Mar 2026",
    hours: 2,
    tag: "Cloud",
    file: "/Certifcates/Understanding Cloud Computing.pdf",
    image: "/Certifcates/thumbs/cloud-large.jpg",
  },
  {
    name: "Introduction to Python",
    issuer: "DataCamp",
    date: "Feb 2026",
    hours: 4,
    tag: "Python",
    file: "/Certifcates/IntroductionToPythonDataCamp.pdf",
    image: "/Certifcates/thumbs/python-large.jpg",
  },
];

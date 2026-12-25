import { caseStudies } from "@/data/caseStudies";
import { certifications, education, experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { posts } from "@/data/blog";

/**
 * One small index over the site's own content, shared by the search window, the ⌘K
 * palette and the chatbot. Nothing leaves the browser and there is no language model:
 * questions are answered by hand-written presets (built from the data) or by
 * IDF-weighted keyword retrieval over chunks of the content, always with sources.
 */

export interface Source {
  label: string;
  href: string;
}
export interface Answer {
  /** Plain text; "[n]" marks a citation of sources[n-1]. */
  text: string;
  sources: Source[];
}

/* ---------------- retrieval ---------------- */

interface Chunk {
  label: string;
  href: string;
  text: string;
  words: string[];
}

const STOP = new Set(
  "a an the and or of to in on for with is are was were be been do does did you your i me my it its this that what which who how have has had can could would will about any from at by as so if he his him bilal tell show".split(" "),
);
export const tokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/[.-]+$/, ""))
    .filter((w) => w.length > 1 && !STOP.has(w));

const SYN: Record<string, string[]> = {
  hire: ["freelance", "opportunities", "email", "contact"],
  job: ["engineer", "intern", "teo"],
  work: ["teo", "projects", "experience"],
  cv: ["vision", "yolo", "detection"],
  llm: ["openai", "langchain", "rag"],
  rag: ["retrieval", "qdrant", "citations"],
  blind: ["visually", "impaired"],
  study: ["university", "gpa", "bs"],
  degree: ["bs", "university", "gpa"],
  school: ["university", "gpa"],
  contact: ["email", "linkedin"],
  stack: ["python", "langchain", "fastapi"],
  vector: ["qdrant", "embeddings"],
  database: ["qdrant", "redis", "sql"],
  promoted: ["promoted", "associate"],
  agent: ["agents", "agentic", "tool"],
  vision: ["yolo", "camera", "detection"],
};

const projectHref = (p: Project) => (p.caseStudy ? `/work/${p.id}` : "/#work");

function buildChunks(): Chunk[] {
  const current = experiences[0];
  const raw: Omit<Chunk, "words">[] = [
    {
      label: "About",
      href: "/#top",
      text: `${profile.name} is an ${profile.currentRole} at ${profile.currentCompany} in ${profile.location}. He builds RAG systems, agentic systems and computer vision, from the notebook to production.`,
    },
    ...projects.map((p) => {
      const cs = caseStudies.find((c) => c.id === p.id);
      return {
        label: p.title,
        href: projectHref(p),
        text: `${p.title}: ${p.description} Built with ${p.technologies.join(", ")}.${cs ? " " + cs.approach : ""}`,
      };
    }),
    ...experiences.map((j) => ({
      label: `${j.role} · ${j.company}`,
      href: "/#experience",
      text: `${j.role} at ${j.company} (${j.duration}). ${j.highlights.length ? j.highlights.join(". ") + "." : (j.summary ?? "")}`,
    })),
    {
      label: "Education",
      href: "/#education",
      text: `${education.degree} at ${education.institution} (${education.years}), CGPA ${education.gpa}. ${education.achievements.join(", ")}. Led the final-year project team on ${education.projectLead.project}: ${education.projectLead.summary}`,
    },
    {
      label: "Certificates",
      href: "/#education",
      text: `Certificates: ${certifications.map((c) => `${c.name} (${c.issuer}, ${c.date})`).join(", ")}.`,
    },
    ...skillGroups.map((g) => ({ label: `Specs · ${g.label}`, href: "/#specs", text: `${g.label}: ${g.items.join(", ")}.` })),
    ...posts.map((p) => ({ label: `Blog · ${p.title}`, href: `/blog/${p.slug}`, text: `${p.title}. ${p.summary} ${p.tags.join(", ")}` })),
    {
      label: "Contact",
      href: "/#contact",
      text: `Open to AI engineering roles and freelance work. Email ${profile.email}, or find ${profile.name.split(" ")[0]} on GitHub and LinkedIn. Freelance covers AI and ML development, web applications, data analysis and consultation; the first call is free.`,
    },
  ];
  return raw.map((c) => ({ ...c, words: tokens(`${c.label} ${c.text}`) }));
}

let chunkCache: Chunk[] | null = null;
const chunks = () => (chunkCache ??= buildChunks());

function retrieve(q: string, k = 3) {
  const all = chunks();
  const df: Record<string, number> = {};
  all.forEach((c) => new Set(c.words).forEach((w) => (df[w] = (df[w] || 0) + 1)));
  const idf = (w: string) => Math.log(1 + all.length / (df[w] || all.length));
  let qt = tokens(q);
  qt = qt.concat(...qt.map((w) => SYN[w] || []));
  return all
    .map((c) => {
      const set = new Set(c.words);
      let s = 0;
      for (const w of qt) {
        if (set.has(w)) s += idf(w);
        else if (w.length > 3 && c.words.some((x) => x.startsWith(w))) s += idf(w) * 0.5;
      }
      return { c, s: s / (1 + c.words.length * 0.012) };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map((x) => x.c);
}

/* ---------------- hand-written answers ---------------- */

export interface Preset {
  q: string;
  /** Words that point at this preset when a visitor types their own question. */
  keys: string[];
  answer: () => Answer;
}

const firstName = profile.name.split(" ")[0];
const byId = (id: string) => projects.find((p) => p.id === id);
const src = (label: string, href: string): Source => ({ label, href });

export const PRESETS: Preset[] = [
  {
    q: `What does ${firstName} do at ${profile.currentCompany}?`,
    keys: ["teo", "current", "role", "doing", "now"],
    answer: () => {
      const j = experiences[0];
      return {
        text: `He's an ${j.role} at ${j.company} in ${j.location}${j.promoted ? ", promoted after joining as an AI Associate Software Engineer" : ""} [1]. ${j.highlights.slice(0, 3).join(". ")} [1].`,
        sources: [src(`Experience · ${j.company}`, "/#experience")],
      };
    },
  },
  {
    q: "What has he built with RAG?",
    keys: ["rag", "retrieval", "documents", "pdf"],
    answer: () => {
      const rag = projects.filter((p) => p.category === "RAG");
      return {
        text:
          rag.map((p, i) => `${p.title}: ${p.oneLiner.replace(/[[\]]/g, "")} [${i + 1}]`).join(" ") +
          ` At ${experiences[0].company} he builds RAG workflows focused on retrieval and answer quality [${rag.length + 1}].`,
        sources: [...rag.map((p) => src(p.title, projectHref(p))), src(`Experience · ${experiences[0].company}`, "/#experience")],
      };
    },
  },
  {
    q: "Any computer vision work?",
    keys: ["vision", "cv", "yolo", "camera", "image", "face", "video"],
    answer: () => {
      const cv = projects.filter((p) => p.category === "Computer vision");
      return {
        text: cv.map((p, i) => `${p.title}: ${p.oneLiner.replace(/[[\]]/g, "")}${p.proof ? ` (${p.proof})` : ""} [${i + 1}]`).join(" "),
        sources: cv.map((p) => src(p.title, projectHref(p))),
      };
    },
  },
  {
    q: "What's his best project?",
    keys: ["best", "favourite", "favorite", "proud", "award", "fyp"],
    answer: () => {
      const p = byId(education.projectLead.caseStudyId) ?? projects[0];
      return {
        text: `${p.title}. ${p.description.split(". ").slice(0, 2).join(". ")}. It won the ${education.achievements[0]} [1][2].`,
        sources: [src(p.title, projectHref(p)), src("Education", "/#education")],
      };
    },
  },
  {
    q: "Where did he study?",
    keys: ["study", "studied", "education", "degree", "university", "gpa", "cgpa"],
    answer: () => ({
      text: `${education.degree} at ${education.institution}, ${education.years}, with a CGPA of ${education.gpa} [1]. ${education.achievements.join(", ")} [1].`,
      sources: [src("Education", "/#education")],
    }),
  },
  {
    q: "What's his stack?",
    keys: ["stack", "tools", "skills", "tech", "frameworks", "languages"],
    answer: () => ({
      text: skillGroups.map((g, i) => `${g.label}: ${g.items.join(", ")} [${i + 1}].`).join(" "),
      sources: skillGroups.map((g) => src(`Specs · ${g.label}`, "/#specs")),
    }),
  },
  {
    q: `Can I hire ${firstName}?`,
    keys: ["hire", "hiring", "freelance", "available", "contact", "email", "work with"],
    answer: () => ({
      text: `Yes. He's open to AI engineering roles and freelance work. Email ${profile.email} [1], or see how paid projects work: the first call is free and you get a fixed quote after scoping [2].`,
      sources: [src("Contact", "/#contact"), src("Paid projects", "/paid-projects")],
    }),
  },
];

/** Best preset for a free-text question, if one clearly fits. */
function matchPreset(q: string): Preset | undefined {
  const s = q.toLowerCase().replace(/[?!.]/g, "").trim();
  const exact = PRESETS.find((p) => p.q.toLowerCase().replace(/[?!.]/g, "") === s);
  if (exact) return exact;
  const t = new Set(tokens(s));
  let best: Preset | undefined;
  let score = 0;
  for (const p of PRESETS) {
    const n = p.keys.filter((k) => (k.includes(" ") ? s.includes(k) : t.has(k))).length;
    if (n > score) {
      best = p;
      score = n;
    }
  }
  return score > 0 ? best : undefined;
}

/** "Does he know Qdrant?": a skill named in the question gets a direct yes, with the projects that use it. */
function matchSkill(q: string): Answer | null {
  const s = ` ${q.toLowerCase().replace(/[?!.,]/g, " ")} `;
  for (const g of skillGroups) {
    for (const item of g.items) {
      const name = item.toLowerCase();
      if (name.length < 3 || !s.includes(` ${name} `)) continue;
      const used = projects.filter((p) => p.technologies.some((t) => t.toLowerCase().includes(name)));
      const list = used.slice(0, 4);
      return {
        text:
          `Yes. ${item} is part of his ${g.label} toolkit [1]` +
          (list.length ? `, used in ${list.map((p, i) => `${p.title} [${i + 2}]`).join(", ")}.` : "."),
        sources: [src(`Specs · ${g.label}`, "/#specs"), ...list.map((p) => src(p.title, projectHref(p)))],
      };
    }
  }
  return null;
}

/** Answers a question from the site's content. Returns null when nothing matches. */
export function answer(q: string): Answer | null {
  const skill = matchSkill(q);
  if (skill) return skill;
  const preset = matchPreset(q);
  if (preset) return preset.answer();
  const hits = retrieve(q);
  if (!hits.length) return null;
  const first = hits[0].text.split(/(?<=\.)\s/).slice(0, 2).join(" ");
  return { text: `${first} [1]`, sources: hits.map((h) => src(h.label, h.href)) };
}

/* ---------------- items for the search window / ⌘K ---------------- */

export type Glyph =
  | "graph" | "docs" | "page" | "face" | "mail" | "fields" | "flow" | "boxes" | "term" | "langs" | "chat" | "hub"
  | "q" | "hash" | "arrow" | "file" | "gh" | "copy" | "pen";

export interface Item {
  group: "Ask" | "Projects" | "Skills" | "Sections" | "Blog" | "Actions";
  title: string;
  tag: string;
  glyph: Glyph;
  /** Icon hue; "brand" = the accent colour; undefined = grey. */
  hue?: number | "brand";
  keywords: string;
  project?: Project;
  preset?: Preset;
  skill?: string;
  /** Route or "/#section" to open. */
  href?: string;
  external?: boolean;
  action?: "copy-email" | "resume";
}

export const SECTIONS: [string, string][] = [
  ["Work", "work"],
  ["How I build", "how"],
  ["Experience", "experience"],
  ["Compare projects", "compare"],
  ["Tech specs", "specs"],
  ["Education", "education"],
  ["GitHub activity", "github"],
  ["Contact", "contact"],
];

let itemCache: Item[] | null = null;
export function items(): Item[] {
  if (itemCache) return itemCache;
  const skills = [...new Set(skillGroups.flatMap((g) => g.items))];
  itemCache = [
    ...PRESETS.map((p): Item => ({ group: "Ask", title: p.q, tag: "Question", glyph: "q", hue: "brand", keywords: p.keys.join(" "), preset: p })),
    ...projects.map(
      (p): Item => ({
        group: "Projects",
        title: p.title,
        tag: p.caseStudy ? "Case study" : "Project",
        glyph: p.viz,
        hue: p.hue,
        keywords: `${p.category} ${p.technologies.join(" ")} ${p.oneLiner} ${p.area}`.toLowerCase(),
        project: p,
        href: p.caseStudy ? `/work/${p.id}` : p.links[0]?.url,
        external: !p.caseStudy && !!p.links[0],
      }),
    ),
    ...posts.map((p): Item => ({ group: "Blog", title: p.title, tag: "Post", glyph: "pen", hue: 210, keywords: `${p.summary} ${p.tags.join(" ")}`.toLowerCase(), href: `/blog/${p.slug}` })),
    ...skills.map((s): Item => ({ group: "Skills", title: s, tag: "Skill", glyph: "hash", keywords: s.toLowerCase(), skill: s, href: "/#specs" })),
    ...SECTIONS.map(([t, id]): Item => ({ group: "Sections", title: t, tag: "Jump", glyph: "arrow", keywords: t.toLowerCase(), href: `/#${id}` })),
    { group: "Sections", title: "Blog", tag: "Page", glyph: "pen", keywords: "blog posts writing articles", href: "/blog" },
    { group: "Sections", title: "Paid projects", tag: "Page", glyph: "arrow", keywords: "freelance hire paid", href: "/paid-projects" },
    { group: "Actions", title: "Copy email address", tag: "Action", glyph: "copy", hue: "brand", keywords: "email contact mail", action: "copy-email" },
    { group: "Actions", title: "Open résumé", tag: "Action", glyph: "file", hue: "brand", keywords: "resume cv pdf", action: "resume" },
    { group: "Actions", title: "Open GitHub", tag: "Action", glyph: "gh", hue: "brand", keywords: "github code repos", href: profile.github, external: true },
    { group: "Actions", title: "Open LinkedIn", tag: "Action", glyph: "arrow", hue: "brand", keywords: "linkedin profile", href: profile.linkedin, external: true },
  ];
  return itemCache;
}

/** Items matching every word of the query. An empty query shows questions and projects. */
export function search(q: string): Item[] {
  const all = items();
  const s = q.trim().toLowerCase();
  if (!s) return all.filter((i) => i.group === "Ask" || i.group === "Projects").slice(0, 12);
  const words = s.split(/\s+/);
  return all.filter((i) => {
    const hay = `${i.title.toLowerCase()} ${i.keywords} ${i.group.toLowerCase()}`;
    return words.every((w) => hay.includes(w));
  });
}

/** Projects whose stack mentions a skill (case-insensitive). */
export const projectsUsing = (skill: string) =>
  projects.filter((p) => p.technologies.some((t) => t.toLowerCase().includes(skill.toLowerCase())));

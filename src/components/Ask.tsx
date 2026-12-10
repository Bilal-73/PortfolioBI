import { FormEvent, useMemo, useRef, useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { certifications, education, experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { prefersReducedMotion } from "@/lib/motion";
import { SectionLabel } from "./Section";

/**
 * "Ask my portfolio": a tiny keyword-retrieval demo over the site's own content.
 * It chunks src/data, scores chunks by IDF-weighted keyword overlap (plus a few synonyms),
 * shows the top matches with scores and answers from the best one. Preset questions
 * have hand-written answers that cite their chunks. Nothing leaves the browser.
 */
interface Chunk {
  t: string;
  href: string;
  x: string;
  k: string[];
}
interface Hit {
  c: Chunk;
  n: number;
}
type Line = { kind: "user" | "sys" | "ans"; text: string } | { kind: "hits"; hits: Hit[] };

const STOP = new Set(
  "a an the and or of to in on for with is are was were be been do does did you your i me my it its this that what which who how have has had can could would will about any from at by as so if".split(" "),
);
const tok = (s: string) =>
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
};

const current = experiences[0];
const PRESETS: { q: string; a: string; cite: string[] }[] = [
  {
    q: "whoami",
    a: `${profile.name}, an AI engineer in Islamabad. He's an ${current.role} at ${current.company} (promoted from AI Associate Software Engineer after three months), finished a BS in Computer Science (AI) with a ${education.gpa} GPA, and his final-year project won Best Final Year Project.`,
    cite: ["About", `${current.role} · ${current.company}`, "Education"],
  },
  {
    q: "what are you building?",
    a: `At ${current.company}: RAG workflows focused on retrieval and answer quality, LangChain pipelines meant to hold up in production, and agentic systems with tool use and planning, working with a Danish product team.`,
    cite: [`${current.role} · ${current.company}`, "LangChain Agents"],
  },
  {
    q: "best project?",
    a: "Neuro-Symbolic VQA. A voice-driven assistant for blind and visually impaired users: the phone captures a frame, you ask out loud, and a hybrid engine answers from a scene graph built over YOLO detections. It won Best Final Year Project.",
    cite: ["Neuro-Symbolic Visual Question Answering", "Education"],
  },
  {
    q: "can I hire you?",
    a: `Yes. Bilal is open to new opportunities and freelance projects. Email ${profile.email}, or see how he works on paid projects (first call free, fixed quote after scoping).`,
    cite: ["Contact"],
  },
  {
    q: "what's your stack?",
    a: "Python first. LangChain, Hugging Face Transformers, PyTorch and YOLO for models; FastAPI and Flask for services; Qdrant, Redis and SQL Server for data; Azure OpenAI and Docker for deployment; React and Streamlit on the front end.",
    cite: ["Stack · AI & ML", "Stack · Frameworks", "Stack · Data & infra"],
  },
];

function buildChunks(): Chunk[] {
  const raw: Omit<Chunk, "k">[] = [
    {
      t: "About",
      href: "#about",
      x: `${profile.name} is an AI engineer in ${profile.location}. Most of his work sits where language models meet real data: RAG workflows and agentic systems with LangChain, retrieval that returns the right passage, and agents that plan and call tools reliably.`,
    },
    ...projects.map((p) => {
      const cs = caseStudies.find((c) => c.id === p.id);
      return {
        t: p.title,
        href: p.caseStudy ? `/work/${p.id}` : "#work",
        x: `${p.title}: ${p.description} Built with ${p.technologies.join(", ")}.${cs ? " " + cs.approach : ""}`,
      };
    }),
    ...experiences.map((j) => ({
      t: `${j.role} · ${j.company}`,
      href: "#experience",
      x: `${j.role} at ${j.company} (${j.duration}). ${j.highlights.length ? j.highlights.join(". ") + "." : j.summary ?? ""}`,
    })),
    {
      t: "Education",
      href: "#experience",
      x: `${education.degree} at ${education.institution} (${education.years}), ${education.gpa} GPA. ${education.achievements.join(", ")}. Led the final-year project team on ${education.projectLead.project}: ${education.projectLead.summary} Certificates: ${certifications.map((c) => c.name).join(", ")}.`,
    },
    ...skillGroups.map((g) => ({ t: `Stack · ${g.label}`, href: "#stack", x: `${g.label}: ${g.items.join(", ")}.` })),
    {
      t: "Contact",
      href: "#contact",
      x: `Open to new opportunities and freelance projects. Email ${profile.email}, or find Bilal on GitHub and LinkedIn. Freelance: paid projects in AI and ML development, web applications, data analysis and consultation. First call is free; fixed quote after scoping; priced per project; support available after delivery.`,
    },
  ];
  return raw.map((c) => ({ ...c, k: tok(`${c.t} ${c.x}`) }));
}

function retrieve(chunks: Chunk[], q: string): Hit[] {
  const df: Record<string, number> = {};
  chunks.forEach((c) => new Set(c.k).forEach((w) => (df[w] = (df[w] || 0) + 1)));
  const idf = (w: string) => Math.log(1 + chunks.length / (df[w] || chunks.length));
  let qt = tok(q);
  qt = qt.concat(...qt.map((w) => SYN[w] || []));
  const scored = chunks
    .map((c) => {
      const set = new Set(c.k);
      let s = 0;
      for (const w of qt) {
        if (set.has(w)) s += idf(w);
        else if (w.length > 3 && c.k.some((k) => k.startsWith(w))) s += idf(w) * 0.5;
      }
      return { c, s: s / (1 + c.k.length * 0.012) };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);
  const mx = scored[0]?.s || 1;
  return scored.map((x) => ({ c: x.c, n: Math.min(0.99, 0.55 + (0.44 * x.s) / mx) }));
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, prefersReducedMotion() ? 0 : ms));

export function Ask() {
  const chunks = useMemo(buildChunks, []);
  const [lines, setLines] = useState<Line[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const log = useRef<HTMLDivElement>(null);

  const push = (l: Line) =>
    setLines((ls) => {
      requestAnimationFrame(() => log.current && (log.current.scrollTop = log.current.scrollHeight));
      return [...ls, l];
    });

  async function ask(q: string) {
    if (busy || !q.trim()) return;
    setBusy(true);
    const preset = PRESETS.find((p) => p.q.replace("?", "") === q.trim().toLowerCase().replace("?", ""));
    push({ kind: "user", text: q });
    const t0 = performance.now();
    push({ kind: "sys", text: "retrieving…" });
    await wait(420);
    const hits: Hit[] = preset
      ? preset.cite.map((t, i) => ({ c: chunks.find((c) => c.t === t) ?? chunks[0], n: 0.97 - i * 0.06 }))
      : retrieve(chunks, q);
    const answer = preset
      ? preset.a
      : hits.length
        ? hits[0].c.x.split(/(?<=\.)\s/).slice(0, 2).join(" ")
        : "Nothing on this page matches that. Try asking about RAG, a project, experience, the stack, or hiring.";
    setLines((ls) => [
      ...ls.slice(0, -1),
      { kind: "sys", text: `${hits.length} chunk${hits.length === 1 ? "" : "s"} · ${Math.round(performance.now() - t0)}ms` },
      ...(hits.length ? [{ kind: "hits" as const, hits }] : []),
      { kind: "ans" as const, text: "" },
    ]);
    for (let i = 0; i <= answer.length; i += 3) {
      const part = answer.slice(0, i);
      setLines((ls) => [...ls.slice(0, -1), { kind: "ans", text: part }]);
      if (log.current) log.current.scrollTop = log.current.scrollHeight;
      await wait(12);
    }
    setLines((ls) => [...ls.slice(0, -1), { kind: "ans", text: answer }]);
    setBusy(false);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = input;
    setInput("");
    ask(q);
  };

  return (
    <section className="ask" id="ask">
      <SectionLabel index="04">Ask</SectionLabel>
      <div className="ask-grid">
        <div data-reveal>
          <h2 className="big-title">
            Ask my <em>portfolio</em>.
          </h2>
          <p className="ask-lede">
            A tiny retrieval demo running in your browser. It splits this page into chunks, scores them against your question, shows what it
            found and answers from it.
          </p>
          <ol className="ask-how mono">
            <li>
              <b>01</b>Chunk the page
            </li>
            <li>
              <b>02</b>Score by keyword overlap
            </li>
            <li>
              <b>03</b>Answer from the top matches, with sources
            </li>
          </ol>
        </div>
        <div className="con" data-reveal style={{ ["--d" as string]: ".1s" }}>
          <div className="con-bar mono">
            <i />
            <i />
            <i />
            <span>bilal@portfolio ~ rag</span>
          </div>
          <div className="log" ref={log} aria-live="polite">
            <p className="sys">ready · {chunks.length} chunks indexed. Pick a question or type your own.</p>
            {lines.map((l, i) =>
              l.kind === "hits" ? (
                <p className="hits" key={i}>
                  {l.hits.map((h) => (
                    <a key={h.c.t} href={h.c.href}>
                      {h.c.t} <b>{h.n.toFixed(2)}</b>
                    </a>
                  ))}
                </p>
              ) : (
                <p className={l.kind === "user" ? "u" : l.kind} key={i}>
                  {l.text}
                </p>
              ),
            )}
          </div>
          <div className="presets">
            {PRESETS.map((p) => (
              <button type="button" key={p.q} onClick={() => ask(p.q)} disabled={busy}>
                {p.q}
              </button>
            ))}
          </div>
          <form className="ask-form" onSubmit={submit}>
            <input value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" placeholder="e.g. have you used Qdrant?" aria-label="Ask a question" />
            <button type="submit" disabled={busy}>
              Ask
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { education } from "@/data/experience";
import { projects } from "@/data/projects";
import { SectionLabel } from "./Section";

/** Words wrapped in *asterisks* light up in lime as you scroll. */
const bio =
  "AI engineer in Islamabad. Most of my work sits where language models meet real data. At TEO I design *RAG* workflows and *agentic* systems with *LangChain*: retrieval that returns the right passage, and agents that plan and call tools reliably. I led a *neuro-symbolic* visual question answering system that won *Best* *Final* *Year* *Project*, and I like small, well-scoped tools with logs that tell you why the model answered the way it did.";

const stats = [
  { n: Number(education.gpa), dec: 2, label: "GPA in BS CS (AI)" },
  { n: 4, label: "AI roles & internships" },
  { n: projects.length, label: "Projects on GitHub" },
  { n: 1, suf: "st", label: "Best Final Year Project" },
];

export function About() {
  const text = useRef<HTMLParagraphElement>(null);

  // Light the words up as the paragraph scrolls through the viewport.
  useEffect(() => {
    const p = text.current;
    if (!p) return;
    const words = [...p.querySelectorAll<HTMLElement>(".w")];
    const on = () => {
      const r = p.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3)));
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <section className="about" id="about">
      <SectionLabel index="01">About</SectionLabel>
      <p className="about-text" ref={text}>
        {bio.split(/\s+/).map((w, i) => {
          const key = w.startsWith("*");
          return (
            <span key={i}>
              <span className={`w${key ? " key" : ""}`}>{w.replace(/\*/g, "")}</span>{" "}
            </span>
          );
        })}
      </p>
      <div className="stats">
        {stats.map((s, i) => (
          <div className="stat" data-reveal key={s.label} style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <div className="stat-num" data-count={s.n} data-dec={s.dec ?? 0} data-suf={s.suf ?? ""}>
              0
            </div>
            <div className="stat-label mono">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

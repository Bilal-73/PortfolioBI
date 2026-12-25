import { useEffect, useRef, useState } from "react";
import { clamp01, prefersReducedMotion } from "@/lib/motion";

/**
 * "How I build" as a live run: a terminal-like window (Raycast style) that runs the five
 * steps as you scroll. Steps go queued → running → done and each step's log lines type out.
 * The log describes what each step does; there are no measured numbers in it.
 */
type Line = { kind: "cmd" | "do" | "ok" | "tool"; text: string };
interface Step {
  name: string;
  text: string;
  log: Line[];
}

const cmd = (text: string): Line => ({ kind: "cmd", text });
const run = (text: string): Line => ({ kind: "do", text: `→ ${text}` });
const ok = (text: string): Line => ({ kind: "ok", text: `✓ ${text}` });
const tools = (...t: string[]): Line => ({ kind: "tool", text: `tools: ${t.join(" · ")}` });

const STEPS: Step[] = [
  {
    name: "Parse",
    text: "Pull text, tables and figures out of documents, so nothing useful is lost before retrieval even starts.",
    log: [cmd("$ run parse --input paper.pdf"), run("reading the PDF page by page"), ok("text blocks extracted"), ok("tables kept as tables, not flattened"), ok("figure captions kept"), tools("Docling", "CLIP")],
  },
  {
    name: "Retrieve",
    text: "Hybrid dense and sparse search, then reranking, so the right chunk wins and every answer can cite it.",
    log: [cmd('$ run retrieve --question "…"'), run("dense search over embeddings"), run("sparse keyword search"), run("merging both lists, then reranking"), ok("best chunk found, citation attached [3]"), tools("Qdrant", "Redis", "Azure OpenAI")],
  },
  {
    name: "Reason",
    text: "Agents that plan, pick a tool when they need one, and fall back to something simpler when they're unsure.",
    log: [cmd("$ run agent"), run("planning the steps"), run("does this need a tool? yes: retriever"), run("calling the retriever"), ok("answer drafted, fallback ready if unsure"), tools("LangChain", "tool use", "orchestration")],
  },
  {
    name: "Evaluate",
    text: "A golden question set, with retrieval and generation scored separately, so you know which half to fix.",
    log: [cmd("$ run eval --set golden_qa"), run("loading the golden question set"), run("scoring retrieval: right chunks fetched?"), run("scoring generation: faithful to them?"), ok("report written, each half scored on its own"), tools("RAGAS", "golden QA set")],
  },
  {
    name: "Ship",
    text: "Wrapped in an API, containerised and deployed, with logs that explain why each chunk was picked.",
    log: [cmd("$ run ship"), run("docker build"), run("FastAPI /ask endpoint up"), run("deploying to the cloud"), ok("live, with logs explaining every answer"), tools("FastAPI", "Docker", "Azure", "AWS")],
  },
];

export function HowIBuild() {
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let frame = 0;
    const on = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = track.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        setP(clamp01(-r.top / (r.height - innerHeight)));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  const finished = p >= 0.999;
  const raw = p * STEPS.length;
  const k = Math.min(STEPS.length - 1, Math.floor(raw));
  const step = STEPS[k];
  // Lines appear over the first ~75% of each step's share of the scroll.
  const shown = finished ? step.log.length : Math.max(1, Math.ceil(Math.min(1, raw - k) * 1.3 * step.log.length));
  const state = (i: number) => (finished || i < k ? "done" : i === k ? "on" : "queued");

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((el.offsetHeight - innerHeight) * (i + 0.5)) / STEPS.length, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="story" id="how">
      <div className="story-head">
        <div className="eb c">How I build</div>
        <h2 className="h2">
          From a messy PDF
          <br />
          to a <span>shipped answer.</span>
        </h2>
        <p className="lede c">The same five steps sit behind most of what I build. Scroll to run them.</p>
      </div>
      <div className="run-track" ref={track}>
        <div className="run-sticky">
          <div className="run-glow" aria-hidden />
          <div className="run-win">
            <div className="run-top">
              <span className="run-dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <b>pipeline</b>
              <span className="run-path">· bilal-imran / how-i-build</span>
              <span className={`run-st${finished ? " done" : ""}`}>
                <i aria-hidden />
                {finished ? "shipped" : "running"}
              </span>
            </div>
            <div className="run-body">
              <ol className="run-steps" aria-label="Steps">
                {STEPS.map((s, i) => {
                  const st = state(i);
                  return (
                    <li key={s.name}>
                      <button type="button" className={`run-s ${st}`} onClick={() => jump(i)} aria-current={st === "on" ? "step" : undefined}>
                        <span className="ico" aria-hidden>
                          {st === "done" ? "✓" : st === "on" ? "●" : "○"}
                        </span>
                        {s.name}
                        <small>{st === "on" ? "running" : st}</small>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div className="run-main">
                <div className="run-head">
                  <small>STEP {String(k + 1).padStart(2, "0")}</small>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </div>
                <div className="run-log" aria-live="polite">
                  {step.log.map((l, i) => (
                    <div key={`${k}-${i}`} className={`${l.kind}${i < shown ? " in" : ""}${i === shown - 1 && !finished ? " cur" : ""}`}>
                      {l.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="run-foot">
              <span>{finished ? "All 5 steps done" : `Step ${k + 1} of ${STEPS.length}`}</span>
              <div className="run-bar" aria-hidden>
                <i style={{ transform: `scaleX(${p})` }} />
              </div>
              <span className="run-hint">scroll to run</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

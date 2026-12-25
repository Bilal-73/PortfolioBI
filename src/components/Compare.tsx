import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, type Project } from "@/data/projects";
import { Glyph } from "./ProjectArt";
import { hueStyle } from "@/lib/hue";

function VCard({ p, other }: { p: Project; other: Project }) {
  const both = new Set(other.technologies.map((t) => t.toLowerCase()));
  const cta = p.caseStudy ? "Read the case study →" : "View project →";
  return (
    <article className="vcard">
      <div className="art gradient" style={hueStyle(p.hue)}>
        <small>{p.category}</small>
        <Glyph name={p.viz} strokeWidth={1.4} />
        <h3>{p.title}</h3>
      </div>
      <div className="b">
        <div className="io">
          <div>
            <span className="lbl">In</span>
            <span>{p.input}</span>
          </div>
          <i aria-hidden>→</i>
          <div>
            <span className="lbl">Out</span>
            <span>{p.output}</span>
          </div>
        </div>
        <div>
          <span className="lbl">Key idea</span>
          <div className="key">{p.keyIdea}</div>
        </div>
        {p.proof ? <span className="proof">✓ {p.proof}</span> : <span className="proof none">No evaluation published yet</span>}
        <div>
          <span className="lbl">Stack</span>
          <ul className="chips">
            {p.technologies.map((t) => (
              <li key={t} className={`chip${both.has(t.toLowerCase()) ? " both" : ""}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        {p.caseStudy ? (
          <Link className="open" to={`/work/${p.id}`}>
            {cta}
          </Link>
        ) : p.links[0] ? (
          <a className="open" href={p.links[0].url} target="_blank" rel="noopener noreferrer">
            {cta}
          </a>
        ) : null}
      </div>
    </article>
  );
}

const DEFAULT = ["medical-rag", "doculens"];

/** Two projects head to head. Tapping a chip replaces the slot that was changed longest ago. */
export function Compare() {
  const [slots, setSlots] = useState<string[]>(() => {
    const ids = DEFAULT.filter((id) => projects.some((p) => p.id === id));
    return ids.length === 2 ? ids : projects.slice(0, 2).map((p) => p.id);
  });
  const [next, setNext] = useState(1);
  if (projects.length < 2) return null;
  const [a, b] = slots.map((id) => projects.find((p) => p.id === id)!);
  const common = a.technologies.filter((t) => b.technologies.some((u) => u.toLowerCase() === t.toLowerCase()));

  const pick = (id: string) => {
    if (slots.includes(id)) return;
    setSlots((s) => s.map((x, i) => (i === next ? id : x)));
    setNext((n) => 1 - n);
  };

  return (
    <section className="compare" id="compare">
      <div className="in">
        <div className="eb">Compare</div>
        <h2 className="h2">
          Which project <span>is which?</span>
        </h2>
        <p className="lede">Pick two and put them head to head.</p>
        <div className="vs-pick" role="group" aria-label="Projects to compare">
          {projects.map((p) => {
            const k = slots.indexOf(p.id);
            return (
              <button key={p.id} type="button" aria-pressed={k >= 0} onClick={() => pick(p.id)}>
                {k >= 0 ? <span className="slot">{"AB"[k]}</span> : <span className="dot" style={hueStyle(p.hue)} />}
                {p.title}
              </button>
            );
          })}
        </div>
        <p className="vs-hint">Tap a project to swap it in. Highlighted tools are used by both.</p>
        <div className="vs" aria-live="polite">
          <VCard key={a.id} p={a} other={b} />
          <div className="vs-mid" aria-hidden>
            <span>VS</span>
          </div>
          <VCard key={b.id} p={b} other={a} />
        </div>
        <p className="shared">
          {common.length ? (
            <>
              Both use <b>{common.join(", ")}</b>.
            </>
          ) : (
            "No tools in common: two different corners of the stack."
          )}
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { clamp01, pad2 } from "@/lib/motion";
import { ProjectViz } from "./ProjectViz";
import { SectionLabel } from "./Section";

/**
 * Selected work. Above 980px the section pins and the cards slide sideways as you
 * scroll down; below that they stack. Clicking a card turns it over to show a
 * one-liner and big buttons (case study, code), which are easier to hit than small links.
 */
/** "text [highlighted] text" → the bracketed part in the card colour. */
function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]*\])/).map((part, i) =>
        part.startsWith("[") ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export function Projects() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(1);
  /** The card that is turned over to show its one-liner and buttons (one at a time). */
  const [open, setOpen] = useState<string | null>(null);
  const fronts = useRef<Record<string, HTMLButtonElement | null>>({});
  const firsts = useRef<Record<string, HTMLElement | null>>({});

  const close = (id: string) => {
    setOpen(null);
    fronts.current[id]?.focus({ preventScroll: true });
  };

  // Move focus onto the back face once it is visible, so keyboard users land on the buttons.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firsts.current[open]?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const hs = wrap.current,
      tr = track.current;
    if (!hs || !tr) return;
    const size = () => {
      if (innerWidth <= 980) {
        hs.style.height = "";
        tr.style.transform = "";
        return;
      }
      hs.style.height = `${innerHeight + Math.max(0, tr.scrollWidth - innerWidth)}px`;
      on();
    };
    const on = () => {
      if (innerWidth <= 980) return;
      const r = hs.getBoundingClientRect();
      const len = hs.offsetHeight - innerHeight;
      const q = len > 0 ? clamp01(-r.top / len) : 0;
      tr.style.transform = `translate3d(${-q * Math.max(0, tr.scrollWidth - innerWidth)}px,0,0)`;
      bar.current?.style.setProperty("--p", String(q));
      setCurrent(Math.min(projects.length, 1 + Math.round(q * (projects.length - 1))));
    };
    const ro = new ResizeObserver(size);
    ro.observe(tr);
    addEventListener("resize", size);
    addEventListener("scroll", on, { passive: true });
    size();
    return () => {
      ro.disconnect();
      removeEventListener("resize", size);
      removeEventListener("scroll", on);
    };
  }, []);

  return (
    <section className="work" id="work">
      <div className="work-head">
        <SectionLabel index="02">Selected work</SectionLabel>
        <h2 className="big-title" data-reveal>
          From models that <em>see</em>
          <br />
          to agents that <em>ship</em>.
        </h2>
      </div>
      <div className="hscroll" ref={wrap}>
        <div className="hsticky">
          <div className="hprog mono">
            <span>{pad2(current)}</span>
            <span>/</span>
            <span>{pad2(projects.length)}</span>
            <i>
              <b ref={bar} />
            </i>
          </div>
          <div className="track" ref={track}>
            {projects.map((p, i) => {
              const isOpen = open === p.id;
              return (
                <article
                  className={`card card-flip${isOpen ? " is-open" : ""}`}
                  key={p.id}
                  style={{ ["--hue" as string]: p.hue }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && isOpen) close(p.id);
                  }}
                >
                  <div className="card-top mono">
                    <span>{pad2(i + 1)}</span>
                    <span>{p.area}</span>
                  </div>
                  <ProjectViz kind={p.viz} label={p.vizLabel} />
                  <h3 className="card-title">{p.title}</h3>
                  <p className="card-desc">{p.description}</p>
                  <ul className="tags">
                    {p.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="card-foot mono">
                    <span>{p.note}</span>
                    <span className="card-hint" aria-hidden>
                      Tap for links +
                    </span>
                  </div>
                  <button
                    type="button"
                    className="card-front-btn"
                    ref={(el) => (fronts.current[p.id] = el)}
                    aria-expanded={isOpen}
                    aria-controls={`card-back-${p.id}`}
                    data-cursor="Open"
                    onClick={() => setOpen(p.id)}
                  >
                    <span className="sr-only">Show links for {p.title}</span>
                  </button>
                  <div className="card-back" id={`card-back-${p.id}`} role="group" aria-label={`${p.title} links`}>
                    <div className="card-top mono">
                      <span>{pad2(i + 1)}</span>
                      <span>{p.area}</span>
                    </div>
                    <p className="card-oneliner">
                      <Highlight text={p.oneLiner} />
                    </p>
                    <div className="card-btns">
                      {p.caseStudy && (
                        <Link
                          className="card-btn is-primary"
                          to={`/work/${p.id}`}
                          ref={(el) => (firsts.current[p.id] = el)}
                          data-cursor="Read"
                        >
                          <span>Read the case study</span>
                          <span aria-hidden>→</span>
                        </Link>
                      )}
                      {p.links.map((l, j) => (
                        <a
                          key={l.url}
                          className={`card-btn${!p.caseStudy && j === 0 ? " is-primary" : ""}`}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          ref={!p.caseStudy && j === 0 ? (el) => (firsts.current[p.id] = el) : undefined}
                          data-cursor="Open"
                        >
                          <span>
                            {l.label} <small className="mono">· GitHub</small>
                          </span>
                          <span aria-hidden>↗</span>
                        </a>
                      ))}
                    </div>
                    <button type="button" className="card-back-btn mono" onClick={() => close(p.id)}>
                      ← Back
                    </button>
                  </div>
                </article>
              );
            })}
            <article className="card card-end">
              <p className="mono muted" style={{ margin: 0 }}>
                That's the highlights.
              </p>
              <h3 className="card-title">Want the details?</h3>
              <a className="btn-pill magnetic" href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                All repos on GitHub ↗
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

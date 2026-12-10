import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { clamp01, pad2 } from "@/lib/motion";
import { ProjectViz } from "./ProjectViz";
import { SectionLabel } from "./Section";

/**
 * Selected work. Above 980px the section pins and the cards slide sideways as you
 * scroll down; below that they stack. Cards with a case study link to /work/:id.
 */
export function Projects() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(1);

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
            {projects.map((p, i) => (
              <article className="card" key={p.id} style={{ ["--hue" as string]: p.hue }} data-cursor="View">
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
                  <nav>
                    {p.caseStudy && <Link to={`/work/${p.id}`}>Case study →</Link>}
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </nav>
                </div>
              </article>
            ))}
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

import { useEffect, useRef } from "react";
import { certifications, education, experiences } from "@/data/experience";
import { SectionLabel } from "./Section";

/** Jobs, then education and certificates, on one timeline whose line grows as you scroll. */
export function Experience() {
  const list = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => {
      const el = list.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      line.current?.style.setProperty("--p", String(p));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <section className="experience" id="experience">
      <SectionLabel index="03">Experience</SectionLabel>
      <h2 className="big-title" data-reveal>
        Where I've <em>shipped</em>.
      </h2>
      <div className="timeline" ref={list}>
        <div className="tline">
          <i ref={line} />
        </div>

        {experiences.map((job) => (
          <div className="tl-item" data-reveal key={`${job.role}-${job.duration}`}>
            <div className="tl-dot" />
            <div className="tl-when mono">{job.duration}</div>
            <div className="tl-body">
              <h3>
                {job.role} <span className="at">at</span> {job.company}
                {job.promoted && <span className="badge" style={{ marginLeft: 12 }}>Promoted</span>}
              </h3>
              {job.highlights.length > 0 ? (
                <ul className="tl-list">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}.</li>
                  ))}
                </ul>
              ) : (
                job.summary && <p>{job.summary}</p>
              )}
            </div>
          </div>
        ))}

        <div className="tl-item" data-reveal>
          <div className="tl-dot" />
          <div className="tl-when mono">{education.years}</div>
          <div className="tl-body">
            <h3>
              {education.degree} <span className="at">at</span> {education.institution}
            </h3>
            <p>
              {education.gpa} / 4.0 GPA · {education.achievements.slice(1).join(" · ")} <span className="badge" style={{ marginLeft: 6 }}>★ {education.achievements[0]}</span>
            </p>
          </div>
        </div>

        <div className="tl-item" data-reveal>
          <div className="tl-dot" />
          <div className="tl-when mono">Certificates</div>
          <div className="tl-body">
            <h3>Courses &amp; certificates</h3>
            <ul className="tl-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <a className="link" href={encodeURI(c.file)} target="_blank" rel="noopener noreferrer">
                    {c.name}
                  </a>{" "}
                  ↗
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

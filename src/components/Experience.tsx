import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { certifications, education, experiences } from "@/data/experience";
import { SectionLabel } from "./Section";

const ISSUER_MARK: Record<string, string> = { DataCamp: "/Certifcates/thumbs/datacamp-mark.png" };

/**
 * Jobs on a timeline whose line grows as you scroll, then education (with the
 * final-year project) and certificate cards. A certificate card shows the issuer's
 * logo, peeks the certificate on hover, and opens it large in a popup on click.
 */
export function Experience() {
  const list = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);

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

  useEffect(() => {
    const d = dialog.current;
    if (active !== null && d && !d.open) d.showModal();
  }, [active]);

  const fyp = education.projectLead;
  const cert = active === null ? null : certifications[active];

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
      </div>

      <div className="xp-edu" data-reveal>
        <div className="xp-edu-card">
          <p className="mono xp-kicker">Education · {education.years}</p>
          <h3>{education.degree.split(",")[0]}</h3>
          <p className="mono xp-mut">
            {education.degree.split(",").slice(1).join(",").trim()} · {education.institution}
          </p>
          <p className="xp-gpa">
            <b>{education.gpa}</b>
            <span className="mono">/ 4.0 GPA</span>
          </p>
          <ul className="xp-edu-list">
            {education.achievements.slice(1).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <div className="xp-fyp">
          <div>
            <p className="mono">★ {education.achievements[0]}</p>
            <h4>
              Led the team behind <em>{fyp.project}</em>.
            </h4>
            <p>{fyp.summary}</p>
          </div>
          <Link to={`/work/${fyp.caseStudyId}`} data-cursor="Read">
            <span>Read the case study</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <div className="xp-certs-head" data-reveal>
        <h3>
          Courses &amp; <em>certificates</em>
        </h3>
        <p className="mono">Hover to peek · click to open</p>
      </div>
      <div className="xp-certs">
        {certifications.map((c, i) => (
          <button
            type="button"
            className="xp-cert"
            key={c.name}
            onClick={() => setActive(i)}
            aria-haspopup="dialog"
            data-cursor="View"
            data-reveal
          >
            <span className="xp-cover">
              <span className="xp-brand">
                {ISSUER_MARK[c.issuer] && <img src={ISSUER_MARK[c.issuer]} alt="" width={240} height={303} />}
                <span>{c.issuer}</span>
              </span>
              <img className="xp-peek" src={encodeURI(c.image)} alt="" loading="lazy" width={1400} height={808} />
            </span>
            <span className="xp-cert-body">
              <span className="xp-tag mono">{c.tag}</span>
              <span className="xp-cert-name">{c.name}</span>
              <span className="xp-cert-foot mono">
                {c.date} · {c.hours} hrs
              </span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="xp-dialog"
        aria-label={cert ? `${cert.name} certificate` : "Certificate"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {cert && (
          <div className="xp-dialog-inner">
            <div className="xp-dialog-top">
              <div>
                <p className="mono">
                  {cert.issuer} · {cert.date} · {cert.hours} hrs
                </p>
                <h4>{cert.name}</h4>
              </div>
              <button type="button" className="xp-x" aria-label="Close" onClick={() => dialog.current?.close()}>
                ✕
              </button>
            </div>
            <img src={encodeURI(cert.image)} alt={`${cert.name} certificate awarded to Bilal Imran`} width={1400} height={808} />
            <a className="xp-pdf mono" href={encodeURI(cert.file)} download>
              Download PDF ↓
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}

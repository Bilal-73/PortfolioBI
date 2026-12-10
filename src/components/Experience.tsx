import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { certifications, education, experiences } from "@/data/experience";
import { prefersReducedMotion } from "@/lib/motion";
import { SectionLabel } from "./Section";

const ISSUER_MARK: Record<string, string> = { DataCamp: "/Certifcates/thumbs/datacamp-mark.png" };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Jobs as one line of cards on a timeline, oldest on the left and "Now" on the right.
 * Clicking a card opens its details in a panel under the row (the current job starts
 * open). Then education (with the final-year project) and certificate cards. A
 * certificate card shows the issuer's logo, peeks the certificate on hover, and opens
 * it large in a popup on click.
 */
export function Experience() {
  const dialog = useRef<HTMLDialogElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  // `experiences` is newest first; the timeline reads left to right in time.
  const jobs = [...experiences].reverse();
  const now = jobs.length - 1;
  const [open, setOpen] = useState<number | null>(now);
  const job = open === null ? null : jobs[open];
  const go = (i: number) => setOpen((i + jobs.length) % jobs.length);
  const close = () => {
    const i = open;
    setOpen(null);
    if (i !== null) cards.current[i]?.focus();
  };

  // The promotion: the promoted role and the earlier role at the same company.
  const promoted = experiences.find((j) => j.promoted);
  const before = promoted && experiences.find((j) => j !== promoted && j.company === promoted.company);
  const firstYear = jobs[0].duration.split(" ").pop();

  // When the row scrolls sideways (narrow screens), keep the open card in view.
  const rail = useRef<HTMLDivElement>(null);
  const firstScroll = useRef(true);
  useEffect(() => {
    const r = rail.current;
    const card = open === null ? null : cards.current[open]?.parentElement;
    if (!r || !card || r.scrollWidth <= r.clientWidth) return;
    const left = card.offsetLeft + card.offsetWidth / 2 - r.clientWidth / 2;
    const instant = firstScroll.current || prefersReducedMotion();
    r.scrollTo({ left, behavior: instant ? "auto" : "smooth" });
    firstScroll.current = false;
  }, [open]);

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

      <div className="xp-hint mono" data-reveal>
        <span>Click a card to see the details</span>
        <span>
          {jobs.length} roles · {firstYear} – now
        </span>
      </div>
      <div className="xp-rail" data-reveal ref={rail}>
        <div className="xp-jobs" style={{ "--n": jobs.length } as CSSProperties}>
          <span className="xp-line" aria-hidden />
          {jobs.map((j, i) => {
            const sel = i === open;
            return (
              <div
                className={`xp-job${sel ? " is-open" : ""}${i === now ? " is-now" : ""}`}
                key={`${j.role}-${j.duration}`}
              >
                {i === now && (
                  <span className="xp-now mono">
                    Now · {j.role} at {j.company}
                  </span>
                )}
                <span className="xp-when mono">
                  <span className="xp-dot" aria-hidden />
                  {j.duration}
                </span>
                <button
                  type="button"
                  className="xp-job-card"
                  ref={(el) => (cards.current[i] = el)}
                  aria-expanded={sel}
                  aria-controls="xp-detail"
                  onClick={() => setOpen(sel ? null : i)}
                >
                  <span className="xp-job-top mono">
                    <span>{pad(i + 1)}</span>
                    {j.promoted && <span className="xp-badge">Promoted</span>}
                  </span>
                  <span className="xp-job-role">{j.role}</span>
                  <span className="xp-job-role">
                    <span className="xp-at">at </span>
                    {j.company}
                  </span>
                  <span className="xp-job-foot mono">
                    <span>{j.location}</span>
                    <span className="xp-plus" aria-hidden>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M2 6h8" />
                        <path className="v" d="M6 2v8" />
                      </svg>
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {job && open !== null && (
        <section id="xp-detail" className="xp-detail" aria-label={`${job.role} at ${job.company}`} key={open}>
          <button type="button" className="xp-detail-x" aria-label="Close details" onClick={close}>
            <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </button>
          <div className="xp-detail-main">
            <p className="mono xp-mut">
              {pad(open + 1)} / {pad(jobs.length)}
            </p>
            <h3>{job.role}</h3>
            <p className="xp-detail-at">
              <span className="xp-at">at </span>
              {job.company}
            </p>
            <p className="mono xp-mut">
              <span className="xp-lime">{job.duration}</span> · {job.location}
            </p>
            {promoted && before && job.company === promoted.company && (
              <div className="xp-ladder">
                <div className="xp-step">
                  <b>{before.role}</b>
                  <span className="mono">{before.duration}</span>
                </div>
                <svg className="xp-arrow" role="img" aria-label="promoted to" width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 7h19M14 1l6 6-6 6" />
                </svg>
                <div className="xp-step is-now">
                  <b>{promoted.role}</b>
                  <span className="mono">{promoted.duration}</span>
                </div>
              </div>
            )}
          </div>
          <div className="xp-detail-what">
            <p className="mono xp-violet">What I did</p>
            {job.highlights.length > 0 ? (
              <ul className="xp-detail-list">
                {job.highlights.map((h) => (
                  <li key={h}>{h}.</li>
                ))}
              </ul>
            ) : (
              job.summary && <p className="xp-detail-sum">{job.summary}</p>
            )}
          </div>
          <div className="xp-detail-nav mono">
            <button type="button" onClick={() => go(open - 1)}>
              ← Previous
            </button>
            <button type="button" onClick={() => go(open + 1)}>
              Next →
            </button>
          </div>
        </section>
      )}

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

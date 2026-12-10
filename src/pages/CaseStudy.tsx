import { Fragment, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Grain, ScrollProgress } from "@/components/Chrome";
import { useReveal } from "@/hooks/useReveal";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { pad2 } from "@/lib/motion";
import NotFound from "./NotFound";

const sections = [
  { id: "problem", label: "Problem" },
  { id: "how", label: "How it works" },
  { id: "decisions", label: "Key decisions" },
  { id: "results", label: "Results" },
];

export default function CaseStudy() {
  const { id = "" } = useParams();
  const study = getCaseStudy(id);
  const project = projects.find((p) => p.id === id);
  useReveal([id]);
  useEffect(() => {
    document.body.classList.add("loaded");
  }, []);
  if (!study || !project) return <NotFound />;

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const nextProject = projects.find((p) => p.id === next.id);

  return (
    <>
      <ScrollProgress />
      <Grain />
      <Navbar active="work" />
      <main className="page cs-page" style={{ ["--c" as string]: "var(--lime)" }}>
        <Link to="/#work" className="back">
          ← back to work
        </Link>
        <div className="cs-badges">
          <span>Case study · {pad2(index + 1)}</span>
          {study.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
        <h1 className="cs-h2">{study.headline}</h1>
        <dl className="cs-meta mono" data-reveal>
          {[
            ["Project", project.title],
            ["Role", study.role],
            ["Timeline", study.timeline],
            ["Stack", study.stack],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <nav className="cs-toc" aria-label="Sections">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>

        <section id="problem" data-reveal>
          <h3>The problem</h3>
          <p>{study.problem}</p>
        </section>

        <section id="how" data-reveal>
          <h3>How it works</h3>
          <p>{study.approach}</p>
          <div className="cs-flow">
            {study.flow.map((f, i) => (
              <Fragment key={f.label}>
                {i > 0 && <i>→</i>}
                <span>
                  {f.label}
                  {f.detail && <small>{f.detail}</small>}
                </span>
              </Fragment>
            ))}
          </div>
        </section>

        <section id="decisions" data-reveal>
          <h3>Key decisions</h3>
          <div className="cs-dec">
            {study.decisions.map((d) => (
              <div key={d.title}>
                <h4>{d.title}</h4>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="results" data-reveal>
          <h3>Results</h3>
          <ul className="cs-res">
            {study.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="cs-links">
            {project.links.map((l) => (
              <a key={l.url} className="btn-ghost mono magnetic" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        </section>

        {nextProject && (
          <Link className="cs-next" to={`/work/${next.id}`} data-cursor="Next">
            <span className="mono muted">Next case study</span>
            <b>{nextProject.title} →</b>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}

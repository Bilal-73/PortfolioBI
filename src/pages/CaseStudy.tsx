import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { pad2 } from "@/lib/motion";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

const sections = [
  { id: "problem", label: "Problem" },
  { id: "how-it-works", label: "How it works" },
  { id: "decisions", label: "Key decisions" },
  { id: "results", label: "Results" },
];

export default function CaseStudy() {
  const { id = "" } = useParams();
  const study = getCaseStudy(id);
  const project = projects.find((p) => p.id === id);
  useDocumentTitle(project ? `${project.title} · ${profile.name}` : profile.name);
  if (!study || !project) return <NotFound />;

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const nextProject = next.id !== study.id ? projects.find((p) => p.id === next.id) : undefined;

  return (
    <>
      <Navbar active="work" />
      <main className="page">
        <Link to="/#work" className="back">
          ← Back to work
        </Link>
        <div className="cs-badges">
          <span>Case study · {pad2(index + 1)}</span>
          {study.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
        <h1 className="page-h1">{study.headline}</h1>
        <dl className="cs-meta">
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

        <section id="problem" className="cs-sec">
          <h2>The problem</h2>
          <p>{study.problem}</p>
        </section>

        <section id="how-it-works" className="cs-sec">
          <h2>How it works</h2>
          <p>{study.approach}</p>
          <div className="cs-flow">
            {study.flow.map((f, i) => (
              <Fragment key={f.label}>
                {i > 0 && <i aria-hidden>→</i>}
                <span>
                  {f.label}
                  {f.detail && <small>{f.detail}</small>}
                </span>
              </Fragment>
            ))}
          </div>
        </section>

        <section id="decisions" className="cs-sec">
          <h2>Key decisions</h2>
          <div className="cs-dec">
            {study.decisions.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="results" className="cs-sec">
          <h2>Results</h2>
          <ul className="cs-res">
            {study.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="cs-links">
            {project.links.map((l, i) => (
              <a key={l.url} className={`btn ${i === 0 ? "g" : "o"}`} href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        </section>

        {nextProject && (
          <Link className="cs-next" to={`/work/${next.id}`}>
            <div>
              <small>Next case study</small>
              <b>{nextProject.title}</b>
            </div>
            <span aria-hidden>→</span>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}

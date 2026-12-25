import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectArt } from "./ProjectArt";
import { hueStyle } from "@/lib/hue";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "RAG", "Agents", "Computer vision", "NLP", "Other"];
const FIRST = 6;

function Card({ p }: { p: Project }) {
  const body = (
    <>
      <div className="art gradient" style={hueStyle(p.hue)}>
        {p.image ? <img src={p.image} alt="" loading="lazy" /> : <ProjectArt viz={p.viz} />}
      </div>
      <div className="b">
        <div className="k">
          <span>{p.category}</span>
          {p.proof ? <em>{p.proof}</em> : <span>{p.caseStudy ? "Case study" : "Project"}</span>}
        </div>
        <h3>{p.title}</h3>
        <p>{p.oneLiner.replace(/[[\]]/g, "")}</p>
        <div className="st">{p.technologies.slice(0, 4).join(" · ")}</div>
      </div>
    </>
  );
  if (p.caseStudy)
    return (
      <Link className="pcard" to={`/work/${p.id}`}>
        {body}
      </Link>
    );
  const link = p.links[0];
  return link ? (
    <a className="pcard" href={link.url} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="pcard">
      {body}
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [all, setAll] = useState(false);
  const available = FILTERS.filter((f) => f === "All" || projects.some((p) => p.category === f));
  // Featured projects first, then the rest in the admin's order.
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  const shown = filter === "All" ? ordered : ordered.filter((p) => p.category === filter);
  const visible = all || filter !== "All" ? shown : shown.slice(0, FIRST);

  return (
    <section className="work" id="work">
      <div className="work-glow" aria-hidden>
        <i />
        <i />
      </div>
      <div className="in">
        <div className="work-hd">
          <h2>
            Selected work.
            <br />
            <span>{projects.length} builds and counting.</span>
          </h2>
          <a className="pill" href="#compare">
            Compare projects
          </a>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {available.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="cards">
          {visible.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </div>
        <div className="more-link">
          {filter === "All" && shown.length > FIRST && (
            <button type="button" className="pill w" onClick={() => setAll((a) => !a)} aria-expanded={all}>
              {all ? "Show fewer" : `All ${projects.length} projects`}
            </button>
          )}
          <Link className="pill" to="/paid-projects">
            Paid / freelance work
          </Link>
        </div>
      </div>
    </section>
  );
}

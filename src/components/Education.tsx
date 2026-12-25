import { Link } from "react-router-dom";
import { certifications, education } from "@/data/experience";

export function Education() {
  return (
    <section className="edu-sec" id="education">
      <div className="in">
        <div className="eb">Education</div>
        <h2 className="h2">
          Always <span>learning.</span>
        </h2>
        <div className="edu">
          <div className="edu-card" data-reveal>
            <h3>{education.degree}</h3>
            <div className="m">
              {education.institution} · {education.years}
            </div>
            <div className="gpa">
              {education.gpa}
              <small>CGPA</small>
            </div>
            <ul className="awards">
              {education.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <Link className="fyp" to={`/work/${education.projectLead.caseStudyId}`}>
              Final-year project: {education.projectLead.project} →
            </Link>
          </div>
          <div className="certs">
            {certifications.map((c) => (
              <a key={c.name} className="cert" href={encodeURI(c.file)} target="_blank" rel="noopener noreferrer" data-reveal>
                <img src={encodeURI(c.image)} alt="" loading="lazy" />
                <div>
                  {c.name}
                  <small>
                    {c.issuer} · {c.date}
                  </small>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

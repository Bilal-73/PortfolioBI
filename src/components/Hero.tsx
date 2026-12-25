import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { education } from "@/data/experience";
import { prefersReducedMotion } from "@/lib/motion";

/** Text with the part in [brackets] set in white. */
function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? <mark key={i}>{part.slice(1, -1)}</mark> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/** Cycles through the "currently" phrases from the profile. */
function useRotating(list: string[], ms = 2600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (list.length < 2 || prefersReducedMotion()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % list.length), ms);
    return () => window.clearInterval(t);
  }, [list.length, ms]);
  return list[i] ?? "";
}

export function Hero() {
  const now = useRotating(profile.heroRoles);
  return (
    <section className="hero" id="top">
      <div className="gridbg" aria-hidden />
      <div className="hero-glow" aria-hidden />
      <div className="hero-in">
        <div>
          <div className="eb">
            {profile.currentRole} · {profile.currentCompany}
            <span className="now" aria-live="polite">
              <i aria-hidden />
              Currently: <b>{now}</b>
            </span>
          </div>
          <h1>
            AI that <span>reasons.</span>
            <br />
            Built to ship.
          </h1>
          <p className="hero-lede">
            <Highlight text={profile.intro} />
          </p>
          <div className="ctas">
            <a className="btn g" href="#work">
              See the work ›
            </a>
            <a className="btn o" href="#contact">
              Contact
            </a>
          </div>
          <div className="stats">
            <div>
              <b>{projects.length}</b>Projects
            </div>
            <div>
              <b>{education.gpa}</b>CGPA
            </div>
            <div>
              <b>Best FYP</b>Award
            </div>
          </div>
        </div>
        <figure className="photo">
          <img src="/ProfessionalPicture.webp" alt={profile.name} width={941} height={1402} />
          <i aria-hidden />
          <i aria-hidden />
          <i aria-hidden />
          <i aria-hidden />
          <figcaption>
            {profile.name} <span>{profile.location.split(",")[0]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

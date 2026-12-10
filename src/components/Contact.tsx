import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";
import { SectionLabel, SplitText } from "./Section";

export function Contact() {
  const [toast, setToast] = useState<string | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("Email copied ✓");
    } catch {
      setToast(profile.email);
    }
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <section className="contact" id="contact">
      <SectionLabel index="06">Contact</SectionLabel>
      <h2 className="contact-title" aria-label="Let's build something smart.">
        <span className="line">
          <SplitText text="Let's build" onView />
        </span>
        <span className="line">
          <SplitText text="something" onView />{" "}
          <em className="hero-serif" data-reveal-serif>
            smart.
          </em>
        </span>
      </h2>
      <div className="contact-actions" data-reveal>
        <a className="btn-big magnetic" href={`mailto:${profile.email}`} data-cursor="Write">
          <span className="btn-big-fill" />
          <span className="btn-big-text">{profile.email}</span>
        </a>
        <button className="btn-ghost mono magnetic" type="button" onClick={copy}>
          Copy email
        </button>
        <a className="btn-ghost mono magnetic" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
        <a className="btn-ghost mono magnetic" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
        <a className="btn-ghost mono magnetic" href={encodeURI(profile.resume)} target="_blank" rel="noopener noreferrer">
          Résumé ↗
        </a>
      </div>
      <p className="paid" data-reveal>
        Got a paid project?{" "}
        <Link className="link" to="/paid-projects">
          Here's how I work →
        </Link>
      </p>
      <div className={`copy-toast mono${toast ? " show" : ""}`} role="status">
        {toast}
      </div>
    </section>
  );
}

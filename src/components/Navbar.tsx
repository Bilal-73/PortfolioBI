import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { resumeLink } from "@/lib/resume";
import { DownloadIcon } from "./SocialIcons";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "ask", label: "Ask" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  /** On the home page links are in-page anchors; elsewhere they go to "/#id". */
  home?: boolean;
  /** Highlight a section when not on the home page (e.g. "work" on a case study). */
  active?: string;
}

export function Navbar({ home = false, active }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState(active ?? "");

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
      if (!home) return;
      let cur = "";
      for (const l of links) {
        const s = document.getElementById(l.id);
        if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = l.id;
      }
      setCurrent(cur);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [home]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${hidden ? " is-hidden" : ""}`}>
      <Link to={home ? "#top" : "/"} className="logo" data-hover onClick={() => home && scrollTo({ top: 0 })}>
        <span className="logo-mark" />
        BI
      </Link>
      <nav className="nav-links" aria-label="Sections">
        {links.map((l) => (
          <a key={l.id} href={href(l.id)} className={current === l.id ? "active" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <a {...resumeLink} className="nav-resume magnetic">
          <DownloadIcon />
          Résumé
        </a>
        <a href={href("contact")} className="nav-status magnetic">
          <span className="pulse" />
          Open to work
        </a>
      </div>
    </header>
  );
}

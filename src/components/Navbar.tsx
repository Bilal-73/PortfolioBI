import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { openResume } from "@/lib/resume";
import { openPalette } from "@/lib/palette";

const links = [
  { id: "work", label: "Work" },
  { id: "how", label: "How I build" },
  { id: "experience", label: "Experience" },
  { id: "compare", label: "Compare" },
  { id: "specs", label: "Specs" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  /** On the home page links are in-page anchors; elsewhere they go to "/#id". */
  home?: boolean;
  /** Highlight a link when not on the home page ("work", "blog", "contact"). */
  active?: string;
}

export function Navbar({ home = false, active }: NavbarProps) {
  const [current, setCurrent] = useState(active ?? "");

  useEffect(() => {
    if (!home) return;
    const on = () => {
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
    <header className="nav">
      <Link to="/" className="logo" onClick={() => home && scrollTo({ top: 0 })}>
        <b>BI</b>Bilal Imran
      </Link>
      <nav className="nav-links" aria-label="Sections">
        {links.map((l) => (
          <a key={l.id} href={href(l.id)} className={current === l.id ? "active" : undefined}>
            {l.label}
          </a>
        ))}
        <Link to="/blog" className={active === "blog" ? "active" : undefined}>
          Blog
        </Link>
      </nav>
      <div className="nav-right">
        <button type="button" className="kbtn" onClick={openPalette} aria-label="Search the portfolio (Ctrl or Command + K)">
          <span className="kbtn-label">Search</span>
          <span className="kbd">⌘K</span>
        </button>
        <button type="button" className="btn g sm" onClick={openResume} aria-haspopup="dialog">
          Résumé
        </button>
      </div>
    </header>
  );
}

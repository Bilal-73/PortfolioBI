import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { HeroCanvas } from "./HeroCanvas";
import { SocialLinks } from "./SocialIcons";
import { SplitText } from "./Section";

const roles = profile.heroRoles;

/** Renders text where [brackets] mark the highlighted part. */
function Lede({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <span className="hl" key={i}>
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Live time in Islamabad. */
function useClock() {
  const fmt = () => {
    try {
      return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date());
    } catch {
      return "--:--";
    }
  };
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Types each role out, pauses, deletes it, moves to the next. */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let wi = 0,
      ci = 0,
      del = false,
      id = 0;
    const step = () => {
      const w = words[wi];
      setText(w.slice(0, ci));
      if (!del && ci < w.length) {
        ci++;
        id = window.setTimeout(step, 70);
      } else if (!del) {
        del = true;
        id = window.setTimeout(step, 1800);
      } else if (ci > 0) {
        ci--;
        id = window.setTimeout(step, 35);
      } else {
        del = false;
        wi = (wi + 1) % words.length;
        id = window.setTimeout(step, 300);
      }
    };
    step();
    return () => clearTimeout(id);
  }, [words]);
  return text;
}

export function Hero() {
  const time = useClock();
  const role = useTypewriter(roles);
  const [first, last] = profile.name.split(" ");

  // Start the name's letter animation once the loader has gone.
  useEffect(() => {
    const start = () => document.querySelectorAll(".hero [data-chars]").forEach((s) => s.classList.add("is-in"));
    if (document.body.classList.contains("loaded")) return start();
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains("loaded")) {
        start();
        mo.disconnect();
      }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="hero-vignette" aria-hidden />
      <div className="hero-meta mono">
        <span className="hero-tag reveal-up" style={{ ["--d" as string]: ".05s" }}>
          Islamabad, PK · {time} PKT
        </span>
        <span className="hero-tag reveal-up" style={{ ["--d" as string]: ".12s" }}>
          Move the cursor: retrieve, then attend
        </span>
      </div>
      <h1 className="hero-title" aria-label={profile.name}>
        <span className="line">
          <SplitText text={first} base={0.25} />
        </span>
        <span className="line line-2">
          <SplitText text={last} base={0.43} />
          <em className="hero-serif">AI engineer.</em>
        </span>
      </h1>
      <div className="hero-bottom">
        <p className="hero-lede reveal-up" style={{ ["--d" as string]: ".9s" }}>
          <Lede text={profile.intro} />
        </p>
        <div className="hero-role reveal-up mono" style={{ ["--d" as string]: "1s" }}>
          <span className="muted">currently</span>
          <span className="role-rot">{role}</span>
          <span className="caret" />
        </div>
        <div className="hero-actions reveal-up" style={{ ["--d" as string]: "1.1s" }}>
          <a href="#work" className="hero-cta magnetic" data-cursor="Go">
            <span>See the work</span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 4v16m0 0-6-6m6 6 6-6" />
            </svg>
          </a>
          <SocialLinks className="socials socials-hero" />
        </div>
      </div>
      <div className="scroll-hint mono" aria-hidden>
        <span>scroll</span>
        <i />
      </div>
    </section>
  );
}

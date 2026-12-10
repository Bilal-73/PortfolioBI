import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Full-screen "loading embeddings…" counter. Adds `body.loaded` when it finishes. */
export function Loader({ lines = ["loading embeddings", "retrieving top-k", "computing attention"] }: { lines?: string[] }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const body = document.body;
    // Only show the loader once per visit; later page changes skip it.
    if (sessionStorageGet("bi-loaded")) {
      setPct(100);
      body.classList.add("loaded");
      return;
    }
    body.classList.add("is-loading");
    const reduce = prefersReducedMotion();
    let p = 0,
      timer = 0;
    const tick = () => {
      p = Math.min(100, p + (reduce ? 100 : Math.ceil(Math.random() * 6)));
      setPct(p);
      if (p < 100) timer = window.setTimeout(tick, 26);
      else
        timer = window.setTimeout(() => {
          body.classList.remove("is-loading");
          body.classList.add("loaded");
          sessionStorageSet("bi-loaded", "1");
        }, 250);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="loader" aria-hidden>
      <div className="loader-bar">
        <i style={{ ["--p" as string]: pct / 100 }} />
      </div>
      <div className="loader-inner">
        <div className="loader-lines mono">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <div className="loader-count">
          <span>{pct}</span>
          <sup>%</sup>
        </div>
      </div>
    </div>
  );
}

/** Thin lime bar at the top showing how far down the page you are. */
export function ScrollProgress() {
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty("--p", String(h > 0 ? scrollY / h : 0));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);
  return (
    <div className="progress" aria-hidden>
      <i ref={bar} />
    </div>
  );
}

/** Animated film grain over everything (hidden under reduced motion). */
export const Grain = () => <div className="grain" aria-hidden />;

function sessionStorageGet(k: string) {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
}
function sessionStorageSet(k: string, v: string) {
  try {
    sessionStorage.setItem(k, v);
  } catch {
    /* storage unavailable: the loader just shows again */
  }
}

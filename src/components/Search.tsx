import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { profile } from "@/data/profile";
import { formatDate, posts } from "@/data/blog";
import { prefersReducedMotion } from "@/lib/motion";
import { openResume } from "@/lib/resume";
import { onOpenPalette } from "@/lib/palette";
import { useGo } from "@/hooks/useGo";
import { PRESETS, projectsUsing, search, type Answer, type Item } from "@/lib/portfolioIndex";
import { Icon } from "./ProjectArt";

/* ---------------- shared helpers ---------------- */

/** Text with "[n]" citation markers turned into small accent-coloured superscripts. */
export function Cited({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\d+\])/).map((part, i) =>
        /^\[\d+\]$/.test(part) ? (
          <sup key={i} className="cite">
            {part}
          </sup>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Runs an item. Returns false when there is nothing to open (a question shows its answer in place). */
function useRun() {
  const go = useGo();
  return useCallback(
    (it: Item) => {
      if (it.preset) return false;
      if (it.action === "copy-email") {
        navigator.clipboard?.writeText(profile.email).then(
          () => toast.success("Email copied", { description: profile.email }),
          () => toast(profile.email),
        );
        return true;
      }
      if (it.action === "resume") {
        openResume();
        return true;
      }
      if (it.href) go(it.href, it.external);
      return true;
    },
    [go],
  );
}

export function Sources({ answer }: { answer: Answer }) {
  const go = useGo();
  return (
    <ol className="src">
      {answer.sources.map((s, i) => (
        <li key={i}>
          <a
            href={s.href}
            onClick={(e) => {
              e.preventDefault();
              go(s.href);
            }}
          >
            [{i + 1}] {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Detail({ it }: { it: Item }) {
  let body: ReactNode;
  let sub = it.tag;
  let go = "Open ↵";
  if (it.preset) {
    const a = it.preset.answer();
    sub = "Answered from this portfolio";
    body = (
      <>
        <p>
          <Cited text={a.text} />
        </p>
        <Sources answer={a} />
      </>
    );
    go = "";
  } else if (it.project) {
    const p = it.project;
    sub = `${p.category} · ${it.tag}`;
    body = (
      <>
        <p>{p.oneLiner.replace(/[[\]]/g, "")}</p>
        <dl>
          <dt>In</dt>
          <dd>{p.input}</dd>
          <dt>Out</dt>
          <dd>{p.output}</dd>
          <dt>Stack</dt>
          <dd className="chips">
            {p.technologies.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </dd>
          {p.proof && (
            <>
              <dt>Proof</dt>
              <dd>{p.proof}</dd>
            </>
          )}
        </dl>
      </>
    );
    go = p.caseStudy ? "Read the case study ↵" : "Open on GitHub ↵";
  } else if (it.skill) {
    const used = projectsUsing(it.skill);
    body = <p>{used.length ? `Used in ${used.map((p) => p.title).join(", ")}.` : "Listed in his tech specs. Not tied to one project on this page."}</p>;
    go = "See tech specs ↵";
  } else if (it.group === "Blog") {
    const post = posts.find((p) => `/blog/${p.slug}` === it.href);
    sub = post ? `${formatDate(post.date)} · ${post.minutes} min read` : "Post";
    body = <p>{post?.summary}</p>;
    go = "Read ↵";
  } else if (it.group === "Sections") {
    body = <p>Jump straight to {it.title.toLowerCase()}.</p>;
    go = "Jump ↵";
  } else {
    body = <p>Press Enter to run it.</p>;
    go = "Run ↵";
  }
  return (
    <div className="det">
      <div className="det-h">
        <Icon name={it.glyph} hue={it.hue} />
        <div>
          <h3>{it.title}</h3>
          <small>{sub}</small>
        </div>
      </div>
      {body}
      {go && <span className="go">{go}</span>}
    </div>
  );
}

/* ---------------- the window ---------------- */

interface WindowProps {
  query: string;
  onQuery: (q: string) => void;
  /** Popup mode: Escape closes, and opening something closes the popup. */
  onClose?: () => void;
  autoFocus?: boolean;
  onUserInput?: () => void;
}

export function SearchWindow({ query, onQuery, onClose, autoFocus, onUserInput }: WindowProps) {
  const uid = useId();
  const results = useMemo(() => search(query), [query]);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const run = useRun();
  const act = Math.min(active, Math.max(0, results.length - 1));
  const current = results[act];

  useEffect(() => setActive(0), [query]);
  // Keep the active row visible by scrolling the list only (scrollIntoView would also scroll the page).
  useEffect(() => {
    const box = list.current;
    const row = box?.querySelector<HTMLElement>(".win-row.on");
    if (!box || !row) return;
    const top = row.offsetTop; // .win-list is position:relative, so this is relative to the list
    if (top < box.scrollTop) box.scrollTop = top - 8;
    else if (top + row.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + row.offsetHeight - box.clientHeight + 8;
  }, [act, results]);

  const open = (it: Item) => {
    if (run(it) && onClose) onClose();
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && results.length) {
      e.preventDefault();
      setActive((act + 1) % results.length);
    } else if (e.key === "ArrowUp" && results.length) {
      e.preventDefault();
      setActive((act - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && current) {
      e.preventDefault();
      open(current);
    } else if (e.key === "Escape" && onClose) {
      e.preventDefault();
      onClose();
    }
  };

  let lastGroup = "";
  return (
    <div className="win">
      <div className="win-q">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6a6b6c" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <label htmlFor={`${uid}-q`} className="sr-only">
          Search the portfolio
        </label>
        <input
          id={`${uid}-q`}
          value={query}
          onChange={(e) => {
            onUserInput?.();
            onQuery(e.target.value);
          }}
          onFocus={onUserInput}
          onKeyDown={onKey}
          placeholder="Search projects, skills, or ask a question…"
          autoComplete="off"
          spellCheck={false}
          autoFocus={autoFocus}
          role="combobox"
          aria-expanded="true"
          aria-controls={`${uid}-list`}
          aria-activedescendant={current ? `${uid}-o${act}` : undefined}
        />
        <span className="kbd">{onClose ? "esc" : "⌘K"}</span>
      </div>
      <div className="win-body">
        <div className="win-list" id={`${uid}-list`} role="listbox" aria-label="Results" ref={list}>
          {results.length === 0 && (
            <div className="win-empty">
              Nothing matches “{query}”.
              <br />
              Try “rag”, “yolo” or “teo”, or ask the chat bubble in the corner.
            </div>
          )}
          {results.map((it, i) => {
            const head = it.group !== lastGroup ? (lastGroup = it.group) : null;
            return (
              <Fragment key={`${it.group}-${it.title}`}>
                {head && <div className="win-grp">{head}</div>}
                <div
                  id={`${uid}-o${i}`}
                  role="option"
                  aria-selected={i === act}
                  className={`win-row${i === act ? " on" : ""}`}
                  onMouseMove={() => i !== act && setActive(i)}
                  onClick={() => {
                    setActive(i);
                    open(it);
                  }}
                >
                  <Icon name={it.glyph} hue={it.hue} />
                  <span className="t">{it.title}</span>
                  <span className="tg">{it.tag}</span>
                </div>
              </Fragment>
            );
          })}
        </div>
        <div className="win-det" aria-live="polite">
          {current && <Detail it={current} />}
        </div>
      </div>
      <div className="win-foot">
        <span className="dot">
          <i />
          {profile.name} · Portfolio
        </span>
        <span>
          <span className="hide-s">
            Navigate <span className="kbd">↑</span>
            <span className="kbd">↓</span> &nbsp;{" "}
          </span>
          Open <span className="kbd">↵</span>
        </span>
      </div>
    </div>
  );
}

/* ---------------- the section on the home page ---------------- */

const HINTS = [PRESETS[1].q, "yolo", "teo", PRESETS[4].q];
const DEMO = ["rag", "computer vision", "what does he do at teo", "langchain"];

export function SearchSection() {
  const [q, setQ] = useState("");
  const touched = useRef(false);
  const sec = useRef<HTMLElement>(null);

  // Type a few example searches by itself until the visitor touches the window.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let stop = false;
    let started = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const loop = async () => {
      for (let i = 0; !stop && !touched.current; i = (i + 1) % DEMO.length) {
        for (let c = 1; c <= DEMO[i].length && !stop && !touched.current; c++) {
          setQ(DEMO[i].slice(0, c));
          await wait(85);
        }
        await wait(1800);
        for (let c = DEMO[i].length; c >= 0 && !stop && !touched.current; c--) {
          setQ(DEMO[i].slice(0, c));
          await wait(30);
        }
        await wait(400);
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started && !touched.current) {
          started = true;
          void loop();
        }
      },
      { threshold: 0.4 },
    );
    if (sec.current) io.observe(sec.current);
    return () => {
      stop = true;
      io.disconnect();
    };
  }, []);

  const touch = () => {
    if (!touched.current) {
      touched.current = true;
      setQ("");
    }
  };

  return (
    <section className="search-sec" id="search" ref={sec}>
      <div className="beam-glow" aria-hidden />
      <div className="beam" aria-hidden />
      <div className="in">
        <div className="eb c">Search my portfolio</div>
        <h2 className="h2">
          Don't scroll. <span>Just search.</span>
        </h2>
        <p className="lede c">Type a project, a skill or a question. Every answer shows where it came from. Press ⌘K anywhere to open it again.</p>
        <SearchWindow query={q} onQuery={setQ} onUserInput={touch} />
        <div className="hints">
          {HINTS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => {
                touched.current = true;
                setQ(h);
              }}
            >
              {h}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ⌘K popup, on every page ---------------- */


export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const last = useRef<Element | null>(null);

  const show = useCallback(() => {
    last.current = document.activeElement;
    setQ("");
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    (last.current as HTMLElement | null)?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) last.current = document.activeElement;
          return !o;
        });
        setQ("");
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onOpenPalette(show);
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="palette"
      role="dialog"
      aria-modal="true"
      aria-label="Search the portfolio"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <SearchWindow query={q} onQuery={setQ} onClose={close} autoFocus />
    </div>
  );
}

import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/motion";
import { PRESETS, answer, type Answer } from "@/lib/portfolioIndex";
import { Cited, Sources } from "./Search";

/**
 * Chat bubble in the corner of every page. No AI model and nothing leaves the browser:
 * replies come from the same index as the search window (hand-written answers built from
 * the content, or keyword retrieval), always with sources.
 */
type Msg = { from: "me"; text: string } | { from: "bot"; text: string; answer?: Answer };

const firstName = profile.name.split(" ")[0];
const GREETING: Msg = {
  from: "bot",
  text: `Hi! I'm a small bot that answers questions about ${firstName} from this portfolio. I'm not an AI model: I look things up in his projects, experience and skills, and show where each answer came from.`,
};

function reply(q: string): Msg {
  const s = q.trim().toLowerCase();
  if (/^(hi|hello|hey|salam|assalam|aoa|yo)\b/.test(s)) return { from: "bot", text: `Hello! Ask me about ${firstName}'s projects, his work at ${profile.currentCompany}, his stack, or how to hire him.` };
  if (/^(thanks|thank you|thx|shukriya|great|nice|cool)\b/.test(s)) return { from: "bot", text: "Glad that helped. Anything else?" };
  const a = answer(q);
  if (a) return { from: "bot", text: a.text, answer: a };
  return {
    from: "bot",
    text: `I couldn't find that on this site. Try asking about RAG, computer vision, his experience or his stack, or email ${firstName} at ${profile.email}.`,
  };
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const fab = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) return;
    field.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fab.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q.trim() }]);
    setInput("");
    setTyping(true);
    window.setTimeout(
      () => {
        setMsgs((m) => [...m, reply(q)]);
        setTyping(false);
      },
      prefersReducedMotion() ? 0 : 550,
    );
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const asked = new Set(msgs.filter((m) => m.from === "me").map((m) => m.text));
  const suggestions = PRESETS.filter((p) => !asked.has(p.q)).slice(0, 3);

  return (
    <>
      {open && (
        <div className="bot" role="dialog" aria-label={`Chat about ${firstName}`}>
          <div className="bot-top">
            <span className="av" aria-hidden>
              BI
            </span>
            <div>
              <b>Ask about {firstName}</b>
              <small>
                <i /> Answers from this site, with sources
              </small>
            </div>
            <button
              type="button"
              className="bot-x"
              aria-label="Close chat"
              onClick={() => {
                setOpen(false);
                fab.current?.focus();
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M3 3l8 8M11 3l-8 8" />
              </svg>
            </button>
          </div>
          <div className="bot-log" ref={log} aria-live="polite">
            {msgs.map((m, i) =>
              m.from === "me" ? (
                <div key={i} className="msg me">
                  {m.text}
                </div>
              ) : (
                <div key={i} className="msg bot-a">
                  <Cited text={m.text} />
                  {m.answer && <Sources answer={m.answer} />}
                </div>
              ),
            )}
            {typing && (
              <div className="msg bot-a typing" aria-label="Typing">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          {suggestions.length > 0 && (
            <div className="bot-sugg">
              {suggestions.map((p) => (
                <button key={p.q} type="button" onClick={() => ask(p.q)}>
                  {p.q}
                </button>
              ))}
            </div>
          )}
          <form className="bot-in" onSubmit={submit}>
            <label htmlFor="bot-q" className="sr-only">
              Your question
            </label>
            <input id="bot-q" ref={field} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" autoComplete="off" />
            <button type="submit" aria-label="Send" disabled={!input.trim() || typing}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <p className="bot-note">Keyword search over this site, not an AI model.</p>
        </div>
      )}
      <button ref={fab} type="button" className="bot-fab" aria-expanded={open} aria-label={open ? "Close chat" : `Chat about ${firstName}`} onClick={() => setOpen((o) => !o)}>
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 5h16v11H8l-4 4z" />
            <path d="M8 10h8M8 13h5" />
          </svg>
        )}
        <span>{open ? "Close" : "Ask me"}</span>
      </button>
    </>
  );
}

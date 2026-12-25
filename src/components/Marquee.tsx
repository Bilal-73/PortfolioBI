import { Fragment } from "react";

const WORDS = ["RAG", "Agents", "Computer vision", "LangChain", "NLP", "FastAPI", "Qdrant"];

/** Big scrolling strip of skills between the search and the work (Framer style). */
export function Marquee() {
  const row = (
    <span>
      {WORDS.map((w) => (
        <Fragment key={w}>
          {w}
          <b>·</b>
        </Fragment>
      ))}
    </span>
  );
  return (
    <div className="band-wrap" aria-hidden>
      <div className="band">
        {row}
        {row}
      </div>
    </div>
  );
}

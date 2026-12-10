import { Fragment, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const rowA = ["RAG", "LangChain", "Qdrant", "Computer vision", "FastAPI", "Azure OpenAI", "Agents"];
const rowB = ["PyTorch", "YOLO", "Hugging Face", "RAGAS", "React", "Docling", "Redis", "n8n", "Docker"];

/** Two huge tilted text bands; the second is outlined. Both speed up while you scroll. */
export function Marquee() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rows: [HTMLDivElement | null, number, number][] = [
      [a.current, 1, 0],
      [b.current, -1, 0],
    ];
    let vel = 0,
      py = scrollY,
      raf = 0;
    const loop = () => {
      const dy = scrollY - py;
      py = scrollY;
      vel += (Math.abs(dy) * 0.15 - vel) * 0.1;
      for (const row of rows) {
        const el = row[0];
        if (!el) continue;
        const w = (el.firstElementChild as HTMLElement)?.offsetWidth || 1;
        row[2] -= (0.6 + vel) * row[1];
        if (row[2] < -w) row[2] += w;
        if (row[2] > 0) row[2] -= w;
        el.querySelectorAll<HTMLElement>(".mtrack").forEach((t) => (t.style.transform = `translateX(${row[2]}px)`));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const track = (words: string[], sep: string) =>
    [0, 1, 2].map((k) => (
      <div className="mtrack" key={k}>
        {words.map((w) => (
          <Fragment key={w}>
            <span>{w}</span>
            <b>{sep}</b>
          </Fragment>
        ))}
      </div>
    ));

  return (
    <section className="marquee-wrap" aria-hidden>
      <div className="marquee" ref={a}>
        {track(rowA, "✦")}
      </div>
      <div className="marquee alt" ref={b}>
        {track(rowB, "●")}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * A lime dot plus a trailing ring. The ring grows over links and buttons, and fills
 * with a label over any element with `data-cursor="LABEL"`. It also drives the
 * `.magnetic` pull, and the tilt/spotlight on `.card` and `.spot` elements.
 * Only mounts on precise pointers without reduced motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("View");
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEnabled(hasFinePointer() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const body = document.body;
    body.classList.add("has-cursor");
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      raf = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px)`;

      const t = e.target instanceof Element ? e.target : null;
      // spotlight + tilt
      const fx = t?.closest<HTMLElement>(".card:not(.card-end),.spot");
      if (fx) {
        const r = fx.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        fx.style.setProperty("--mx", `${x * 100}%`);
        fx.style.setProperty("--my", `${y * 100}%`);
        if (fx.classList.contains("card")) {
          fx.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
          fx.style.setProperty("--ry", `${((x - 0.5) * 8).toFixed(2)}deg`);
        }
      }
      // magnetic pull
      const mg = t?.closest<HTMLElement>(".magnetic");
      if (mg) {
        const r = mg.getBoundingClientRect();
        mg.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }
    };
    const over = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const c = t?.closest<HTMLElement>("[data-cursor]");
      const h = t?.closest("a,button,.chips li,[data-hover]");
      body.classList.toggle("c-text", !!c);
      body.classList.toggle("c-hover", !c && !!h);
      if (c) setLabel(c.dataset.cursor || "");
    };
    const out = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const mg = t?.closest<HTMLElement>(".magnetic");
      if (mg && !mg.contains(e.relatedTarget as Node)) mg.style.transform = "";
      const card = t?.closest<HTMLElement>(".card");
      if (card && !card.contains(e.relatedTarget as Node)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    };
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      cancelAnimationFrame(raf);
      body.classList.remove("has-cursor", "c-text", "c-hover");
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="cursor" aria-hidden>
      <div className="cring" ref={ring}>
        <span className="clabel">{label}</span>
      </div>
      <div className="cdot" ref={dot} />
    </div>
  );
}

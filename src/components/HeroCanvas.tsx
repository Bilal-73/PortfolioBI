import { useEffect, useRef } from "react";
import { skillGroups } from "@/data/skills";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * The hero's "retrieve, then attend" picture, drawn on a canvas.
 * 1. Retrieve: skills float as embeddings; the cursor (or an idle drift) is the query,
 *    linked to its top-k nearest unique skills with similarity scores.
 * 2. Attend: those skills drop into a row, and violet arcs show self-attention between them.
 */
const EXTRA = ["embeddings", "reranking", "tool calling", "hybrid search", "citations", "scene graph", "Docling", "Whisper", "CLIP", "InsightFace", "MediaPipe"];
const VOCAB = [...new Set([...skillGroups.flatMap((g) => g.items), ...EXTRA])];
const LIME = "#d4ff3a",
  BONE = "#eeede7",
  MUTED = "#8b8b90",
  VIOLET = "#9d8cff",
  VIOLET_RGB = "157,140,255";

interface Pt {
  t: string;
  x: number;
  y: number;
  r: number;
  ph: number;
  vx: number;
  vy: number;
  s?: number;
}

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const hero = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !hero || !ctx) return;
    const reduce = prefersReducedMotion();
    let W = 0,
      H = 0,
      tt = 0,
      raf = 0,
      pts: Pt[] = [];
    let mouse: { x: number; y: number } | null = null;
    const q = { x: 0, y: 0 };
    const hsh = (a: number, b: number) => {
      const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(240, (W * H) / 6200));
      pts = Array.from({ length: n }, (_, i) => ({
        t: VOCAB[i % VOCAB.length],
        x: Math.random() * W,
        y: Math.random() * H * 0.78,
        r: Math.random() * 1.3 + 0.3,
        ph: Math.random() * 6.28,
        vx: (Math.random() - 0.5) * 0.07,
        vy: (Math.random() - 0.5) * 0.05,
      }));
      q.x = W * 0.72;
      q.y = H * 0.3;
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();

    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const leave = () => (mouse = null);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);

    // Pause drawing while the hero is off screen.
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(hero);

    function draw() {
      raf = 0;
      if (!visible) return;
      tt += 0.005;
      const mob = W < 760;
      ctx.clearRect(0, 0, W, H);
      const tgt = mouse && mouse.y < H * 0.8 ? mouse : { x: W * (0.72 + 0.1 * Math.sin(tt * 1.4)), y: H * (0.28 + 0.09 * Math.sin(tt * 2.2)) };
      q.x += (tgt.x - q.x) * 0.12;
      q.y += (tgt.y - q.y) * 0.12;

      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = W;
          if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H * 0.78;
          if (p.y > H * 0.78) p.y = 0;
        }
        ctx.globalAlpha = 0.25 + (0.3 * (1 + Math.sin(tt * 4 + p.ph))) / 2;
        ctx.fillStyle = BONE;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.29);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 1. retrieve: top-k unique skills
      const k = mob ? 4 : 6;
      const seen = new Set<string>();
      const near: { p: Pt; d: number }[] = [];
      for (const o of pts.map((p) => ({ p, d: Math.hypot(p.x - q.x, p.y - q.y) })).sort((a, b) => a.d - b.d)) {
        if (seen.has(o.p.t)) continue;
        seen.add(o.p.t);
        near.push(o);
        if (near.length === k) break;
      }
      if (!near.length) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const md = near[near.length - 1].d || 1;
      near.forEach(({ p, d }, i) => {
        p.s = 0.99 - d / (md * 2.2);
        ctx.strokeStyle = `rgba(212,255,58,${0.7 - i * 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.fillStyle = LIME;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, 6.29);
        ctx.fill();
        ctx.strokeStyle = "rgba(212,255,58,.3)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, 0, 6.29);
        ctx.stroke();
      });
      ctx.strokeStyle = LIME;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 10, 0, 6.29);
      ctx.stroke();
      ctx.fillStyle = LIME;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 3.5, 0, 6.29);
      ctx.fill();

      // 2. attend: the retrieved skills become a sequence
      const fs = mob ? 11 : 13;
      ctx.font = `${fs}px 'JetBrains Mono',monospace`;
      const seq = near.map((o) => o.p);
      const ws = seq.map((p) => ctx.measureText(p.t).width + fs * 1.4);
      const gap = fs * 0.8;
      const tot = ws.reduce((a, b) => a + b, 0) + gap * (seq.length - 1);
      const x0 = mob ? W * 0.06 : Math.max(W * 0.5, W * 0.91 - tot);
      const y0 = mob ? H * 0.3 : H * 0.42;
      let x = x0;
      const slots = seq.map((p, i) => {
        const s = { p, x, w: ws[i] };
        x += ws[i] + gap;
        return s;
      });
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = "rgba(212,255,58,.25)";
      for (const s of slots) {
        ctx.beginPath();
        ctx.moveTo(s.p.x, s.p.y);
        ctx.lineTo(s.x + s.w / 2, y0 - fs * 1.3);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      const qi = Math.floor(tt * 1.6) % slots.length;
      const Q = slots[qi];
      let wts = slots.map((s, j) => (j === qi ? 0 : ((s.p.s ?? 0) + 0.2) * (0.4 + hsh(qi, j + seq.length))));
      const sum = wts.reduce((a, b) => a + b, 0) || 1;
      wts = wts.map((v) => v / sum);
      const mx = Math.max(...wts) || 1;
      slots.forEach((s, j) => {
        if (j === qi) return;
        const a = wts[j] / mx;
        const sx = Q.x + Q.w / 2,
          ex = s.x + s.w / 2,
          lift = 26 + Math.abs(sx - ex) * 0.22,
          by = y0 + fs * 0.9;
        ctx.strokeStyle = `rgba(${VIOLET_RGB},${0.15 + a * 0.8})`;
        ctx.lineWidth = 0.6 + a * 3;
        ctx.beginPath();
        ctx.moveTo(sx, by);
        ctx.bezierCurveTo(sx, by + lift, ex, by + lift, ex, by);
        ctx.stroke();
      });
      slots.forEach((s, j) => {
        const a = j === qi ? 1 : wts[j] / mx;
        ctx.fillStyle = j === qi ? VIOLET : `rgba(${VIOLET_RGB},${0.12 + a * 0.3})`;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(s.x, y0 - fs * 1.3, s.w, fs * 2.2, 7);
        else ctx.rect(s.x, y0 - fs * 1.3, s.w, fs * 2.2);
        ctx.fill();
        ctx.fillStyle = j === qi ? "#09090a" : BONE;
        ctx.fillText(s.p.t, s.x + fs * 0.7, y0 + fs * 0.25);
        if (!mob) {
          ctx.fillStyle = MUTED;
          ctx.font = "9px 'JetBrains Mono',monospace";
          ctx.fillText((s.p.s ?? 0).toFixed(2), s.x + 2, y0 - fs * 1.3 - 5);
          ctx.font = `${fs}px 'JetBrains Mono',monospace`;
        }
      });
      ctx.font = "10px 'JetBrains Mono',monospace";
      ctx.fillStyle = LIME;
      ctx.fillText("① retrieve · top-k", x0, y0 - fs * 1.3 - 22);
      ctx.fillStyle = VIOLET;
      if (mob) {
        ctx.fillText("② attend · self-attention", x0, y0 + fs * 0.9 + 70);
      } else {
        ctx.textAlign = "right";
        ctx.fillText("② attend · self-attention", x0 + tot, y0 - fs * 1.3 - 22);
        ctx.textAlign = "start";
      }

      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden />;
}

/** Motion helpers shared by the hand-written animations (canvas, scroll effects, cursor). */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const pad2 = (n: number) => String(n).padStart(2, "0");

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

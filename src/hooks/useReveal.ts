import { useEffect } from "react";

/**
 * Adds `is-in` to every `[data-reveal]`, `[data-on-view]` and `[data-reveal-serif]`
 * element the first time it scrolls into view, and counts up any `[data-count]`
 * number inside it. Call once per page, after the page's sections have rendered.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]:not(.is-in),[data-on-view]:not(.is-in),[data-reveal-serif]:not(.is-in)")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count);
  const dec = Number(el.dataset.dec || 0);
  const suffix = el.dataset.suf || "";
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 1600);
    const eased = 1 - Math.pow(1 - k, 4);
    el.textContent = (to * eased).toFixed(dec) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

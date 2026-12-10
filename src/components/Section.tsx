/** Numbered section label, e.g. "02 — Selected work". */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="section-label mono" data-reveal>
      <span>{index}</span> {children}
    </div>
  );
}

/** Splits text into per-character spans for the slide-up title animation. */
export function SplitText({ text, base = 0, onView = false }: { text: string; base?: number; onView?: boolean }) {
  return (
    <span
      className="split"
      aria-hidden
      data-chars
      {...(onView ? { "data-on-view": "" } : {})}
      style={{ ["--base" as string]: `${base}s` }}
    >
      {[...text].map((c, i) => (
        <span key={i} className="char" style={{ ["--i" as string]: i }}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

import { profile } from "@/data/profile";

export type SocialKind = "github" | "linkedin" | "instagram" | "facebook";

const SOCIALS: { kind: SocialKind; label: string; url: string }[] = [
  { kind: "github", label: "GitHub", url: profile.github },
  { kind: "linkedin", label: "LinkedIn", url: profile.linkedin },
  { kind: "instagram", label: "Instagram", url: profile.instagram },
  { kind: "facebook", label: "Facebook", url: profile.facebook },
];

/** Monochrome brand marks in currentColor. */
export function SocialIcon({ kind, size = 18 }: { kind: SocialKind; size?: number }) {
  const common = { width: size, height: size, "aria-hidden": true, focusable: false } as const;
  switch (kind) {
    case "github":
      return (
        <svg {...common} viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.3h-2.6C11.6 2.3 10.5 4 10.5 6.4v2.1H8v3.3h2.5V22H14V11.8h2.7l.4-3.3z" />
        </svg>
      );
  }
}

export function DownloadIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function EyeIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** The four social links as icon buttons. Style comes from `className` (e.g. "socials socials-hero"). */
export function SocialLinks({ className = "socials", size = 18 }: { className?: string; size?: number }) {
  return (
    <ul className={className}>
      {SOCIALS.map((s) => (
        <li key={s.kind}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            <SocialIcon kind={s.kind} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Thin strip of social icons fixed to the left edge on wide screens. */
export function SideRail() {
  return (
    <aside className="side-rail" aria-label="Social links">
      <span className="rail-line" aria-hidden />
      <SocialLinks className="socials socials-rail" size={17} />
      <span className="rail-line" aria-hidden />
    </aside>
  );
}

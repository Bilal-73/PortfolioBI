import type { CSSProperties } from "react";
import type { Glyph as GlyphName } from "@/lib/portfolioIndex";
import type { ProjectViz } from "@/data/projects";

/** 24×24 line icons used in the search window, the chatbot and the Compare cards. */
const GLYPHS: Record<GlyphName, string> = {
  graph: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 8.2 10.8 15.8M15.8 7.4 13.3 15.8M8.5 6.8h7"/>',
  docs: '<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>',
  page: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 10h16M10 10v11"/>',
  face: '<circle cx="12" cy="9" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  fields: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  flow: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  boxes: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6" y="8" width="6" height="5" stroke-dasharray="2 2"/><path d="m14 15 2-3 3 4"/>',
  term: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/>',
  langs: '<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-5 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  hub: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="3.5" r="1.5"/><circle cx="20" cy="16" r="1.5"/><circle cx="4" cy="16" r="1.5"/><path d="M12 5v4M18.7 15.2l-4.1-2M5.3 15.2l4.1-2"/>',
  q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  file: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>',
  gh: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
};

export function Glyph({ name, strokeWidth = 2.2, className }: { name: GlyphName; strokeWidth?: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      dangerouslySetInnerHTML={{ __html: GLYPHS[name] }}
    />
  );
}

/** Coloured rounded-square icon (Raycast style). "brand" uses the accent colour; without a hue it is grey. */
export function Icon({ name, hue }: { name: GlyphName; hue?: number | "brand" }) {
  const cls = hue === undefined ? " grey" : hue === "brand" ? " brand" : "";
  return (
    <span className={`ic${cls}`} style={typeof hue === "number" ? ({ "--h": hue } as CSSProperties) : undefined}>
      <Glyph name={name} />
    </span>
  );
}

/** Larger white line drawings for the top of each project card (200×120). Illustrations, not data. */
const ART: Record<ProjectViz, string> = {
  graph: '<rect x="10" y="20" width="70" height="80" rx="10"/><rect x="22" y="50" width="34" height="28" stroke-dasharray="4 4"/><circle cx="130" cy="40" r="12"/><circle cx="170" cy="80" r="12"/><circle cx="120" cy="95" r="12"/><path d="M140 47l22 25M132 52l-8 31M85 60h25"/>',
  docs: '<rect x="20" y="15" width="160" height="26" rx="13"/><path d="M30 62h110M30 78h80"/><rect x="118" y="70" width="22" height="16" rx="4" fill="#fff"/><rect x="20" y="96" width="46" height="16" rx="4"/><rect x="76" y="96" width="46" height="16" rx="4"/><rect x="132" y="96" width="46" height="16" rx="4" fill="#fff"/>',
  page: '<rect x="20" y="10" width="80" height="100" rx="8"/><path d="M32 28h56M32 40h44"/><rect x="32" y="52" width="56" height="26"/><path d="M32 65h56M60 52v26"/><rect x="118" y="34" width="66" height="22" rx="11"/><rect x="118" y="66" width="66" height="32" rx="8"/>',
  face: '<rect x="62" y="6" width="76" height="108" rx="14"/><circle cx="100" cy="46" r="22" stroke-dasharray="5 5"/><circle cx="100" cy="42" r="9"/><path d="M86 62c4-8 24-8 28 0"/><path d="M80 90h40"/><path d="M150 50c10 0 14 10 14 18M158 40c16 2 22 18 22 30"/>',
  mail: '<rect x="20" y="14" width="160" height="26" rx="8"/><rect x="20" y="48" width="160" height="26" rx="8"/><rect x="20" y="82" width="160" height="26" rx="8" fill="rgba(255,255,255,.15)"/><path d="M150 27l6 6 10-12M150 61h16M150 95h16"/>',
  fields: '<rect x="20" y="8" width="76" height="104" rx="8"/><path d="M32 26h40M32 38h52M32 50h30M32 66h48M32 78h36"/><path d="M104 60h18"/><rect x="128" y="20" width="56" height="20" rx="10"/><rect x="128" y="50" width="56" height="20" rx="10" fill="rgba(255,255,255,.2)"/><rect x="128" y="80" width="56" height="20" rx="10"/>',
  flow: '<circle cx="100" cy="60" r="22"/><rect x="14" y="14" width="56" height="24" rx="12"/><rect x="130" y="14" width="56" height="24" rx="12" fill="rgba(255,255,255,.2)"/><rect x="72" y="94" width="56" height="22" rx="11"/><path d="M80 48L60 38M120 48l20-10M100 82v12"/>',
  boxes: '<rect x="14" y="14" width="172" height="92" rx="10"/><rect x="36" y="34" width="50" height="50" stroke-dasharray="5 4"/><rect x="104" y="44" width="60" height="40" stroke-dasharray="5 4"/><path d="M14 96h172" stroke-dasharray="2 6"/><circle cx="40" cy="96" r="4" fill="#fff"/>',
  term: '<rect x="16" y="12" width="168" height="96" rx="10"/><path d="M16 32h168"/><circle cx="30" cy="22" r="3"/><circle cx="42" cy="22" r="3"/><path d="m34 52 14 12-14 12M60 80h40"/><rect x="118" y="48" width="50" height="40" rx="6" fill="rgba(255,255,255,.15)"/>',
  langs: '<rect x="14" y="24" width="72" height="72" rx="12"/><rect x="114" y="24" width="72" height="72" rx="12"/><path d="M34 46h32M50 40v6M42 46c0 12 10 22 22 24M58 46c0 10-8 18-18 22"/><path d="m134 82 16-34 16 34M139 72h22"/><path d="M92 60h16m-6-6 6 6-6 6"/>',
  chat: '<path d="M14 16h110v58H46l-22 20V74H14z"/><path d="M34 36h70M34 52h46"/><path d="M186 46H96v52h20v18l20-18h50z" fill="rgba(255,255,255,.12)"/><path d="M112 66h56M112 80h36"/>',
  hub: '<circle cx="100" cy="60" r="20"/><circle cx="100" cy="14" r="9"/><circle cx="160" cy="40" r="9"/><circle cx="160" cy="92" r="9"/><circle cx="100" cy="108" r="9"/><circle cx="40" cy="92" r="9"/><circle cx="40" cy="40" r="9"/><path d="M100 23v17M152 44l-34 10M152 88l-34-18M100 99V80M48 88l34-18M48 44l34 10"/>',
};

export function ProjectArt({ viz }: { viz: ProjectViz }) {
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      dangerouslySetInnerHTML={{ __html: ART[viz] }}
    />
  );
}

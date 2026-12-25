import type { CSSProperties } from "react";

/** Inline style for a gradient panel or dot coloured by a project's hue (read by .gradient, .ic, .dot). */
export const hueStyle = (hue: number) => ({ "--h": hue }) as CSSProperties;

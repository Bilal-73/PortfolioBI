const OPEN_EVENT = "palette:open";

/** Opens the ⌘K search popup (CommandPalette, mounted once in App). */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenPalette(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}

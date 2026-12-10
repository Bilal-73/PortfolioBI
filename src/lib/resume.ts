import { profile } from "@/data/profile";

/** Props for a link that downloads the résumé instead of opening it. */
export const resumeLink = {
  href: encodeURI(profile.resume),
  download: `${profile.name.replace(/\s+/g, "-")}-Resume.pdf`,
};

const OPEN_EVENT = "resume:open";

/** Opens the résumé popup (ResumeDialog, mounted once in App). */
export function openResume() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenResume(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}

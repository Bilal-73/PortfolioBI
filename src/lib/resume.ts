import { profile } from "@/data/profile";

/** Props for a link that downloads the résumé instead of opening it. */
export const resumeLink = {
  href: encodeURI(profile.resume),
  download: `${profile.name.replace(/\s+/g, "-")}-Resume.pdf`,
};

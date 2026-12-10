import data from "@/content/profile.json";

export interface Profile {
  name: string;
  currentRole: string;
  currentCompany: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  /** Hero intro line; text in [brackets] is highlighted. */
  intro: string;
  /** Rotating phrases after "currently" in the hero. */
  heroRoles: string[];
  /** Résumé PDF linked from the contact section. */
  resume: string;
}

/** Edited in the admin (/admin) or in src/content/profile.json. */
export const profile: Profile = data;

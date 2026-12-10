import data from "@/content/skills.json";

export interface SkillGroup {
  label: string;
  items: string[];
}

/** Edited in the admin (/admin) or in src/content/skills.json. */
export const skillGroups: SkillGroup[] = data.skillGroups;

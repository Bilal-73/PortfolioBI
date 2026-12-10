import { skillGroups } from "@/data/skills";
import { SectionLabel } from "./Section";

/** Bento grid of the stack. Layout and icon per group label; content comes from skills.ts. */
const LAYOUT: Record<string, { cls: string; icon: string; big?: string }> = {
  "AI & ML": { cls: "tile-ai", icon: "◎", big: "Retrieval, agents & vision" },
  Languages: { cls: "", icon: "{ }" },
  "Front end": { cls: "", icon: "▣" },
  Frameworks: { cls: "tile-half", icon: "⚙" },
  "Data & infra": { cls: "tile-full", icon: "☁" },
};
const ORDER = ["AI & ML", "Languages", "Front end", "Frameworks", "Data & infra"];

export function Skills() {
  const groups = [...skillGroups].sort((a, b) => ORDER.indexOf(a.label) - ORDER.indexOf(b.label));
  return (
    <section className="stack" id="stack">
      <SectionLabel index="05">Stack</SectionLabel>
      <h2 className="big-title" data-reveal>
        Tools I <em>reach for</em>.
      </h2>
      <div className="bento">
        {groups.map((g, i) => {
          const l = LAYOUT[g.label] ?? { cls: "", icon: "•" };
          return (
            <div className={`tile ${l.cls} spot`} data-reveal style={{ ["--d" as string]: `${i * 0.06}s` }} key={g.label}>
              <div className="tile-head mono">
                <span>{g.label}</span>
                <span className="tile-icon">{l.icon}</span>
              </div>
              {l.big && <p className="tile-big">{l.big}</p>}
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import { certifications, experiences } from "@/data/experience";
import { skillGroups, type SkillGroup } from "@/data/skills";

/** Python (or whatever comes first in Languages) drawn inside a CPU chip. */
function ChipArt({ label }: { label: string }) {
  const pins = [0, 1, 2, 3, 4, 5].map((i) => {
    const p = 30 + i * 18;
    return <path key={i} d={`M${p} 8v14M${p} 128v14M8 ${p}h14M128 ${p}h14`} />;
  });
  return (
    <svg className="chip-art" viewBox="0 0 150 150" fill="none" stroke="var(--g)" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <rect x="24" y="24" width="102" height="102" rx="10" fill="rgb(var(--g-rgb) / .08)" />
      <rect x="40" y="40" width="70" height="70" rx="6" fill="#0c0c0d" />
      {pins}
      <text x="75" y="84" textAnchor="middle" fill="var(--g)" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="24">
        {label}
      </text>
    </svg>
  );
}

/** A small feed-forward network, last node lit. Decorative. */
function NetArt() {
  const layers = [
    [30, 80],
    [15, 55, 95],
    [35, 75],
    [55],
  ].map((ys, l) => ys.map((y) => [20 + l * 70, y] as const));
  const edges: ReactNode[] = [];
  for (let l = 0; l < layers.length - 1; l++)
    for (const a of layers[l]) for (const b of layers[l + 1]) edges.push(<path key={`${a}-${b}`} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />);
  const all = layers.flat();
  return (
    <svg className="net-art" viewBox="0 0 250 110" aria-hidden>
      <g stroke="rgb(var(--g-rgb) / .35)" strokeWidth="1.2">{edges}</g>
      {all.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill={i === all.length - 1 ? "var(--g)" : "#0c0c0d"} stroke="var(--g)" strokeWidth="2" />
      ))}
    </svg>
  );
}

const Chips = ({ items, dot = false }: { items: string[]; dot?: boolean }) => (
  <ul className="kv">
    {items.map((s) => (
      <li key={s} className="chip">
        {dot && <i aria-hidden />}
        {s}
      </li>
    ))}
  </ul>
);

/** Frameworks in two rows that drift in opposite directions (static under reduced motion). */
function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const row = (list: string[], rev: boolean) => (
    <div className={`mq${rev ? " rev" : ""}`}>
      {[...list, ...list].map((s, i) => (
        <span key={i} className="chip" aria-hidden={i >= list.length || undefined}>
          {s}
        </span>
      ))}
    </div>
  );
  return (
    <div className="mq-rows">
      {row(items.slice(0, half), false)}
      {row(items.slice(half), true)}
    </div>
  );
}

const find = (label: string) => skillGroups.find((g) => g.label === label);

/** "Bilal Imran. Full specs.": the skills as a product-page bento of spec tiles. */
export function Specs() {
  const langs = find("Languages");
  const ai = find("AI & ML");
  const fw = find("Frameworks");
  const data = find("Data & infra");
  const front = find("Front end");
  const known = new Set([langs, ai, fw, data, front]);
  const other: SkillGroup[] = skillGroups.filter((g) => !known.has(g));
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const from = experiences[0]?.promoted && experiences[1]?.company === experiences[0].company ? experiences[1] : undefined;

  return (
    <section className="specs-sec" id="specs">
      <div className="gridbg" aria-hidden />
      <div className="in">
        <div className="eb">Tech specs</div>
        <h2 className="h2">
          {profile.name}. <span>Full specs.</span>
        </h2>
        <p className="lede">
          {total} skills across {skillGroups.length} groups, all from real projects and work.
        </p>

        <div className="tiles">
          <article className="tile t-model" data-reveal>
            <span className="lbl">Model</span>
            <h3>{profile.currentRole}</h3>
            <p>
              At {profile.currentCompany}, {profile.location}.{from && ` Promoted from ${from.role}.`}
            </p>
          </article>

          {langs && langs.items.length > 0 && (
            <article className="tile t-chip" data-reveal>
              <ChipArt label={langs.items[0].slice(0, 2).toUpperCase()} />
              <div>
                <span className="lbl">Chip</span>
                <h3>{langs.items[0]}</h3>
                {langs.items.length > 1 && <p>With {langs.items.slice(1).join(" and ")} on the side.</p>}
              </div>
            </article>
          )}

          {ai && (
            <article className="tile t-neural" data-reveal>
              <span className="lbl">Neural engine</span>
              <NetArt />
              <Chips items={ai.items} />
            </article>
          )}

          {fw && (
            <article className="tile t-fw" data-reveal>
              <span className="lbl">Frameworks</span>
              <h3>{fw.items.length} frameworks</h3>
              <p className="sr-only">{fw.items.join(", ")}</p>
              <Marquee items={fw.items} />
            </article>
          )}

          {data && (
            <article className="tile t-half" data-reveal>
              <span className="lbl">Storage &amp; connectivity</span>
              <h3>Data &amp; infra</h3>
              <Chips items={data.items} dot />
            </article>
          )}

          {front && (
            <article className="tile t-half" data-reveal>
              <span className="lbl">Display</span>
              <h3>Front end</h3>
              <ul className="screen">
                {front.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          )}

          {other.map((g) => (
            <article className="tile t-half" key={g.label} data-reveal>
              <span className="lbl">{g.label}</span>
              <Chips items={g.items} />
            </article>
          ))}

          <article className="tile t-box" data-reveal>
            <span className="lbl">In the box</span>
            <dl>
              {[
                [projects.length, "Projects"],
                [caseStudies.length, "Case studies"],
                [certifications.length, "Certificates"],
                [1, "Résumé"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

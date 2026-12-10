import type { ProjectViz as VizKind } from "@/data/projects";

/** Small SVG illustrations for the project cards (viewBox 400×170). Colours follow the card's `--c`. */
const LN = "rgba(255,255,255,.16)";
const C = "var(--c)";
const S2 = "#1c1c1f";

const T = ({ x, y, c = "#8b8b90", a = "start", z = 10, children }: { x: number; y: number; c?: string; a?: "start" | "middle" | "end"; z?: number; children: string }) => (
  <text x={x} y={y} fill={c} textAnchor={a} fontFamily="JetBrains Mono, monospace" fontSize={z}>
    {children}
  </text>
);

const lines = (n: number, x: number, y0: number, dy: number, long: number, short: number, hit?: number) =>
  Array.from({ length: n }, (_, j) => (
    <rect key={j} x={x} y={y0 + j * dy} width={j % 2 ? short : long} height={4} rx={2} fill={hit === j ? C : "rgba(255,255,255,.12)"} className={hit === j ? "pulse-dot" : undefined} />
  ));

function Graph() {
  const n: [number, number, string][] = [
    [80, 50, "person"],
    [200, 36, "dog"],
    [320, 58, "chair"],
    [130, 118, "left_of"],
    [270, 118, "near"],
  ];
  return (
    <>
      {[
        [0, 3],
        [1, 3],
        [1, 4],
        [2, 4],
      ].map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={LN} />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={`f${i}`} className="flow" x1={200} y1={88} x2={n[i][0]} y2={n[i][1]} stroke={C} />
      ))}
      {n.map(([x, y, t], i) => (
        <g key={t}>
          <circle cx={x} cy={y} r={i < 3 ? 5 : 3.5} fill={i < 3 ? "#eeede7" : "#8b8b90"} />
          <T x={x + 9} y={y + 4}>
            {t}
          </T>
        </g>
      ))}
      <circle cx={200} cy={88} r={7} fill={C} className="pulse-dot" />
      <T x={212} y={92} c={C} z={9}>
        Q: what's left of the dog?
      </T>
    </>
  );
}

const Docs = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${200 + (i - 2) * 46} 18) rotate(${(i - 2) * 6} 0 58)`}>
        <rect x={-46} width={92} height={116} rx={6} fill={S2} stroke={i === 2 ? C : LN} />
        {lines(6, -36, 14, 12, 72, 48, i === 2 ? 2 : undefined)}
      </g>
    ))}
  </>
);

const Page = () => (
  <>
    <rect x={100} y={14} width={200} height={130} rx={8} fill={S2} stroke={LN} />
    <rect x={116} y={28} width={168} height={4} rx={2} fill="rgba(255,255,255,.14)" />
    <rect x={116} y={39} width={100} height={4} rx={2} fill="rgba(255,255,255,.14)" />
    <g stroke={C} fill="none">
      <rect x={116} y={58} width={80} height={70} rx={3} />
      <path d="M116 81h80M116 104h80M156 58v70" />
    </g>
    <rect x={206} y={58} width={78} height={70} rx={3} fill="none" stroke={LN} />
    <polyline points="212,120 230,96 248,108 266,78 280,88" fill="none" stroke={C} strokeWidth={2} />
  </>
);

const Face = () => (
  <>
    <g stroke={C} strokeWidth={2} fill="none">
      <path d="M150 26h-20v20M250 26h20v20M150 144h-20v-20M250 144h20v-20" />
    </g>
    <ellipse cx={200} cy={85} rx={36} ry={46} fill="none" stroke={LN} />
    {[
      [187, 74],
      [213, 74],
      [200, 90],
      [188, 106],
      [212, 106],
      [200, 110],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} fill={C} />
    ))}
    <T x={290} y={64} c={C}>
      match ✓
    </T>
    <T x={290} y={80}>
      liveness ✓
    </T>
    <T x={290} y={96}>
      gesture ✌
    </T>
  </>
);

const Mail = () => (
  <>
    {(
      [
        ["legit", "#8b8b90"],
        ["spam", "#ffa852"],
        ["phishing", C],
      ] as const
    ).map(([t, c], i) => (
      <g key={t} transform={`translate(80 ${16 + i * 44})`}>
        <rect width={240} height={34} rx={8} fill={S2} stroke={i === 2 ? c : LN} />
        <rect x={14} y={11} width={110} height={5} rx={2} fill="rgba(255,255,255,.18)" />
        <rect x={14} y={20} width={70} height={4} rx={2} fill="rgba(255,255,255,.1)" />
        <T x={226} y={21} c={c} a="end">
          {t}
        </T>
      </g>
    ))}
  </>
);

const Fields = () => (
  <>
    <rect x={60} y={14} width={110} height={136} rx={6} fill={S2} stroke={LN} />
    {Array.from({ length: 7 }, (_, j) => (
      <rect key={j} x={74} y={28 + j * 16} width={j % 3 ? 64 : 84} height={4} rx={2} fill="rgba(255,255,255,.13)" />
    ))}
    <line className="flow" x1={176} y1={80} x2={212} y2={80} stroke={C} />
    {[
      ["name", "✓"],
      ["email", "✓"],
      ["skills", "Python, NLP"],
      ["category", "Data Science"],
    ].map(([k, v], i) => (
      <g key={k}>
        <T x={222} y={46 + i * 22}>
          {k}
        </T>
        <T x={290} y={46 + i * 22} c={i === 3 ? C : "#eeede7"}>
          {v}
        </T>
      </g>
    ))}
  </>
);

const Flow = () => (
  <>
    {(
      [
        [46, "plan"],
        [158, "tool"],
        [270, "answer"],
      ] as const
    ).map(([x, t], i) => (
      <g key={t}>
        <rect x={x} y={70} width={84} height={34} rx={17} fill={i === 1 ? C : S2} stroke={LN} />
        <T x={x + 42} y={91} c={i === 1 ? "#0d1000" : "#eeede7"} a="middle" z={11}>
          {t}
        </T>
        {i < 2 && <line className="flow" x1={x + 88} y1={87} x2={x + 108} y2={87} stroke={C} />}
      </g>
    ))}
    <T x={200} y={44} a="middle">
      calculator · search
    </T>
    <line className="flow" x1={200} y1={50} x2={200} y2={68} stroke={LN} />
  </>
);

const Boxes = () => (
  <>
    <path d="M0 130 Q100 110 200 124 T400 112 V170 H0Z" fill="rgba(255,255,255,.04)" />
    {(
      [
        [60, 52, 70, 80, "person", C],
        [170, 82, 96, 50, "car", "#52e2ff"],
        [296, 44, 54, 72, "dog", "#ff52c5"],
      ] as const
    ).map(([x, y, w, h, t, c]) => (
      <g key={t}>
        <rect x={x} y={y} width={w} height={h} fill="none" stroke={c} strokeWidth={2} />
        <rect x={x - 1} y={y - 14} width={t.length * 6.2 + 8} height={14} fill={c} />
        <T x={x + 3} y={y - 4} c="#0d1000" z={9.5}>
          {t}
        </T>
      </g>
    ))}
  </>
);

const Term = () => (
  <>
    <rect x={50} y={14} width={300} height={140} rx={8} fill="#0d0d0f" stroke={LN} />
    <circle cx={66} cy={28} r={4} fill="#ff52c5" />
    <circle cx={80} cy={28} r={4} fill="#ffa852" />
    <circle cx={94} cy={28} r={4} fill="#3dff8a" />
    {(
      [
        ["$ uvicorn api:app --reload", "#8b8b90"],
        ["INFO  running on :8000", "#eeede7"],
        ["$ streamlit run client.py", "#8b8b90"],
        ["→ POST /ask  200", C],
      ] as const
    ).map(([t, c], i) => (
      <T key={t} x={66} y={58 + i * 22} c={c} z={11}>
        {t}
      </T>
    ))}
  </>
);

const Langs = () => (
  <>
    {(
      [
        ["EN", "Hello, world", 100],
        ["DE", "Hallo, Welt", 200],
        ["FR", "Bonjour", 300],
      ] as const
    ).map(([c, t, x], i) => (
      <g key={c}>
        <circle cx={x} cy={66} r={24} fill={i === 0 ? C : S2} stroke={LN} />
        <T x={x} y={71} c={i === 0 ? "#0d1000" : "#eeede7"} a="middle" z={13}>
          {c}
        </T>
        <T x={x} y={116} a="middle">
          {t}
        </T>
        {i < 2 && <line className="flow" x1={x + 30} y1={66} x2={x + 70} y2={66} stroke={C} />}
      </g>
    ))}
  </>
);

const Chat = () => (
  <>
    <rect x={70} y={24} width={190} height={34} rx={14} fill={S2} stroke={LN} />
    <T x={86} y={45} c="#eeede7" z={10.5}>
      how do I reset my password?
    </T>
    <rect x={140} y={76} width={190} height={34} rx={14} fill={C} />
    <T x={156} y={97} c="#0d1000" z={10.5}>
      Settings → Security → Reset
    </T>
  </>
);

const Hub = () => (
  <>
    {["EN", "FR", "DE", "ES", "IT", "HI"].map((c, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = 200 + Math.cos(a) * 120,
        y = 78 + Math.sin(a) * 52;
      return (
        <g key={c}>
          <line className="flow" x1={200} y1={78} x2={x} y2={y} stroke={i === 0 ? C : LN} />
          <circle cx={x} cy={y} r={16} fill={i === 0 ? C : S2} stroke={LN} />
          <T x={x} y={y + 4} c={i === 0 ? "#0d1000" : "#eeede7"} a="middle" z={11}>
            {c}
          </T>
        </g>
      );
    })}
    <circle cx={200} cy={78} r={6} fill={C} className="pulse-dot" />
  </>
);

const VIZ: Record<VizKind, () => JSX.Element> = {
  graph: Graph,
  docs: Docs,
  page: Page,
  face: Face,
  mail: Mail,
  fields: Fields,
  flow: Flow,
  boxes: Boxes,
  term: Term,
  langs: Langs,
  chat: Chat,
  hub: Hub,
};

/** "text · [highlighted] · text" → spans with the bracketed part in the card colour. */
function Label({ text }: { text: string }) {
  return (
    <span className="viz-label">
      {text.split(/(\[[^\]]*\]+)/).map((part, i) =>
        part.startsWith("[") ? <b key={i}>{part.slice(1, part.endsWith("]]") ? -1 : -1)}</b> : <span key={i}>{part}</span>,
      )}
    </span>
  );
}

export function ProjectViz({ kind, label }: { kind: VizKind; label: string }) {
  const Viz = VIZ[kind];
  return (
    <div className="viz">
      {(kind === "docs" || kind === "page") && <div className="scan" />}
      <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <Viz />
      </svg>
      <Label text={label} />
    </div>
  );
}

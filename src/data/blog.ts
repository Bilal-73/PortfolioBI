/**
 * Blog posts: one Markdown file per post in src/content/blog/, written in the admin
 * (/admin → Blog) or by hand. The file starts with a small front-matter block:
 *
 *   ---
 *   title: How I evaluate a RAG pipeline
 *   date: 2027-01-10
 *   summary: One or two sentences shown on the blog list.
 *   tags: [RAG, Evaluation]
 *   cover: /uploads/cover.png   (optional)
 *   draft: false               (optional; drafts are hidden)
 *   ---
 *
 * The file name (without .md) is the post's URL: /blog/<file-name>.
 */
export interface Post {
  slug: string;
  title: string;
  /** ISO date, e.g. 2027-01-10. */
  date: string;
  summary: string;
  tags: string[];
  cover?: string;
  /** Markdown body. */
  body: string;
  /** Rough reading time in minutes (220 words a minute). */
  minutes: number;
}

const files = import.meta.glob("/src/content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function unquote(v: string) {
  const t = v.trim();
  return /^(['"]).*\1$/.test(t) ? t.slice(1, -1) : t;
}

/** Parses the small YAML subset Decap writes: `key: value`, `key: [a, b]` and `key:` followed by `- item` lines. */
function parse(slug: string, raw: string): (Post & { draft: boolean }) | null {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  const meta: Record<string, string | string[]> = {};
  let listKey = "";
  let blockKey = "";
  let block: string[] = [];
  const flush = () => {
    if (blockKey) meta[blockKey] = block.join(" ").trim();
    blockKey = "";
    block = [];
  };
  for (const line of m[1].split(/\r?\n/)) {
    // Folded / literal blocks ("summary: >-" followed by indented lines).
    if (blockKey) {
      if (/^\s+\S/.test(line)) {
        block.push(line.trim());
        continue;
      }
      flush();
    }
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      (meta[listKey] as string[]).push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, k, v] = kv;
    if (/^[>|][+-]?$/.test(v.trim())) {
      blockKey = k;
      listKey = "";
    } else if (v === "") {
      meta[k] = [];
      listKey = k;
    } else if (/^\[.*\]$/.test(v.trim())) {
      meta[k] = v.trim().slice(1, -1).split(",").map(unquote).filter(Boolean);
      listKey = "";
    } else {
      meta[k] = unquote(v);
      listKey = "";
    }
  }
  flush();
  const str = (k: string) => (typeof meta[k] === "string" ? (meta[k] as string) : "");
  const body = m[2].trim();
  if (!str("title")) return null;
  return {
    slug,
    title: str("title"),
    date: str("date").slice(0, 10),
    summary: str("summary"),
    tags: Array.isArray(meta.tags) ? meta.tags : str("tags") ? [str("tags")] : [],
    cover: str("cover") || undefined,
    body,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
    draft: str("draft") === "true",
  };
}

/** Published posts, newest first. */
export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parse(path.split("/").pop()!.replace(/\.md$/, ""), raw))
  .filter((p): p is Post & { draft: boolean } => !!p && !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  iso ? new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

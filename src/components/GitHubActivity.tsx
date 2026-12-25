import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

const user = profile.github.replace(/\/+$/, "").split("/").pop() ?? "";
const CACHE = "gh-repos";

function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  for (const [n, w] of [
    [31536000, "year"],
    [2592000, "month"],
    [86400, "day"],
    [3600, "hour"],
  ] as const)
    if (s >= n) {
      const v = Math.floor(s / n);
      return `${v} ${w}${v > 1 ? "s" : ""} ago`;
    }
  return "just now";
}

/** Latest public repos, fetched from GitHub's API when the section comes into view (cached for the visit). */
export function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const hit = sessionStorage.getItem(CACHE);
      if (hit) {
        setRepos(JSON.parse(hit));
        return;
      }
    } catch {
      /* storage unavailable: fetch instead */
    }
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=12`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((list: Repo[]) => {
          const picked = list.filter((r) => !r.fork && r.name.toLowerCase() !== user.toLowerCase()).slice(0, 6);
          setRepos(picked);
          try {
            sessionStorage.setItem(CACHE, JSON.stringify(picked));
          } catch {
            /* fine without the cache */
          }
        })
        .catch(() => setFailed(true));
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: "400px" });
    if (sec.current) io.observe(sec.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="gh-sec" id="github" ref={sec}>
      <div className="in">
        <div className="eb">On GitHub</div>
        <h2 className="h2">
          What I pushed <span>lately.</span>
        </h2>
        <div className="live">
          <i aria-hidden /> Pulled live from github.com/{user}
        </div>
        <div className="repos" aria-busy={!repos && !failed}>
          {failed ? (
            <p className="gh-fail">
              Couldn't reach GitHub right now.{" "}
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                See the repositories on GitHub ›
              </a>
            </p>
          ) : repos ? (
            repos.map((r) => (
              <a key={r.name} className="repo" href={r.html_url} target="_blank" rel="noopener noreferrer">
                <h3>{r.name}</h3>
                <p>{r.description || "No description yet."}</p>
                <div className="meta">
                  {r.language && (
                    <span>
                      <i aria-hidden />
                      {r.language}
                    </span>
                  )}
                  <span>Updated {ago(r.pushed_at)}</span>
                </div>
              </a>
            ))
          ) : (
            [0, 1, 2].map((i) => <div key={i} className="repo skel" aria-hidden />)
          )}
        </div>
      </div>
    </section>
  );
}

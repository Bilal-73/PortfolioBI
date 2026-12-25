# PortfolioBI: project context for Claude

Bilal Imran's personal portfolio site, live at https://portfoliobilalimran.netlify.app/. Repo: `Bilal-73/PortfolioBI`, default branch `main`. This file is the handoff between machines. Keep it up to date when something important changes.

## Stack and commands

- **Stack:** Vite, React 18, TypeScript, Tailwind CSS 3, shadcn/ui primitives in `src/components/ui/` (mostly unused), React Router, `marked` for blog Markdown. Framer Motion is still installed but unused.
- **Install:** `npm install`. A `bun.lockb` also exists; npm is what has been used.
- **Dev server:** `npm run dev` serves on port 8080. `.claude/launch.json` has a `dev` config, but `.claude/` is not committed, so recreate it if needed.
- **Checks:** `npm run build` builds, `npm test` runs vitest (one placeholder test), and `npx tsc -p tsconfig.app.json --noEmit` typechecks.
- **Lint:** `npm run lint` shows 3 errors that predate this work, in `ui/textarea.tsx`, `ui/command.tsx` and the `require()` in `tailwind.config.ts`. Lint the files you change instead: `npx eslint src/components/*.tsx src/pages src/data`.

## Structure

- `src/pages/Index.tsx` is the one-page site: Navbar, Hero, SearchSection, Marquee, Projects (Work), HowIBuild, Experience, Compare, Specs, Education, GitHubActivity, Contact, Footer.
- Other routes: `CaseStudy.tsx` (`/work/:id`), `PaidProjects.tsx` (`/paid-projects`), `Blog.tsx` (`/blog`), `BlogPost.tsx` (`/blog/:slug`), `NotFound.tsx`.
- `public/_redirects` sends every path to `index.html` on Netlify, so direct links to routes work.
- Content lives in **`src/content/*.json`** (profile, projects, case-studies, experience, education, certificates, skills) plus **`src/content/blog/*.md`**. The admin edits these files. `src/data/*.ts` holds the types and re-exports, so components import from `@/data/...`:
  - `profile.json`: name, role, links, hero paragraph (`intro`, `[brackets]` set in white), the rotating "Currently:" phrases (`heroRoles`), résumé path
  - `projects.json`: 12 projects. Card fields: `category`, `featured` (shown first), `caseStudy`, optional `image`, `viz` (line drawing in `ProjectArt.tsx`), `hue` (card gradient + icon colour), `oneLiner`. Compare/search fields: `input`, `output`, `keyIdea`, optional `proof` (only real awards or evaluations). `vizLabel` and `note` are left over from v3 and not shown.
  - `case-studies.json`, `experience.json` (newest first; a `promoted` current job shows the next job at the same company as its promotion track), `education.json`, `certificates.json`
  - `skills.json`: feeds the Tech specs section (group labels map to spec names in `Specs.tsx`) and search
  - `blog/*.md`: one Markdown file per post with front matter (title, date, summary, tags, cover, draft). File name = URL slug. Parsed by a small front-matter reader in `src/data/blog.ts`. No posts yet; `/blog` shows a "first post coming soon" state. **Never write posts for Bilal.**
- **Admin (`/admin`)**: Decap CMS, `public/admin/index.html` + `public/admin/config.yml` (the forms, including a Blog folder collection). Publishing commits to `main` on GitHub and Netlify rebuilds. Uploads go to `public/uploads`. Login is GitHub through Netlify's OAuth provider (needs a GitHub OAuth app whose keys Bilal adds in Netlify). Local preview: `npm run dev` plus `npm run admin` (decap-server on 8081), then open `http://localhost:8080/admin/index.html` and click Login; edits write straight to the files on disk. When adding a content field, add it to the JSON, the type in `src/data`, and `config.yml`.
- Shared pieces:
  - `lib/portfolioIndex.ts`: one index over all content, used by search, ⌘K and the chatbot. Hand-written preset answers built from the data, a "does he know X" skill answer, and IDF keyword retrieval as fallback. Every answer has sources. No AI model, nothing leaves the browser.
  - `Search.tsx`: the Raycast-style `SearchWindow` (list + detail pane), `SearchSection` (types demo searches until touched) and `CommandPalette` (⌘K / Ctrl+K on every page; `openPalette()` in `lib/palette.ts`).
  - `Chatbot.tsx`: "Ask me" bubble on every page, answers from `portfolioIndex` with sources. Bilal chose this free, no-AI version over a Claude-powered one.
  - `ProjectArt.tsx`: 24px `Glyph`/`Icon` set and 200×120 card drawings per `viz`. `lib/hue.ts` makes the `--h` style.
  - `HowIBuild.tsx`: "Live run": a Raycast-style terminal window pinned while you scroll; five steps (Parse, Retrieve, Reason, Evaluate, Ship) go queued → running → done and their log lines type out. Chosen from 3 options in `mockups/v7-howibuild.html` (also: pipeline line, stacked cards).
  - `Compare.tsx`: two projects head to head with a VS badge; shared tools glow in the accent colour.
  - `GitHubActivity.tsx`: latest public repos from the GitHub API, fetched when near view, cached per visit.
  - `ResumeDialog.tsx` (pdf.js popup, `openResume()` in `lib/resume.ts`), `hooks/useReveal.ts`, `hooks/useGo.ts` (route / "/#section" / external), `hooks/useDocumentTitle.ts`.

## Design system (v4 "Hybrid", dark only)

- Picked by Bilal from a theme picker built on [awesome-design-md](https://github.com/voltagent/awesome-design-md): **NVIDIA** style for the intro and headings, the **Raycast** command-palette window for search (he especially likes it), and **Framer** font and sizing for project cards. An Apple-style light version was rejected as dull.
- **Tokens** in `src/index.css`: `--bg #000`, `--text #f4f4f6`, `--mut #9c9c9d`, `--line`/`--line2`, and the brand accent **Electric blue** as six variables changed together: `--g #4f9dff`, `--g2` (hover), `--gdark` (text on white), `--g-rgb` (for `rgb(var(--g-rgb) / a)`), `--g-soft` (light tint), `--on-g` (text on the accent). Never hard-code the accent; `mockups/v8-colors.html` previews any colour live on the real site. Shadcn HSL tokens match. Use `--g`/`--mut`, not `--accent`/`--muted` (shadcn triplets). The variables are still named `--g` from the NVIDIA-green days.
- **Fonts** (@fontsource): Archivo 400–800 (`--nv`, headings, eyebrows, buttons), Inter (`--rc`, search window, chatbot), Inter Tight (`--fr`, project cards, Compare), JetBrains Mono (code). Tailwind: `font-display`, `font-sans`, `font-tight`, colour `brand`.
- **Specs** is a product-page bento of spec tiles (Python in a CPU chip, a neural-net drawing for AI & ML, scrolling framework rows, Data & infra, Front end, In the box), built from `skills.json` group labels; unknown groups get a plain tile. Picked from `mockups/v10-specs.html`.
- **Look:** NVIDIA = black, accent-coloured grid + glow, uppercase eyebrows with an accent bar (`.eb`), square 2px buttons (`.btn g` / `.btn o`), accent corner squares on boxes. Raycast = glassy dark window, coloured rounded-square icons (`.ic`), `kbd` hints. Framer = big tight Inter Tight titles, gradient-top cards (`.pcard`, `.gradient` from `--h`). Experience is a dark bento (current role + promotion track big, earlier jobs as small cards, counts row), picked from 3 options in `mockups/v9-experience-loader.html`.
- **Motion:** respects `prefers-reduced-motion` (global CSS rule plus `prefersReducedMotion()` in JS). No custom cursor or grain.
- **Boot loader:** plain HTML/CSS/JS in `index.html` (`#boot`), so it shows before the JS bundle arrives. It fades in only after 350ms, creeps toward 92%, shows rotating "Did you know?" facts after ~1.8s and a slow-connection note after 6s. `main.tsx` calls `window.__bootDone()` once fonts and the hero photo are ready (4s cap). Its accent colour and facts are hard-coded copies: update them if the brand colour or the facts change.
- **No invented numbers:** card drawings are illustrations; Compare shows "No evaluation published yet" when `proof` is empty.

## How Bilal likes to work (important)

- **Questions before code.** Ask a few clarifying questions, then show a **preview or mockup first**, and only write app code after he says "approved". He has said "don't code right now… create the UI frames first… then I will approve it."
- **Mockups are local only.** Mockups go in `mockups/` as standalone HTML. That folder is deliberately **not committed**, so it won't exist on a fresh clone.
- **Git workflow:** feature branch → push → PR into `main` → he approves and merges. Don't commit or push unless he asks. The `gh` CLI was not installed on the first laptop, so PRs were opened with a pre-filled GitHub "compare" URL.
- **No invented facts.** Never invent metrics, roles or dates for case studies. If numbers are missing, describe the method instead.
- **Language:** he writes casual English mixed with Roman Urdu. Reply in plain English.

## History

1. **Editorial redesign** (PR #1, merged): ink-on-paper, one accent colour. Replaced later.
2. **Playful pop redesign** (PR #2, merged 2026-10-15, commit `e91acbe`):
   - The current design, approved from clickable frames.
   - Hero: a rotating highlight word ("sees / reads / reasons / listens", where "ships" was dropped because it duplicated the headline), the terminal, a draggable polaroid photo, and draggable stickers that snap back.
   - Projects: a bento grid with filters, plus case-study pages for **NS-VQA** and **Medical RAG**.
   - The rest: a zigzag experience timeline, sticker skill boards, an education stamp and a big contact section.
3. **Avatar experiment (rejected, removed):** a cartoon SVG avatar was rejected because it didn't look like him and the style was wrong. A real-photo round sticker with a waving hand was rejected for being too big, in the wrong spot, and less liked than the old version. The **original small tilted polaroid was restored**. Don't propose avatars or greeters again unless he asks.
4. **LinkedIn:** short posts were drafted openly saying the site was "vibe coded" with Claude Code. Whether he posted it is unknown.
5. **Retrieve + Attend redesign (v3)**, branch `redesign/v3-retrieve-attend`: dark, lime + violet, hero canvas that retrieves skills then shows self-attention between them, pinned horizontal Work rail, "Ask my portfolio" section, timeline with the TEO promotion, bento Stack, giant Contact. Replaces the playful pop design (removed `Education.tsx`, `TerminalCard.tsx`, `DarkModeToggle.tsx`, `Reveal.tsx`, `NavLink.tsx`, `useTheme.tsx`; dropped DM Sans and Caveat). The polaroid photo is not in this design; he can ask to bring it back.
6. **TEO promotion:** AI Associate Software Engineer Jun – Aug 2026, promoted to AI Engineer Sep 2026.
7. **Hybrid redesign (v4)**, branch `redesign/v4-hybrid` (Dec 2026): mockups `mockups/v4-apple.html` (rejected), `v5-themes.html` (picker), `v6-hybrid.html` (approved, with the redesigned Compare). Added search + ⌘K, chatbot, How I build, Compare, Tech specs (replaces Stack), live GitHub, and the blog. Removed HeroCanvas, Ask, About, Skills, ProjectViz, Section, CustomCursor, Chrome (loader/grain/progress).

## Open items / ideas

- **Third case study:** Doculens or Gate Keeper AI. He hasn't decided.
- **Blog posts:** the blog is built but empty; Bilal writes the posts (in `/admin` → Blog).
- **GitHub repo descriptions:** most of his repos have no description, so the live GitHub cards say "No description yet." He can add them on GitHub.
- **Screenshots and real metrics:** he still needs to supply project screenshots (the `image` field of a project, uploadable in the admin) and real results numbers for the case studies.
- **Medical RAG details:** Medical RAG's case study says "Personal project" / "Code on GitHub" in the role and timeline boxes, because the real values aren't known. Confirm them with him.

## Gotchas

- **Framer Motion drag:** it overrides Tailwind `rotate-*` classes, so set rotation with `style={{ rotate: n }}` on motion elements. Don't use `dragConstraints` with a ref for the hero stickers (they jump on resize). Use `dragSnapToOrigin`.
- **Body transitions:** never transition `color` on `body`, because inherited text colour can freeze mid-transition.
- **Tailwind resets lists:** `list-style` is off by default; prose and other lists that need bullets set it back (see `.prose ul`).
- **Hash links:** links like `/#work` from other pages are re-scrolled after `document.fonts.ready` in `Index.tsx`. Sections have `scroll-margin-top` for the sticky 64px nav.
- **`fetchPriority` on `<img>`:** React 18 warns about it; don't use it.
- **Testing in Claude's browser pane:** the built-in browser pane pauses `requestAnimationFrame` while it's hidden, so animations look frozen during automated checks. Take screenshots or stub `requestAnimationFrame` before assuming something is broken.
- **Impeccable plugin:** if installed, its detector ignores live in `.impeccable/config.json`, which is not committed. One project-wide ignore covers the intentional `bounce-easing` overshoot.

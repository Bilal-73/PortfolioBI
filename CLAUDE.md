# PortfolioBI: project context for Claude

Bilal Imran's personal portfolio site, live at https://portfoliobilalimran.netlify.app/. Repo: `Bilal-73/PortfolioBI`, default branch `main`. This file is the handoff between machines. Keep it up to date when something important changes.

## Stack and commands

- **Stack:** Vite, React 18, TypeScript, Tailwind CSS 3, shadcn/ui primitives in `src/components/ui/` (mostly unused), React Router. Framer Motion is still installed but the v3 design no longer uses it.
- **Install:** `npm install`. A `bun.lockb` also exists; npm is what has been used.
- **Dev server:** `npm run dev` serves on port 8080. `.claude/launch.json` has a `dev` config, but `.claude/` is not committed, so recreate it if needed.
- **Checks:** `npm run build` builds, `npm test` runs vitest (one placeholder test), and `npx tsc -p tsconfig.app.json --noEmit` typechecks.
- **Lint:** `npm run lint` shows 3 errors that predate this work, in `ui/textarea.tsx`, `ui/command.tsx` and the `require()` in `tailwind.config.ts`. Lint the files you change instead: `npx eslint src/components/*.tsx src/pages src/data`.

## Structure

- `src/pages/Index.tsx` is the one-page site: Loader, Navbar, Hero, Marquee, About, Projects (Work), Experience, Ask, Skills (Stack), Contact, Footer.
- `src/pages/CaseStudy.tsx` is the `/work/:id` route. `src/pages/PaidProjects.tsx` is `/paid-projects` (freelance). `NotFound.tsx` is the 404.
- `public/_redirects` sends every path to `index.html` on Netlify, so `/work/:id` and `/paid-projects` work when opened directly (they used to 404).
- Content lives in **`src/content/*.json`** (profile, projects, case-studies, experience, education, certificates, skills). The admin edits these files. `src/data/*.ts` only holds the TypeScript types and re-exports the JSON, so components import from `@/data/...` as before:
  - `profile.json`: name, role, links, hero intro (`[brackets]` highlighted), the rotating "currently" phrases, résumé path
  - `projects.json`: 12 projects. Each has `category`, `featured`, `caseStudy`, optional `image`, plus the card visual fields `viz` (which SVG in `ProjectViz.tsx`), `hue` (card colour), `vizLabel` (caption; `[brackets]` are highlighted), `note` (footer line) and `oneLiner`
  - `case-studies.json`: long-form write-ups for projects with `caseStudy: true`
  - `experience.json` (jobs, newest first; optional `promoted`, `summary` when there are no bullets), `education.json`, `certificates.json`
  - `skills.json`: also feeds the hero's floating skill points and the Stack bento (layout per group label in `Skills.tsx`)
- **Admin (`/admin`)**: Decap CMS, `public/admin/index.html` + `public/admin/config.yml` (the forms). Publishing commits to `main` on GitHub and Netlify rebuilds. Uploads go to `public/uploads`. Login is GitHub through Netlify's OAuth provider (needs a GitHub OAuth app whose keys Bilal adds in Netlify). Local preview: `npm run dev` plus `npm run admin` (decap-server on 8081), then open `http://localhost:8080/admin/index.html` and click Login; edits write straight to the files on disk. When adding a content field, add it to the JSON, the type in `src/data`, and `config.yml`.
- Shared pieces:
  - `HeroCanvas.tsx`: the hero canvas. ① retrieve: the cursor (or an idle drift) is a query linked to its top-k nearest skills; ② attend: those skills form a row with violet self-attention arcs. Pauses when off screen.
  - `Ask.tsx`: "Ask my portfolio", a keyword-retrieval demo over `src/data` (IDF-weighted overlap + a few synonyms). Preset questions have hand-written answers with citations.
  - `Chrome.tsx`: Loader (once per session, sets `body.loaded`), ScrollProgress, Grain
  - `CustomCursor.tsx`: dot + ring, only on precise pointers without reduced motion; label via `data-cursor="LABEL"`. Also drives `.magnetic` pull and the spotlight on `.card` / `.spot`. Whole-card targets (project cards, certificate cards) deliberately have no `data-cursor` label and no tilt: the big label blob and tilt felt like the card was pushing the mouse away.
  - `Section.tsx`: `SectionLabel` (numbered label) and `SplitText` (per-character title animation)
  - `hooks/useReveal.ts`: adds `is-in` to `[data-reveal]` / `[data-on-view]` elements on scroll and counts up `[data-count]`

## Design system ("Retrieve + Attend", v3, dark only)

- Chosen by Bilal from a set of HTML variations (vector search, attention, and this combined one). Modelled on a reference portfolio he liked, re-implemented from scratch with his content.
- **Tokens** in `src/index.css`. Shadcn HSL tokens are set to the dark palette. The hand-written classes use plain CSS variables: `--bg #09090a`, `--text #eeede7`, `--mut #8b8b90`, `--lime #d4ff3a` (retrieval), `--violet #9d8cff` (attention), `--line`/`--line2`. Note `--mut`/`--lime`, not `--muted`/`--accent` (those are shadcn triplets).
- **Fonts:** Bricolage Grotesque (display/body), Instrument Serif italic (`em` accents), JetBrains Mono (labels), all via @fontsource. Tailwind: `font-display`, `font-serif`, `font-mono`, colours `lime`, `violet`.
- **Component classes** (plain CSS below the Tailwind layers): `.hero*`, `.marquee`, `.about-text`, `.stats`, `.hscroll`/`.track`/`.card`/`.viz`, `.timeline`/`.tl-*`, `.ask`/`.con`/`.log`, `.bento`/`.tile`/`.chips`, `.contact-title`/`.btn-big`, `.cs-*` (case study), `.free-grid`/`.terms` (paid projects), `.magnetic`, `.spot`.
- **Motion:** every animation respects `prefers-reduced-motion` (global CSS rule plus `prefersReducedMotion()` checks in JS). Work section pins and scrolls sideways above 980px; below that cards stack.
- **No invented numbers:** card visuals are illustrations. Labels avoid fake metrics (e.g. "match ✓", not a score).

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

## Open items / ideas

- **Third case study:** Doculens or Gate Keeper AI. He hasn't decided.
- **Screenshots and real metrics:** he still needs to supply project screenshots (the `image` field of a project, uploadable in the admin) and real results numbers for the case studies.
- **Medical RAG details:** Medical RAG's case study says "Personal project" / "Code on GitHub" in the role and timeline boxes, because the real values aren't known. Confirm them with him.

## Gotchas

- **Framer Motion drag:** it overrides Tailwind `rotate-*` classes, so set rotation with `style={{ rotate: n }}` on motion elements. Don't use `dragConstraints` with a ref for the hero stickers (they jump on resize). Use `dragSnapToOrigin`.
- **Body transitions:** never transition `color` on `body`, because inherited text colour can freeze mid-transition.
- **Tailwind `hidden` clash:** the nav hides with `.is-hidden`, not `.hidden` (Tailwind's `hidden` is `display:none`).
- **Hash links:** links like `/#projects` from other pages are re-scrolled after `document.fonts.ready` in `Index.tsx`.
- **Testing in Claude's browser pane:** the built-in browser pane pauses `requestAnimationFrame` while it's hidden, so animations look frozen during automated checks. Take screenshots or stub `requestAnimationFrame` before assuming something is broken.
- **Impeccable plugin:** if installed, its detector ignores live in `.impeccable/config.json`, which is not committed. One project-wide ignore covers the intentional `bounce-easing` overshoot.

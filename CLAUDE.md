# CLAUDE.md

Guidance for Claude when working in this repo (joshmcvey.com — Josh McVey's
personal site + resume). Astro 6 static build, deployed on Cloudflare Pages,
package manager is **pnpm**.

## Commands

| Command | Action |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm build` | `validate` then production build to `dist/` |
| `pnpm validate` | `typecheck` + `lint` (run before committing) |
| `pnpm typecheck` | `astro check` only |
| `pnpm lint` / `pnpm lint:fix` | Biome check / check with safe fixes |
| `pnpm resume:pdf` | Regenerate `public/resume.pdf` from resume v2 content |
| `pnpm sync:github` | Refresh `src/data/github-projects.json` from GitHub |
| `pnpm sync:prs` | Refresh `src/data/opentrons-prs.json` (homepage "Public work at Opentrons") |
| `pnpm setup:redirects` | Cloudflare Page Rules for alternate-domain canonicalization |

## Where content lives

All human-facing copy is data, not markup. Edit the data files; the Astro
pages ([src/pages/index.astro](src/pages/index.astro)) just render them.

- [src/content/site-copy.ts](src/content/site-copy.ts) — hero, facets ("what I'm good at"), experience timeline, AI section, contact.
- [src/content/career-map.ts](src/content/career-map.ts) — the overlapping career timeline.
- [src/content/resume-facts.ts](src/content/resume-facts.ts) — structured facts that feed the machine-readable exports (`/resume.txt`, `/resume.md`, `/llms.txt`) via [src/lib/resume-export.ts](src/lib/resume-export.ts).
- [src/site.ts](src/site.ts) — name, page `<title>`, meta description, canonical links, email.

## Positioning conventions (keep consistent everywhere)

- Lead with hands-on software engineering, quality engineering, CI/CD, and
  developer experience. Keep Lead SDET, Test Architect, and hardware-in-the-loop
  testing visible as established capabilities. Show the February 2024 SDET III
  to SDET IV promotion and the Build & Release Manager functional assignment,
  which the archived profile also dates to February 2024. Josh has managed one
  direct report since 2025.
- Describe current lead-level development on the **Opentrons AI platform** and
  keep documented v1 details attached to **Opentrons AI v1**. Keep coursework
  and exploration distinct from applied experience. Josh dates his broader AI
  and agentic experience to 2023.
- Target full-time onsite or hybrid roles in Lawrence, Topeka, or greater
  Kansas City and fully remote US roles. Josh welcomes occasional business travel
  and values face-to-face time with customers and teammates.
- Number style is a **numeral + "+"** ("20+ years"), never spelled out ("twenty").
  Two intentional numbers, do not "reconcile" them:
  - **"20+ years"** — full career (2000–present), used everywhere: resume,
    career map, experience summaries.
  - **"15+ years in software"** — the hero lede only
    ([site-copy.ts](src/content/site-copy.ts)), a deliberate software-specific
    tenure distinct from the full-career figure.
- Name capitalization is **McVey** (not "Mcvey").
- Opentrons HQ is **Long Island City, NY** (the old LinkedIn PDF said "Queens").
- Josh is remote from **Lawrence, KS**.

## Resume system (the important part)

The downloadable PDF is **generated**, not hand-made. Three layers:

1. **Source of truth** — [docs/resume-source.md](docs/resume-source.md).
   Every career fact, aggregated verbatim from (a) the website data files and
   (b) the original LinkedIn PDF export. This is the archive/input. When a fact
   changes, update this file first.

2. **Resume v2 content** — [scripts/resume-content.mjs](scripts/resume-content.mjs).
   The curated, optimized resume as a plain-JS data object (title, summary,
   skill groups, experience, education, certs). Written to be ATS/LLM-friendly:
   standard section names, keyword-dense skills, impact-first bullets, ~two
   pages. **This is what you edit to change the PDF's wording.**

3. **Generator** — [scripts/generate-resume-pdf.mjs](scripts/generate-resume-pdf.mjs).
   Renders the v2 content to [public/resume.pdf](public/resume.pdf) using
   `pdfkit` (pure JS, no headless browser). Clean single-column, two pages.

### How to change the resume

**Required for every website or resume content change:** keep the separate PDF
content in `scripts/resume-content.mjs` synchronized whenever wording,
positioning, career facts, skills, experience, or role preferences change
anywhere in this repo, even if Josh asks only for a homepage edit. Always update
that file, regenerate and verify `public/resume.pdf`, and include both with the
related website changes when committing. Do not wait for a separate PDF request
or assume that changing `src/content/` or running `pnpm build` updates the PDF.
See [AGENTS.md](AGENTS.md) for the shared synchronization checklist.

1. Edit facts in [docs/resume-source.md](docs/resume-source.md) if the
   underlying truth changed.
2. Edit [scripts/resume-content.mjs](scripts/resume-content.mjs) for what
   actually appears on the PDF.
3. Run `pnpm resume:pdf` to regenerate `public/resume.pdf`.
4. Commit the regenerated `public/resume.pdf` and `src/data/resume-pdf.json`.
   Astro serves the PDF statically and uses the JSON for the download filename.

**Never hand-edit `public/resume.pdf`.** It is generated. A PreToolUse hook in
[.claude/settings.json](.claude/settings.json) blocks Write/Edit on that path and
points you back to `pnpm resume:pdf`. The generator itself (Node writing the file)
is unaffected.

### Download filename

Both homepage links suggest a name like `JoshMcVeyResume-2026-11-29T18-30-00Z.pdf`.
`pnpm resume:pdf` records the generation timestamp in UTC in
`src/data/resume-pdf.json` and the PDF creation metadata. The homepage replaces
the clock's colons with hyphens for filename compatibility. The public URL is
`/resume.pdf`, and the timestamp stays the same across site-only rebuilds.

### Verifying the PDF (recommended after any layout change)

`pdfkit` gives no visual feedback, so verify two things:

- **Text is extractable** (ATS/LLM search) — parse with `pdfjs-dist`.
- **Layout looks right** (no overlaps, correct page count) — render pages to PNG
  with `pdfjs-dist` + `@napi-rs/canvas` and view the images.

These two packages are **not** project dependencies (only `pdfkit` is). Install
them temporarily for a check, then remove:

```bash
pnpm add -D pdfjs-dist @napi-rs/canvas
# ...run a throwaway script that getDocument()s public/resume.pdf,
#    calls getTextContent() to check words, and page.render() to a canvas PNG...
pnpm remove pdfjs-dist @napi-rs/canvas
```

Import path for Node: `pdfjs-dist/legacy/build/pdf.mjs`. `page.render()` needs a
`canvasFactory` backed by `@napi-rs/canvas`.

### Generator gotchas (learned the hard way)

- **Footer pagination**: writing text below the bottom margin makes pdfkit
  auto-append a blank page. The generator temporarily sets
  `doc.page.margins.bottom = 0` around footer writes to prevent phantom pages.
- **Text encoding**: pdfkit writes single-byte hex codes (`<4a>` = `J`) with a
  ToUnicode CMap. A homegrown extractor must read 1 byte at a time; use
  `pdfjs-dist` instead of rolling your own.
- Keep the title to one line — it's rendered at 11.5pt; long titles wrap. The
  current title fits; adding words may not.

## Live Opentrons PRs (homepage "Public work at Opentrons")

Data-driven section listing Josh's public pull requests in the Opentrons org.

- **Fetcher** — [scripts/sync-opentrons-prs.mjs](scripts/sync-opentrons-prs.mjs)
  (`pnpm sync:prs`) queries the GitHub search API for
  `type:pr author:y3rsh org:Opentrons`, writes summary stats + the 10 most
  recent PRs to `src/data/opentrons-prs.json`. On API failure it keeps the
  existing JSON so a flaky API never breaks the build.
- **Loader** — [src/lib/opentrons-prs.ts](src/lib/opentrons-prs.ts) reads the
  JSON (typed), mirroring `github-projects.ts`.
- **Render** — the `#opentrons-prs` section in
  [src/pages/index.astro](src/pages/index.astro); styles are the `.pr-*` rules
  in [src/styles/global.css](src/styles/global.css). Nav link is in
  [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro).
- **Daily refresh** — [.github/workflows/sync-opentrons-prs.yml](.github/workflows/sync-opentrons-prs.yml)
  runs `sync:prs` on a cron, commits the JSON if it changed, and pushes to
  `main` (which triggers a Cloudflare rebuild). No secrets needed; the built-in
  `GITHUB_TOKEN` only raises the public rate limit.
- **Private repos are excluded by design.** The GitHub search API returns only
  public repos, so work in Protocol Library and the new Opentrons AI (private)
  never appears here — the section copy says "public" and points to Experience
  for the rest. Keep it that way.

## Build/lint notes

- `.claude/` is excluded from Biome ([biome.json](biome.json) `files.includes`)
  so local tool settings never fail the site build.
- Cross-domain redirects (`y3rsh.com` → `joshmcvey.com`) are NOT supported in
  `public/_redirects` on Cloudflare Pages. Use `pnpm setup:redirects` or the
  dashboard. See [README.md](README.md).

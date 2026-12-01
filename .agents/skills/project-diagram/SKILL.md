---
name: project-diagram
description: Inspect a repository and generate a matching ProjectEntry object for src/data/projects.ts plus a minimalist 420x200 monochrome ebony-slate SVG schematic for src/components/ProjectDiagram.astro.
---

# Project Diagram (`/project-diagram`)

Inspect the repository at `<REPO_URL_OR_LOCAL_PATH>` (README, directory structure, core entrypoints, and key modules) and generate:

1. A matching `ProjectEntry` file at `src/data/projects/<slug>.ts` (auto-discovered by `src/data/projects.ts`).
2. A bespoke, minimalist monochrome SVG architectural schematic (`420x200`) saved at `src/assets/diagrams/<slug>.svg` (auto-loaded by `src/components/ProjectDiagram.astro` via `import.meta.glob`) representing the project's single core mechanism.

## Step 1: Repository Sweep

Extract only verified facts from the codebase and README—do not invent features or benchmarks:
- What concrete problem the project solves
- Its core architectural flow or data structure (e.g. ring buffer, AST diff, edge worker + DB queue, ML sweep curve, CLI funnel, state machine)
- Real stack/languages (`stack: string[]`), `year`, `category` (`'Systems & CLI' | 'Apps' | 'Web' | 'ML & Data'`), `status`, and `repoUrl` / optional `liveUrl`

Note: `ProjectEntry` does **not** have a `diagram` field—`ProjectDiagram.astro` keys directly on `project.slug`. Creating `src/data/projects/<slug>.ts` (with `export default project;`) automatically registers the project in `PROJECTS` and generates `/og/projects/<slug>.png` at build time via `src/pages/og/projects/[slug].png.ts`.

## Step 2: SVG Schematic Specification (Strict)

Generate a clean standalone `.svg` file obeying every constraint below:

- **Canvas:** `viewBox="0 0 420 200"`, `fill="none"`, `xmlns="http://www.w3.org/2000/svg"`, background `<rect width="420" height="200" fill="#18171c" />`.
- **HTML/Astro SVG attributes:** Use standard lowercase kebab-case SVG attributes (`fill-opacity`, `stroke-opacity`, `stroke-dasharray`, `stroke-dashoffset`, `stroke-width`, `font-size`, `font-family`), **not** React camelCase.
- **Safe Padding:** Keep all elements inside `x: 24..396` and `y: 24..176` with generous breathing room.
- **Strict Ebony-Slate Palette (use ONLY these hex values):**
  - `#18171c` — diagram background (`--color-surface-deep`)
  - `#1b1a20` / `#222128` — inner panels or cards (`--color-surface` / `--color-surface-hover`)
  - `#464349` — hairline strokes (`1px`), gridlines, inactive containers (`--color-ebony-line`)
  - `#5a5c6b` — secondary bars, dashed connectors (`stroke-dasharray="3 3"`), subtle annotations (`--color-slate-muted`)
  - `#707587` — active pathways, primary structural borders, highlighted connectors (`--color-slate-accent`)
  - `#8c8b94` — secondary labels and muted metadata (`--color-ink-secondary`)
  - `#d5d6db` — primary focal highlight ONLY (use sparingly on 1–2 key elements/labels, `--color-ink-primary`)
- **Typography inside SVG:**
  - `font-family="JetBrains Mono, monospace"`, lowercase labels, `font-size` between `8` and `10` (up to `16` only for a central numeric readout).
  - Keep text labels short (1–3 words, e.g. `zsh · pty`, `n=20`, `r2 · openxml`) and verify they never clip or overlap box borders.
- **Visual Style:**
  - Pure geometric primitives only (`<rect>`, `<line>`, `<circle>`, `<path>`, `<text>`).
  - Crisp `rx="2"` to `rx="4"` corners, `1px` strokes, zero gradients, zero glow filters, zero drop shadows, zero emojis, and zero generic clip-art icons.
  - Depict ONE clear systems metaphor (left-to-right pipeline, split comparison, histogram/curve, tree/graph, or focused layout frame) that looks authentic to a systems engineer.
- **Accessibility:** Include `role="img"` and a concise `aria-label` describing the schematic.

## Output Format

Return:
1. A 1-sentence explanation of the architectural metaphor chosen.
2. The complete `src/data/projects/<slug>.ts` file (`export default project;`) ready to save.
3. The complete standalone SVG markup ready to save as `src/assets/diagrams/<slug>.svg`.

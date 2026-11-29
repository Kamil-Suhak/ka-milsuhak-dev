---
name: visualize-concept
description: Create a minimalist ebony-slate D2 diagram (d2lang.com) sized for the 65ch essay reading column of the exit code 0.5 blog on ka.milsuhak.dev.
---

# Visualize Concept (`/visualize-concept`)

Create a minimalist D2 diagram (`d2lang.com`) for the **exit code 0.5** blog (`src/content/essays/*.md` on `ka.milsuhak.dev`) visualizing the requested system, flow, state machine, or idea.

## Aesthetic & Layout Constraints (Strict)

- **Column Fit:** The diagram sits inside a `65ch` `.prose-essay` reading column (`src/pages/blog/[slug].astro` + `src/styles/global.css`). Prefer compact `direction: right` (for 3–5 step pipelines) or `direction: down` (for layered stacks/trees), keeping total nodes under ~8 so text stays legible without shrinking.
- **Strict Ebony-Slate Palette (no bright/default D2 colors):**
  - Canvas background: `#18171c` (`--color-surface-deep`)
  - Default node fill: `#1b1a20` (`--color-surface`)
  - Elevated / container fill: `#222128` (`--color-surface-hover`)
  - Default border / hairline: `#464349` (`--color-ebony-line`)
  - Secondary connectors & dashed fallback paths: `#5a5c6b` (`--color-slate-muted`)
  - Active / primary pathway stroke: `#707587` (`--color-slate-accent`)
  - Muted edge labels & subtitles: `#8c8b94` (`--color-ink-secondary`)
  - Primary text & single focal node border: `#d5d6db` (`--color-ink-primary`)
- **Styling Rules:**
  - Define reusable `classes` (e.g. `node`, `focal`, `group`, `muted_edge`, `active_edge`) at the top of the `.d2` file instead of repeating inline styles everywhere.
  - Use `border-radius: 6`, `stroke-width: 1`, `shadow: false`, and `font: mono` (or clean sans) consistently.
  - Highlight at most 1–2 focal nodes with `#d5d6db` or `#707587` borders so the eye has one clear anchor; keep everything else quiet.
  - Keep node and edge labels concise (1–4 words max, lowercase or natural sentence case—no ALL-CAPS shouting, no emojis, no decorative icons).
  - Use `stroke-dash: 4` strictly for asynchronous, fallback, or degraded paths.

## Verification & Output

1. Write the `.d2` source block. If `d2` is installed in the environment (`which d2`), compile it with `d2 --layout=elk --pad=24 <input>.d2 <output>.svg` and fix any syntax or layout issues.
2. When embedding into an essay under `src/content/essays/*.md`, wrap the SVG (or `<img>` pointing to `public/diagrams/<name>.svg`) in a `<figure class="my-8 rounded-lg border border-ebony-line/60 bg-surface-deep overflow-hidden p-4">` with a `<figcaption class="mt-3 text-xs text-ink-secondary">`.
3. Return:
   - The clean `.d2` source (saveable under `src/assets/diagrams/` or `public/diagrams/`).
   - A 1-line `<figcaption>` suggestion that explains the takeaway rather than restating the boxes.

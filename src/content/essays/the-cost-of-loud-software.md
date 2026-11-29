---
title: The Cost of Loud Software
subtitle: When theatrical animations and dense visual spectacle can be generated in one prompt, restraint becomes the rarest signal of care.
date: 2026-10-04
topic: Craft
readMinutes: 5
---

For the past decade, software interfaces tried to prove their sophistication by moving as much as possible. Scroll-hijacked landing pages, floating blurred panels, animated gradients, and endless micro-badges became shorthand for "serious engineering." That era ended the moment spectacle became free.

Today, generating a heavy, hyper-animated web page takes ten seconds and zero editorial judgment. The cost of visual noise dropped to zero, which means the cognitive tax on the reader went up. People arriving at a website or opening a tool no longer want to be entertained by the container; they want the container to get out of the way.

## Ergonomics as a systems property

We talk about latency budgets in backend services, yet routinely ignore perceptual latency in interfaces. A 600ms entrance animation on text I already intend to read is indistinguishable from a slow network connection. Pure white text on pitch-black backgrounds creates halation that fatigues the eye after ten minutes of reading.

- Keep routine state transitions under 200ms and strictly on `opacity` or `transform`.
- Favor low-glare neutral contrasts over pure black and blinding white.
- Remove decorative telemetry, fake status indicators, and redundant wrappers.
- Let empty space do the structural work that borders and cards are usually asked to do.

Quiet software is not raw or unfinished. It takes more discipline to decide what does not belong on screen than to keep adding components until every pixel is occupied. When everything unnecessary is stripped away, typography, spacing, and speed become the entire experience.

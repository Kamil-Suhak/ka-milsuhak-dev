---
title: Build for Yourself
subtitle: "Why N=1 is an unfair advantage in personal software—and where it quietly turns into an over-customized local maximum."
date: 2026-07-30
topic: Craft
readMinutes: 5
---

The most reliable rule for personal projects is simple: **you must be the target audience of whatever you build**.

If a CLI utility, tracker, or game solves a real friction you hit every week, your feedback loop is instant and honest. You feel every sluggish startup, every awkward flag, and every missing shortcut immediately. Designing for an imagined user persona you don't actually inhabit turns every product decision into guesswork.

## Why `N=1` works

Building for yourself eliminates the hardest failure mode in small software: building features that look impressive in a screenshot but feel tedious in daily use.

- **Zero fake requirements:** You never invent abstractions for hypothetical enterprise buyers.
- **High taste bar:** When you are the one staring at the tool at 7 a.m., you strip away anything noisy or slow.
- **Natural overlap:** Most developer and systems problems aren't unique—if something genuinely annoys you enough to write a clean tool for it, other people share that exact itch.

## The local maximum trap

`N=1` stops being an unfair advantage the moment you over-fit to your own muscle memory.

Hardcoded paths, undocumented keybindings that only make sense alongside your personal shell aliases, or implicit assumptions about your own data shape can turn a sharp tool into an over-customized local maximum that nobody else can adopt without reading the source.

```text
solve(my_problem) -> generalize_the_boundary() -> keep_defaults_boring()
```

The balance is straightforward: build strictly for your own use case first, then make the boundary—install, config, and defaults—boring enough that a stranger can run it cold in five minutes.

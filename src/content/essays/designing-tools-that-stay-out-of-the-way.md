---
title: Designing Tools That Stay Out of the Way
subtitle: Notes from building small local-first utilities: predictable contracts, plain text storage, and respecting the user's muscle memory.
date: 2026-06-11
topic: Notes
readMinutes: 4
---

The software tools I trust most share a quiet quality: after a week of using them, I stop noticing the tool itself and think only about the artifact I am shaping. Ripgrep, SQLite, tmux, and plain Markdown files all share this invisibility.

## Three rules I keep returning to

- Start cold in under 100ms. If a utility hesitates before accepting keystrokes, you subconsciously avoid reaching for it.
- Store state in inspectable formats. Plain text, SQLite, or clean JSON means your data outlives the application.
- Keep defaults boring and reversible. Clever magic that guesses wrong 5% of the time breaks trust faster than asking clearly.

Whenever I start building a new personal app—whether a PTY ring buffer or a local-first combat engine—I write down what it should refuse to do before sketching any UI. Most of the polish comes from that refusal list.

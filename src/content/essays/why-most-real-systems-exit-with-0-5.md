---
title: Why Most Real Systems Exit with 0.5
subtitle: POSIX gives us zero for success and non-zero for failure. Real software—and almost everything outside a terminal—lives in the half-state between them.
date: 2026-11-18
topic: Systems
readMinutes: 6
---

Unix teaches a seductive lie early in an engineer's career: a process either exits `0` and succeeded, or exits non-zero and failed. It is a clean contract for shell pipelines, where a binary decision determines whether the next stage should run. Outside toy scripts, almost nothing meaningful resolves that cleanly.

A database replica lags four hundred milliseconds behind primary. A background batch job updates 99.4% of accounts and hits a rate limit on the remaining 0.6%. A team ships a feature on schedule by quietly accruing operational debt that will mature six months later. None of these are catastrophic crashes, and none of them are clean successes. They are **exit code 0.5**.

## Designing for the grey zone

When we model a system strictly as up or down, we blind ourselves to partial degradation. Binary health checks report green right up until cascading retries exhaust a thread pool. Calm systems acknowledge partial state explicitly—returning degraded data with bounded staleness, shedding non-essential load early, and making uncertainty visible without sounding an alarm on every minor blip.

```rust
// Modeling partial outcomes explicitly instead of collapsing them into a boolean.
pub enum Outcome<T> {
    Complete(T),
    Degraded { value: T, stale_ms: u64, reason: &'static str },
    Failed(Error),
}

pub fn should_serve<T>(res: &Outcome<T>, budget_ms: u64) -> bool {
    match res {
        Outcome::Complete(_) => true,
        Outcome::Degraded { stale_ms, .. } => *stale_ms <= budget_ms,
        Outcome::Failed(_) => false,
    }
}
```

> **Observation:** Once you start looking for exit code 0.5, you see it everywhere: transit schedules that run on headway rather than fixed timetables, immune systems that tolerate low-grade noise, and personal habits that survive an imperfect week without resetting to zero.

## Quiet resilience over fragile perfection

The goal of good engineering is rarely to eliminate imperfection—it is to bound the blast radius when reality refuses to return zero. That lens is what this publication is about: paying close attention to feedback loops, margins of safety, and the subtle trade-offs that hold systems together.

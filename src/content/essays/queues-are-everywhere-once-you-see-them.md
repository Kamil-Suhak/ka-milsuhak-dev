---
title: Queues Are Everywhere Once You See Them
subtitle: Little's Law, unbounded buffers, and why adding more work-in-progress slows down servers, teams, and afternoons alike.
date: 2026-08-22
topic: Systems
readMinutes: 7
---

There is a deceptively short equation from queueing theory that explains an uncomfortable fraction of modern frustration: `L = λW`. The average number of items in a system equals the arrival rate multiplied by the average time an item spends waiting and being processed.

In network engineering, we learned the hard way that oversized buffers make latency worse, not better—a phenomenon known as bufferbloat. When packets sit in an unbounded queue waiting for an overloaded link, throughput does not increase; every single packet simply pays a massive waiting tax before it is touched.

## Unbounded queues in everyday life

Most knowledge workers run their days with an infinite intake queue. Tabs stay open as a makeshift buffer. Read-it-later lists swell into the hundreds. Engineering backlogs accept tickets with zero admission control. Because the queue never applies backpressure, arrival rate stays above service rate and waiting time climbs toward infinity.

```text
If queue_depth >= max_wip:
  reject_or_defer(new_item)   # explicit backpressure beats silent latency
Else:
  admit(new_item)             # keep cycle time predictable
```

> **Systems Note:** Healthy systems fail fast at the boundary so the interior stays calm. Saying "not right now" at intake is cheaper than letting ten half-finished threads thrash for three weeks.

The remedy in both distributed systems and personal work is identical: cap concurrency, make queue depth visible, and drop or expire stale items deliberately. Speed comes less from working faster and more from refusing to let work sit idle in a queue.

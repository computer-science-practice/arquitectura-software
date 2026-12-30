---
title: 'Topic 10. Service-based, SOA and space-based'
description: Summary of Software Architecture topic 10 for revision.
sidebar:
  label: '10. Service-based, SOA and space-based'
  order: 10
---

| | Service-based | SOA | Space-based |
|---|---|---|---|
| Pieces | A few large services | Reused services and a bus | Units with code and data in memory |
| Data | One database, by areas | Each program's own | In memory; the database, afterwards |
| Best | Simple, with transactions | Joining old programs | Huge elasticity |
| Worst | The database ties them all | The centre ties everything | Expensive and hard |

**Service-based**: the most cautious first step when leaving a monolith.

**Reusing ties you**: better to repeat something than to tie ten teams.

**The bottleneck moves**: from the website to the services and from there to the database.

**Collision**: two copies change the same thing before hearing. What changes little, copied in each unit; what must add up, in a shared memory.

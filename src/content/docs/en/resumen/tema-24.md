---
title: 'Topic 24. DevOps, continuous integration and delivery'
description: Summary of Software Architecture topic 24 for revision.
sidebar:
  label: '24. DevOps, continuous integration and delivery'
  order: 24
---

**DevOps**: whoever makes it also looks after it. **Small** changes carry less risk.

**Continuous integration**: everyone joins their work at least once a day, and a machine tests it. Short branches; half-done work, off behind a **switch**; a broken branch is fixed first.

**Release pipeline**: the same steps for every change; if one fails, the rest do not run. Fast things first.

- Build **once** and release that same package.
- Configuration stays outside and is given on starting.
- Machines are described in files too.

| | Who releases |
|---|---|
| Continuous delivery | A person presses the button |
| Continuous deployment | Nobody: it goes out by itself if it passes |

**Measures**: lead time, frequency, recovery, change fail rate and rework.

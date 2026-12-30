---
title: 'Topic 26. Releasing without stopping the service and observing what happens'
description: Summary of Software Architecture topic 26 for revision.
sidebar:
  label: '26. Releasing without stopping the service and observing what happens'
  order: 26
---

**Deploying** is getting the code running; **turning it on**, letting it be seen.

| Way | How | In exchange |
|---|---|---|
| In turns | Copy by copy | Simple, but it gradually reaches everyone |
| Blue-green | Whole, beside it, and everyone at once | Twice the machines for a while |
| Canary | First, a few users | You have to measure and compare |

**Two versions always live together**: the database is expanded, used and finally contracted. Going back, fast and rehearsed.

**Metrics** (is it going badly?) → **traces** (where?) → **logs** (why?).

Four signals: how long it takes, how much work, how much fails and how full it is.

**Service level objective** and **error budget**: if it runs out, stop and fix. Wake someone only for what users notice. After a fault, no blame.

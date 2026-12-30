---
title: 'Topic 25. Containers and orchestration'
description: Summary of Software Architecture topic 25 for revision.
sidebar:
  label: '25. Containers and orchestration'
  order: 25
---

**Container**: a running program with everything it needs, isolated. The **image** is the mould, which does not change.

- **Dockerfile**: what hardly ever changes goes first, to reuse the layers.
- Small image, with an ordinary user and a version, never `latest`.
- The container is thrown away: data goes outside.

**Orchestrator** (Kubernetes): you tell it what you want and it corrects the difference, over many machines.

| Question | If the answer is no |
|---|---|
| Are you alive? | It restarts the copy |
| Are you ready? | It stops sending it calls |

It gives each service a fixed name, shares out calls, sets limits and hands over settings and keys.

With one or two programs, it is not needed.

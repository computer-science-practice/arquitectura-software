---
title: 'Topic 7. Monoliths: layered and modular'
description: Summary of Software Architecture topic 7 for revision.
sidebar:
  label: '7. Monoliths: layered and modular'
  order: 7
---

**Style**: a well-known way of organising the whole system. **Monolith**: deployed as a single program. Simple and cheap. What is bad is the **ball of mud**.

| | Layered | Modular |
|---|---|---|
| Division | Technical | By domain |
| A business change | Crosses the layers | Almost always in one module |
| Cost | Very low | Low, if boundaries are watched |
| Releasing and enlarging | All of it | All of it |

**Closed layer**: cannot be skipped. **Open**: can be skipped, with a written reason.

**Pass-through layers**: they do nothing with the request. If it happens almost always, the style does not fit.

**Module**: a public **entrance** and the rest internal. Each one with **its own tables**.

**Protecting them**: language visibility, fitness functions and few calls between them.

**Limit of both**: a single *quantum*. If one part needs something very different, they are not enough.

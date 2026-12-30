---
title: 'Topic 5. Dividing a system into components'
description: Summary of Software Architecture topic 5 for revision.
sidebar:
  label: '5. Dividing a system into components'
  order: 5
---

**Component**: a piece with a clear job and a known entrance. It can be a package, a library or a service.

| Division | Gathers | A business change touches |
|---|---|---|
| Technical | Code of the same kind | Several components |
| By domain | Everything about one part of the business | Almost always one |

**Conway's law**: the system ends up looking like how the organisation communicates.

**Finding them**: by actors and actions, by steps of the work or by events (*event storming*).

**Entity trap**: one "manager" per table. The real work is left without an owner.

**Cycle**: propose → share out stories → look at who does what → look at the characteristics → reorganise, and again.

**Size**: neither one that does everything, nor one that cannot finish anything alone.

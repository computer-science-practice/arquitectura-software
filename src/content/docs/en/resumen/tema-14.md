---
title: 'Topic 14. Dividing by areas of the business'
description: Summary of Software Architecture topic 14 for revision.
sidebar:
  label: '14. Dividing by areas of the business'
  order: 14
---

**Language of the business**: the code uses the office's words.

**Bounded context**: a zone where each word means a single thing. Outside, it may be another. A good candidate for a service.

**Boundary clues**: the same word changes, other people take charge, the rules change or data is only read.

| Area | What is done |
|---|---|
| Core | The best in the house |
| Supporting | Something simple of its own |
| Generic | Buy it |

| To understand each other | When |
|---|---|
| Agreeing the contract | Teams in the same house |
| Conforming | The foreign model is good |
| Translating | The foreign model is a nuisance or changes |
| Sharing a piece | Very close teams, and very little |

**Test**: a normal new feature touches a single context.

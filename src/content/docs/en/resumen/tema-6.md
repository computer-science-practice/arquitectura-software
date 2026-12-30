---
title: 'Topic 6. Deciding, documenting and assessing risks'
description: Summary of Software Architecture topic 6 for revision.
sidebar:
  label: '6. Deciding, documenting and assessing risks'
  order: 6
---

**Deciding badly**: not deciding out of fear, always having the same argument (the why is missing) or deciding in scattered emails.

**Decision record (ADR)**: title, status, context, decision with its why, good **and bad** consequences, and how it is checked. It is not rewritten: it is superseded by another.

**Without asking**: depending on what it costs, how many teams it affects and whether it touches security.

| C4 level | What is shown |
|---|---|
| Context | The system, its users and other systems |
| Containers | What runs separately |
| Components | The pieces of a container |
| Code | The classes |

**Drawings**: title, key, arrows with a verb and a single level.

**Risk** $= \text{impact} · \text{likelihood}$, from 1 to 3 each. 1-2 low, 3-4 medium, 6-9 high.

**As a team**: each one alone → agreement → reduce the highest ones.

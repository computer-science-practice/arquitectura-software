---
title: 'Topic 3. Which characteristics a system needs'
description: Summary of Software Architecture topic 3 for revision.
sidebar:
  label: '3. Which characteristics a system needs'
  order: 3
---

**Architecture characteristic**: it says how, not what; it influences the structure and is important for success. **Explicit** if written down, **implicit** if everyone takes it for granted.

| Running | |
|---|---|
| Performance | answers quickly |
| Scalability | copes with more users |
| Elasticity | copes with sudden rises, and shrinks afterwards |
| Availability | what share of the time it can be used |
| Fault tolerance | carries on even if a part breaks |
| Recoverability | comes back soon after going down |

**For the team**: easy to change, to test and to release (together, agility); simplicity and cost.

**Cross-cutting**: security, privacy, laws, accessibility.

**Translate** what the company says. One sentence can hide several.

**Choose few**, three if possible: each one complicates the design and some get in the way of others.

A rule that always holds, such as not selling a seat twice, is a function: it sets limits on the characteristics.

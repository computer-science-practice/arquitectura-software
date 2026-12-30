---
title: 'Topic 18. Distributed transactions: sagas'
description: Summary of Software Architecture topic 18 for revision.
sidebar:
  label: '18. Distributed transactions: sagas'
  order: 18
---

A change in several services does not fit in a transaction. **Two-phase commit** locks everyone; it is little used.

**Saga**: one transaction in each service. If a step fails, the previous ones are compensated, from last to first.

**Order**: first what fails most and what is easy to undo; then the point of no return; last, what is retried until it works.

| Problem | Solution |
|---|---|
| The director goes off | Stored state, and steps that can be repeated |
| A compensation fails | Retry and alert a person |
| Others see what is half done | Pending state, with an expiry |

**Without a director** if there are few steps; **with a director** if there are more or you need to know how far it has got. If it fits in one service, a transaction is better.

---
title: 'Topic 9. Distributed systems: what gets harder'
description: Summary of Software Architecture topic 9 for revision.
sidebar:
  label: '9. Distributed systems: what gets harder'
  order: 9
---

**Distributed**: parts in different programs, over the **network**. It gives several *quanta*, and has a price from day one.

| Problem | Defence |
|---|---|
| The network **takes time**, and it adds up | Few, complete calls; at the same time if possible |
| **Extra data** is sent | Only what the other uses |
| No answer and **you do not know what happened** | Timeout and repeatable operations, with an operation number |
| Data **does not match** at once | What must always add up, together |
| **Versions** live together | Add fields, without removing all at once |
| **Following** a request is hard | An identifier that goes through everyone |

**Synchronous**: waits. **Asynchronous**: leaves a message and carries on. You wait if the answer is needed to go on.

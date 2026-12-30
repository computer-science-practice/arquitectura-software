---
title: 'Topic 8. Pipeline and microkernel'
description: Summary of Software Architecture topic 8 for revision.
sidebar:
  label: '8. Pipeline and microkernel'
  order: 8
---

**Pipeline**: filters in a row. Each does one thing and passes on the result. One direction only.

| Filter | Does |
|---|---|
| Producer | Starts |
| Transformer | Changes |
| Tester | Lets through or diverts |
| Consumer | Ends |

A filter does not know the others and keeps nothing. It is useful for **fixed steps**; not for conversing with a person.

**Microkernel**: a minimal **core** and **plug-ins** that add what is particular.

- **Contract**: the interface they all follow.
- **Registry**: the list of those there are.
- They do not know each other or touch the core's tables.
- They are installed when building or while running.

It is useful when **one part changes** depending on the customer or country. Changing the contract is very expensive.

Both: cheap, easy to test and not very elastic. They can be **combined** with other styles.

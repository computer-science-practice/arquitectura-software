---
title: 'Topic 20. Queries across services and CQRS'
description: Summary of Software Architecture topic 20 for revision.
sidebar:
  label: '20. Queries across services and CQRS'
  order: 20
---

The data is spread out, and cannot be joined with one query.

| Question | What to use |
|---|---|
| One service has it all | Ask it |
| A few things, by identifier | Join answers |
| Searching, sorting or adding up across several | A read copy |

**Joining answers**: calls at the same time; never one per row; if a part is missing, show the rest.

**Read copy**: filled with events and only read. The data still has a single owner.

**CQRS**: one model for writing, with the rules, and another for reading, with the screens. By degrees.

The copy **lags behind**: you do not decide with it.

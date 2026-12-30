---
title: 'Topic 15. Hexagonal architecture and business logic'
description: Summary of Software Architecture topic 15 for revision.
sidebar:
  label: '15. Hexagonal architecture and business logic'
  order: 15
---

**Hexagonal**: the business in the centre; the outside connects through ports and adapters.

| | Input | Output |
|---|---|---|
| What it is | What the service knows how to do | What the service needs |
| Example | Web, queue | Database, another service |

**Dependencies point inwards.** The centre imports nothing from web or database.

**Few rules**: transaction script. **Many**: model with rules. **Empty model**: only data, with the rules scattered around.

**Entity**: has identity. **Value**: is its content and does not change.

**Aggregate**: a group with a root. A transaction changes just one, and it names the others by their identifier. A **version number** stops two changes at once from overwriting each other.

---
title: 'Topic 12. Microservices'
description: Summary of Software Architecture topic 12 for revision.
sidebar:
  label: '12. Microservices'
  order: 12
---

**Microservice**: one business function, with its data, released without coordinating. The data is **only its own** and it has **one owning team**.

| Divide if… | Join if… |
|---|---|
| they change at different paces | they change in one transaction |
| they are enlarged separately | they call each other non-stop |
| they must not go down together | every change touches both |
| the data needs other protection | |

**Distributed monolith**: many services that cannot be released separately. The worst of both worlds.

**Leaving little by little**: an entrance in front, one function at a time, and deleting the old.

**Not** with a small team, a shapeless business or without automatic releases. If in doubt, large services.

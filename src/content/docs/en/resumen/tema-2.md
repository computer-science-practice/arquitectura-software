---
title: 'Topic 2. Modules, coupling and cohesion'
description: Summary of Software Architecture topic 2 for revision.
sidebar:
  label: '2. Modules, coupling and cohesion'
  order: 2
---

**Module**: related code, with a name and a boundary. A logical division. Without watching, modularity always gets worse.

**Incoming**: how many use it. **Outgoing**: how many it uses.

| Measure | Formula | Reading |
|---|---|---|
| Instability | $I = \frac{\text{outgoing}}{\text{incoming} + \text{outgoing}}$ | 0 stable, 1 unstable |
| Abstractness | $A = \frac{\text{abstract}}{\text{total}}$ | 0 concrete, 1 abstract |
| Distance | $D = \lvert A + I - 1 \rvert$ | close to 0, fine |

Arrows, **towards what is stable**. **Zone of pain**: heavily used and concrete. **Zone of uselessness**: abstract and unused.

**Lack of cohesion**: join the methods that share attributes or call each other. Several loose groups, several classes in one.

**Changing together**, from weak to strong. In the code: name, type, meaning, position, algorithm. When running: order, timing, values, identity.

**Improving**: loosen the tie, keep strong ones inside one module and reduce how many share it.

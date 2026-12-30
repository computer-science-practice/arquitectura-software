---
title: 'Topic 4. Measuring and guarding the characteristics'
description: Summary of Software Architecture topic 4 for revision.
sidebar:
  label: '4. Measuring and guarding the characteristics'
  order: 4
---

**Objective measure**: what is measured, in which situation and how much is acceptable.

95th **percentile**: the value not exceeded 95% of the time. The average hides the bad cases.

**Availability**: time running over total time. 99%, 87,6 h stopped per year; 99,9%, 8,76 h; 99,99%, 52,6 min.

| Pieces | Calculation |
|---|---|
| All are needed | multiply the availabilities |
| One copy is enough | 1 minus the product of how much each one fails |

**Cyclomatic complexity**: 1 plus the decisions. Above 10, take a look.

**Fitness function**: automatic check of a characteristic. When the code changes, from time to time or always.

***Quantum***: the smallest thing released on its own, with everything it needs and without waiting for other parts. Same database or calls that wait: the same quantum.

**One program or several**: if the parts need different characteristics, several quanta. If not, one.

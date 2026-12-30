---
title: 'Topic 22. Testing strategy and unit tests'
description: Summary of Software Architecture topic 22 for revision.
sidebar:
  label: '22. Testing strategy and unit tests'
  order: 22
---

You test **to change without fear**.

| Test | How many | What it starts up |
|---|---|---|
| Unit | Many | A piece of code in memory |
| Integration | Fewer | With a real piece |
| Contract | Fewer | That two services understand each other |
| End to end | Very few | Everything |

**A good test**: arrange, act, assert. Fast, on its own and always with the same result.

**Doubles**: the stub, the fake and the mock. Only for what is outside.

Test **what it does**, not how. Test the **boundaries**.

**Coverage** says what was run, not what was checked; **mutation testing** finds that out.

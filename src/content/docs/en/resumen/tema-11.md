---
title: 'Topic 11. Event-driven architecture'
description: Summary of Software Architecture topic 11 for revision.
sidebar:
  label: '11. Event-driven architecture'
  order: 11
---

**Event**: something that has already happened; it asks for nothing. **Command**: asks somebody specific for something and may go wrong.

The **sender** does not know who is listening. Adding a receiver does not touch it.

| | Without a director | With a director |
|---|---|---|
| How | Each event causes the next | One sends commands and decides |
| For | Reacting freely | Steps with errors and undoing |

| | With data | With an identifier |
|---|---|---|
| Gains | No need to ask | Small and with current data |
| Loses | Larger and ties more | The sender gets the questions |

**It costs**: the route cannot be seen, failures do not announce themselves and copies match in the end.

**It fits** if a fact interests several and nobody waits for the answer.

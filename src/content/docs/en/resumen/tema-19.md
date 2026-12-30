---
title: 'Topic 19. Storing the events'
description: Summary of Software Architecture topic 19 for revision.
sidebar:
  label: '19. Storing the events'
  order: 19
---

**Event sourcing**: each change is noted and the state is worked out. You only add; a mistake is corrected with another event.

**Rebuilding**: applying an aggregate's events in order. When deciding, rules are checked; when applying, they are not.

| Piece | What for |
|---|---|
| Snapshot | Not reading the whole history each time |
| View | Answering a question fast |
| Rebuilding the view | Fixing it or asking new questions |
| Translating on reading | Understanding old events |

**Personal data**: outside the event, where it can be deleted.

**Worth it** with money, complaints and audits. To know who changed what, a **change log** is enough.

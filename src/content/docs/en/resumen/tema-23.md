---
title: 'Topic 23. Integration, contract and end-to-end tests'
description: Summary of Software Architecture topic 23 for revision.
sidebar:
  label: '23. Integration, contract and end-to-end tests'
  order: 23
---

**Integration**: your code with **one** real piece, the same one in the same version, in a container thrown away at the end.

**Contract**: two services understand each other without being joined.

| Half | Who | What it does |
|---|---|---|
| First | The caller | Writes what it uses and tests it with a double |
| Second | The one answering | Sends those requests to its real service |

A version only goes out if it meets the contracts of what is running. The contract says they understand each other, not that they do it right.

**End to end**: few, for the paths that cannot fail. Wait for the signal, not for a time.

Test the **failures** too.

---
title: 'Topic 16. Direct calls: REST, gRPC and what to do when something fails'
description: Summary of Software Architecture topic 16 for revision.
sidebar:
  label: '16. Direct calls: REST, gRPC and what to do when something fails'
  order: 16
---

**REST**: resources with an address (`/trips/312`) and verbs. `GET`, `PUT` and `DELETE` are repeated without fear; `POST` is not.

**Codes**: 2, fine; 4, the request is wrong; 5, the service is failing.

**Contract**: adding does not break; removing, renaming or demanding something new does. If something has to break, two versions at once.

**gRPC**: `.proto` contract and binary; between in-house services.

| Defence | Against |
|---|---|
| Timeout | Waiting endlessly |
| Retrying little, later each time and randomly | Temporary outages |
| Circuit breaker | Insisting with one in trouble |
| Compartments | One exhausting everybody |
| Backup plan | Leaving people without an answer |

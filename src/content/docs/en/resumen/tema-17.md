---
title: 'Topic 17. Messages and queues'
description: Summary of Software Architecture topic 17 for revision.
sidebar:
  label: '17. Messages and queues'
  order: 17
---

**Broker**: receives, keeps and delivers. **Queue**: one message, one receiver. **Topic**: a copy for each subscriber.

**Confirming** on finishing: at least once, and it may repeat. Confirming on receiving: at most once, and it may be lost.

| Problem | Solution |
|---|---|
| It arrives twice | A receiver that recognises repeats |
| It arrives out of order | Same key, same receiver |
| It always fails | A dead letter queue, and someone to look at it |
| It is stored and not published | Outbox |
| More come in than go out | Watch the queue and add copies |

**Queue**: what is confirmed is deleted. **Log**: it stays, and can be read again.

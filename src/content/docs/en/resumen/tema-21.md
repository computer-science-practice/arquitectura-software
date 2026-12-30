---
title: 'Topic 21. The entry gateway and security'
description: Summary of Software Architecture topic 21 for revision.
sidebar:
  label: '21. The entry gateway and security'
  order: 21
---

**API gateway**: the only outside address. It routes, encrypts, checks the session and limits. No business rules, and several copies.

**Backend for frontend**: one for each kind of screen; answers are joined there.

| | Question | Who does it |
|---|---|---|
| Authenticate | Who are you? | The identity service |
| Authorise | May you do this? | Each service, with its data |

**Signed token**: who, permissions and expiry. It can be read, not changed. It lasts a short time and is renewed.

**401**, I do not know who you are. **403**, you may not. **429**, too many requests.

Being inside gives no permission; to each, the minimum; secrets, outside the code.

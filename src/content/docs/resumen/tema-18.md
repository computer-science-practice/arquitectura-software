---
title: 'Tema 18. Transacciones repartidas: sagas'
description: Resumen del tema 18 de Arquitectura de Software para repasar.
sidebar:
  label: '18. Transacciones repartidas: sagas'
  order: 18
---

Un cambio en varios servicios no cabe en una transacción. La **confirmación en dos fases** bloquea a todos; se usa poco.

**Saga**: una transacción en cada servicio. Si un paso falla, se compensan los anteriores, del último al primero.

**Orden**: primero lo que más falla y lo fácil de deshacer; después el paso sin vuelta; al final, lo que se reintenta hasta que sale.

| Problema | Solución |
|---|---|
| El director se apaga | Estado guardado, y pasos que se pueden repetir |
| Falla una compensación | Reintentar y avisar a una persona |
| Los demás ven lo que está a medias | Estado pendiente, con caducidad |

**Sin director** si hay pocos pasos; **con director** si hay más o hay que saber por dónde va. Si cabe en un servicio, mejor una transacción.

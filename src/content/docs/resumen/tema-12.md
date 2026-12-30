---
title: 'Tema 12. Microservicios'
description: Resumen del tema 12 de Arquitectura de Software para repasar.
sidebar:
  label: '12. Microservicios'
  order: 12
---

**Microservicio**: una función del negocio, con sus datos, que se publica sin coordinarse. Los datos son **solo suyos** y tiene **un equipo dueño**.

| Dividir si… | Juntar si… |
|---|---|
| cambian a ritmos distintos | cambian en una transacción |
| se amplían por separado | se llaman sin parar |
| no deben caerse juntos | cada cambio toca los dos |
| los datos piden otra protección | |

**Monolito distribuido**: muchos servicios que no se pueden publicar por separado. Lo peor de los dos mundos.

**Salir poco a poco**: entrada delante, una función cada vez, y borrar lo viejo.

**No** con un equipo pequeño, un negocio sin forma o sin publicación automática. En la duda, servicios grandes.

---
title: 'Tema 9. Sistemas distribuidos: qué se complica'
description: Resumen del tema 9 de Arquitectura de Software para repasar.
sidebar:
  label: '9. Sistemas distribuidos: qué se complica'
  order: 9
---

**Distribuido**: partes en programas distintos, por la **red**. Da varios *quanta*, y tiene un precio desde el primer día.

| Problema | Defensa |
|---|---|
| La red **tarda**, y se suma | Pocas llamadas y completas; a la vez si se puede |
| Se envían **datos de más** | Solo lo que el otro usa |
| No contesta y **no se sabe qué pasó** | Tiempo límite y operaciones repetibles, con número de operación |
| Los datos **no coinciden** al momento | Lo que debe cuadrar siempre, junto |
| Conviven **versiones** | Añadir campos, sin quitar de golpe |
| Cuesta **seguir** una petición | Un identificador que pasa por todos |

**Síncrona**: espera. **Asíncrona**: deja un mensaje y sigue. Se espera si hace falta la respuesta para seguir.

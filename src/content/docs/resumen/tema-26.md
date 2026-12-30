---
title: 'Tema 26. Publicar sin parar el servicio y observar qué pasa'
description: Resumen del tema 26 de Arquitectura de Software para repasar.
sidebar:
  label: '26. Publicar sin parar el servicio y observar qué pasa'
  order: 26
---

**Publicar** es poner el código en marcha; **encender**, que se vea.

| Manera | Cómo | A cambio |
|---|---|---|
| Por turnos | Copia a copia | Sencilla, pero va llegando a todos |
| Azul y verde | Entera al lado, y todos de golpe | El doble de máquinas un rato |
| Canario | Primero, unos pocos usuarios | Hay que medir y comparar |

Siempre **conviven dos versiones**: la base se amplía, se usa y al final se recoge. Volver atrás, rápido y ensayado.

**Métricas** (¿va mal?) → **trazas** (¿dónde?) → **registros** (¿por qué?).

Cuatro señales: cuánto tarda, cuánto trabajo, cuánto falla y cómo de lleno.

**Objetivo de servicio** y **presupuesto de errores**: si se gasta, se para y se arregla. Se despierta a alguien solo por lo que notan los usuarios. Tras un fallo, sin culpables.

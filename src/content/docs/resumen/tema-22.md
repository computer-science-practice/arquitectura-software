---
title: 'Tema 22. Estrategia de pruebas y pruebas unitarias'
description: Resumen del tema 22 de Arquitectura de Software para repasar.
sidebar:
  label: '22. Estrategia de pruebas y pruebas unitarias'
  order: 22
---

Se prueba para **cambiar sin miedo**.

| Prueba | Cuántas | Qué pone en marcha |
|---|---|---|
| Unitaria | Muchas | Un trozo de código en memoria |
| De integración | Menos | Con una pieza de verdad |
| De contrato | Menos | Que dos servicios se entienden |
| De extremo a extremo | Muy pocas | Todo |

**Una buena prueba**: preparar, actuar, comprobar. Rápida, sola y siempre con el mismo resultado.

**Dobles**: el que contesta, el de mentira y el que vigila. Solo para lo de fuera.

Prueba **qué hace**, no cómo. Prueba los **límites**.

La **cobertura** dice qué se ejecutó, no qué se comprobó; las **mutaciones** lo descubren.

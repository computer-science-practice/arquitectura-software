---
title: 'Tema 23. Pruebas de integración, de contrato y de extremo a extremo'
description: Resumen del tema 23 de Arquitectura de Software para repasar.
sidebar:
  label: '23. Pruebas de integración, de contrato y de extremo a extremo'
  order: 23
---

**De integración**: tu código con **una** pieza de verdad, la misma y en la misma versión, en un contenedor que se tira al acabar.

**De contrato**: dos servicios se entienden sin juntarlos.

| Mitad | Quién | Qué hace |
|---|---|---|
| Primera | Quien llama | Escribe lo que usa y lo prueba con un doble |
| Segunda | Quien contesta | Lanza esas peticiones a su servicio de verdad |

Solo sale una versión si cumple los contratos de lo que está en marcha. El contrato dice que se entienden, no que lo hagan bien.

**De extremo a extremo**: pocas, para los caminos que no pueden fallar. Se espera a la señal, no a un tiempo.

Prueba también los **fallos**.

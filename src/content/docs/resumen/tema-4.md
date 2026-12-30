---
title: 'Tema 4. Medir y vigilar las características'
description: Resumen del tema 4 de Arquitectura de Software para repasar.
sidebar:
  label: '4. Medir y vigilar las características'
  order: 4
---

**Medida objetiva**: qué se mide, en qué situación y cuánto es aceptable.

**Percentil** 95: el valor que no se supera el 95 % de las veces. La media esconde los casos malos.

**Disponibilidad**: tiempo en marcha entre tiempo total. 99 %, 87,6 h paradas al año; 99,9 %, 8,76 h; 99,99 %, 52,6 min.

| Piezas | Cuenta |
|---|---|
| Hacen falta todas | se multiplican las disponibilidades |
| Basta una copia | 1 menos el producto de lo que falla cada una |

**Complejidad ciclomática**: 1 más las decisiones. Por encima de 10, mirar.

**Función de aptitud**: comprobación automática de una característica. Al cambiar el código, de vez en cuando o siempre.

***Quantum***: lo más pequeño que se publica por separado, con todo lo que necesita y sin esperar a otras partes. Misma base de datos o llamadas que esperan: el mismo *quantum*.

**Un programa o varios**: si las partes necesitan características distintas, varios *quanta*. Si no, uno.

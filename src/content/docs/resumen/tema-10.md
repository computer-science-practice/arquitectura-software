---
title: 'Tema 10. Basados en servicios, SOA y basada en espacio'
description: Resumen del tema 10 de Arquitectura de Software para repasar.
sidebar:
  label: '10. Basados en servicios, SOA y basada en espacio'
  order: 10
---

| | Basada en servicios | SOA | Basada en espacio |
|---|---|---|---|
| Piezas | Pocos servicios grandes | Servicios que se reutilizan y un bus | Unidades con código y datos en memoria |
| Datos | Una base, por áreas | Los de cada programa | En memoria; la base, después |
| Lo mejor | Sencilla, con transacciones | Unir programas viejos | Elasticidad enorme |
| Lo peor | La base une a todos | El centro lo ata todo | Cara y difícil |

**Basada en servicios**: el primer paso más prudente al salir de un monolito.

**Reutilizar ata**: mejor repetir algo que atar a diez equipos.

**El atasco se mueve**: de la web a los servicios y de ahí a la base de datos.

**Choque**: dos copias cambian lo mismo antes de enterarse. Lo que cambia poco, copiado en cada unidad; lo que tiene que cuadrar, en una memoria común.

---
title: 'Tema 25. Contenedores y orquestación'
description: Resumen del tema 25 de Arquitectura de Software para repasar.
sidebar:
  label: '25. Contenedores y orquestación'
  order: 25
---

**Contenedor**: un programa en marcha con todo lo que necesita, aislado. La **imagen** es el molde, que no cambia.

- **Dockerfile**: primero lo que casi nunca cambia, para aprovechar las capas.
- Imagen pequeña, con usuario normal y con versión, nunca `latest`.
- El contenedor se tira: los datos van fuera.

**Orquestador** (Kubernetes): se le dice lo que se quiere y corrige la diferencia, en muchas máquinas.

| Pregunta | Si la respuesta es no |
|---|---|
| ¿Estás viva? | Reinicia la copia |
| ¿Estás lista? | Deja de mandarle llamadas |

Da un nombre fijo a cada servicio, reparte llamadas, pone límites y entrega ajustes y claves.

Con uno o dos programas, no hace falta.

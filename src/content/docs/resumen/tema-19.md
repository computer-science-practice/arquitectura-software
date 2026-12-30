---
title: 'Tema 19. Guardar los eventos'
description: Resumen del tema 19 de Arquitectura de Software para repasar.
sidebar:
  label: '19. Guardar los eventos'
  order: 19
---

**Guardar los eventos**: se apunta cada cambio y el estado se calcula. Solo se añade; un error se corrige con otro evento.

**Reconstruir**: aplicar en orden los eventos de un agregado. Al decidir se comprueban reglas; al aplicar, no.

| Pieza | Para qué |
|---|---|
| Foto | No leer toda la historia cada vez |
| Vista | Contestar una pregunta deprisa |
| Rehacer la vista | Corregirla o hacer preguntas nuevas |
| Traducir al leer | Entender eventos antiguos |

**Datos personales**: fuera del evento, donde se puedan borrar.

**Compensa** con dinero, reclamaciones y auditorías. Para saber quién cambió qué, basta un **registro de cambios**.

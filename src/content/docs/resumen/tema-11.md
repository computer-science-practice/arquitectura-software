---
title: 'Tema 11. Arquitectura dirigida por eventos'
description: Resumen del tema 11 de Arquitectura de Software para repasar.
sidebar:
  label: '11. Arquitectura dirigida por eventos'
  order: 11
---

**Evento**: algo que ya ha pasado; no pide nada. **Orden**: pide algo a alguien concreto y puede salir mal.

El **emisor** no sabe quién escucha. Añadir un receptor no lo toca.

| | Sin director | Con director |
|---|---|---|
| Cómo | Cada evento provoca el siguiente | Uno manda órdenes y decide |
| Para | Reaccionar por libre | Pasos con errores y vuelta atrás |

| | Con datos | Con identificador |
|---|---|---|
| Gana | No hay que preguntar | Pequeño y con datos de ahora |
| Pierde | Más grande y ata más | El emisor recibe las preguntas |

**Cuesta**: no se ve el recorrido, los fallos no avisan solos y las copias coinciden al final.

**Encaja** si un hecho interesa a varios y nadie espera la respuesta.

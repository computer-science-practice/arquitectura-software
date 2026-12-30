---
title: 'Tema 20. Consultas entre servicios y CQRS'
description: Resumen del tema 20 de Arquitectura de Software para repasar.
sidebar:
  label: '20. Consultas entre servicios y CQRS'
  order: 20
---

Los datos están repartidos, y no se pueden unir con una consulta.

| Pregunta | Qué usar |
|---|---|
| Lo tiene todo un servicio | Preguntarle |
| Pocas cosas, por identificador | Juntar respuestas |
| Buscar, ordenar o sumar entre varios | Una copia para leer |

**Juntar respuestas**: las llamadas, a la vez; nunca una por fila; si falta una parte, se enseña el resto.

**Copia para leer**: se llena con eventos y solo se lee. El dueño del dato sigue siendo uno.

**CQRS**: un modelo para escribir, con las reglas, y otro para leer, con las pantallas. Por grados.

La copia **va por detrás**: no se decide con ella.

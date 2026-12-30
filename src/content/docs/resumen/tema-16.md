---
title: 'Tema 16. Llamadas directas: REST, gRPC y qué hacer si algo falla'
description: Resumen del tema 16 de Arquitectura de Software para repasar.
sidebar:
  label: '16. Llamadas directas: REST, gRPC y qué hacer si algo falla'
  order: 16
---

**REST**: recursos con dirección (`/viajes/312`) y verbos. `GET`, `PUT` y `DELETE` se repiten sin miedo; `POST`, no.

**Códigos**: 2, bien; 4, la petición está mal; 5, falla el servicio.

**Contrato**: añadir no rompe; quitar, renombrar o exigir algo nuevo, sí. Si hay que romper, dos versiones a la vez.

**gRPC**: contrato `.proto` y binario; entre servicios de la casa.

| Defensa | Contra |
|---|---|
| Tiempo límite | Esperar sin fin |
| Reintentar poco, cada vez más tarde y con azar | Cortes pasajeros |
| Cortacircuitos | Insistir con quien está mal |
| Compartimentos | Que uno agote a todos |
| Plan de reserva | Dejar sin respuesta |

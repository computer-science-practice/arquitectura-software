---
title: 'Tema 8. Tuberías y micronúcleo'
description: Resumen del tema 8 de Arquitectura de Software para repasar.
sidebar:
  label: '8. Tuberías y micronúcleo'
  order: 8
---

**Tubería**: filtros en fila. Cada uno hace una cosa y pasa el resultado. Un solo sentido.

| Filtro | Hace |
|---|---|
| Productor | Empieza |
| Transformador | Cambia |
| Comprobador | Deja pasar o desvía |
| Consumidor | Termina |

Un filtro no conoce a los otros ni guarda nada. Sirve para **pasos fijos**; no para conversar con una persona.

**Micronúcleo**: un **núcleo** mínimo y **complementos** que añaden lo particular.

- **Contrato**: la interfaz que cumplen todos.
- **Registro**: la lista de los que hay.
- No se conocen entre ellos ni tocan las tablas del núcleo.
- Se instalan al construir o en marcha.

Sirve cuando **cambia una parte** según el cliente o el país. Cambiar el contrato sale muy caro.

Los dos: baratos, fáciles de probar y poco elásticos. Se pueden **combinar** con otros estilos.

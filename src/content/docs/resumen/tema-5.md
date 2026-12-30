---
title: 'Tema 5. Dividir un sistema en componentes'
description: Resumen del tema 5 de Arquitectura de Software para repasar.
sidebar:
  label: '5. Dividir un sistema en componentes'
  order: 5
---

**Componente**: pieza con una tarea clara y una entrada conocida. Puede ser un paquete, una biblioteca o un servicio.

| División | Reúne | Un cambio del negocio toca |
|---|---|---|
| Técnica | Código del mismo tipo | Varios componentes |
| Por dominio | Todo lo de una parte del negocio | Casi siempre uno |

**Ley de Conway**: el sistema acaba pareciéndose a cómo se comunica la organización.

**Encontrarlos**: por actores y acciones, por pasos del trabajo o por sucesos (*event storming*).

**Trampa de la entidad**: un "gestor" por tabla. El trabajo de verdad queda sin dueño.

**Ciclo**: proponer → repartir historias → mirar quién hace qué → mirar las características → reorganizar, y otra vez.

**Tamaño**: ni que lo haga todo, ni que no pueda terminar nada solo.

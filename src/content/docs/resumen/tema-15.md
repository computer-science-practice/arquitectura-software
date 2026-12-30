---
title: 'Tema 15. Arquitectura hexagonal y lógica de negocio'
description: Resumen del tema 15 de Arquitectura de Software para repasar.
sidebar:
  label: '15. Arquitectura hexagonal y lógica de negocio'
  order: 15
---

**Hexagonal**: el negocio en el centro; lo de fuera se conecta con puertos y adaptadores.

| | Entrada | Salida |
|---|---|---|
| Qué es | Lo que el servicio sabe hacer | Lo que el servicio necesita |
| Ejemplo | Web, cola | Base de datos, otro servicio |

**Las dependencias apuntan hacia dentro.** El centro no importa nada de web ni de base de datos.

**Pocas reglas**: guion de transacción. **Muchas**: modelo con reglas. **Modelo vacío**: solo datos, y las reglas repartidas por ahí.

**Entidad**: tiene identidad. **Valor**: es su contenido y no cambia.

**Agregado**: grupo con una raíz. Una transacción cambia uno solo, y nombra a los demás por su identificador. Un **número de versión** evita que dos cambios a la vez se pisen.

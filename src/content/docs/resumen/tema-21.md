---
title: 'Tema 21. La puerta de entrada y la seguridad'
description: Resumen del tema 21 de Arquitectura de Software para repasar.
sidebar:
  label: '21. La puerta de entrada y la seguridad'
  order: 21
---

**Puerta de entrada**: la única dirección de fuera. Encamina, cifra, comprueba la sesión y limita. Sin reglas del negocio, y con varias copias.

**Puerta por cliente**: cada tipo de pantalla, la suya; ahí se juntan respuestas.

| | Pregunta | Quién lo hace |
|---|---|---|
| Autenticar | ¿Quién eres? | El servicio de identidad |
| Autorizar | ¿Puedes hacer esto? | Cada servicio, con sus datos |

**Token firmado**: quién, permisos y caducidad. Se puede leer, no cambiar. Dura poco y se renueva.

**401**, no sé quién eres. **403**, no puedes. **429**, demasiadas peticiones.

Estar dentro no da permiso; a cada uno, el mínimo; los secretos, fuera del código.

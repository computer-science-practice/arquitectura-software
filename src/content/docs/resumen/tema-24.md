---
title: 'Tema 24. DevOps, integración y entrega continuas'
description: Resumen del tema 24 de Arquitectura de Software para repasar.
sidebar:
  label: '24. DevOps, integración y entrega continuas'
  order: 24
---

**DevOps**: quien lo hace también lo cuida. Los cambios **pequeños** tienen menos riesgo.

**Integración continua**: todos juntan su trabajo al menos una vez al día, y una máquina lo prueba. Ramas cortas; lo que está a medias, apagado con un **interruptor**; la rama rota se arregla primero.

**Línea de publicación**: los mismos pasos para todo cambio; si uno falla, los demás no se ejecutan. Lo rápido, primero.

- Se construye **una vez** y se publica ese mismo paquete.
- La configuración va fuera y se da al arrancar.
- Las máquinas también se describen en archivos.

| | Quién publica |
|---|---|
| Entrega continua | Una persona pulsa el botón |
| Despliegue continuo | Nadie: sale solo si pasa |

**Medidas**: tiempo de entrega, frecuencia, recuperación, cambios que fallan y trabajo repetido.

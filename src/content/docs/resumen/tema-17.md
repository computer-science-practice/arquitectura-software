---
title: 'Tema 17. Mensajes y colas'
description: Resumen del tema 17 de Arquitectura de Software para repasar.
sidebar:
  label: '17. Mensajes y colas'
  order: 17
---

**Intermediario**: recibe, guarda y entrega. **Cola**: un mensaje, un receptor. **Tema**: una copia para cada apuntado.

**Confirmar** al terminar: al menos una vez, y puede repetirse. Confirmar al recibir: como mucho una, y puede perderse.

| Problema | Solución |
|---|---|
| Llega dos veces | Receptor que reconoce repetidos |
| Llega desordenado | Misma clave, mismo receptor |
| Falla siempre | Cola de apartados, y alguien que la mire |
| Se guarda y no se publica | Bandeja de salida |
| Entran más de los que salen | Vigilar la cola y añadir copias |

**Cola**: lo confirmado se borra. **Registro**: se queda, y se puede volver a leer.

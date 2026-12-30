---
title: 'Tema 3. Qué características necesita un sistema'
description: Resumen del tema 3 de Arquitectura de Software para repasar.
sidebar:
  label: '3. Qué características necesita un sistema'
  order: 3
---

**Característica de arquitectura**: dice cómo lo hace, no qué hace; influye en la estructura y es importante para el éxito. **Explícita** si está escrita, **implícita** si todos la dan por hecha.

| En marcha | |
|---|---|
| Rendimiento | responde rápido |
| Escalabilidad | aguanta más usuarios |
| Elasticidad | aguanta subidas bruscas, y encoge después |
| Disponibilidad | qué parte del tiempo se puede usar |
| Tolerancia a fallos | sigue aunque se rompa una parte |
| Recuperación | vuelve pronto después de caerse |

**Para el equipo**: fácil de cambiar, de probar y de publicar (juntas, agilidad); sencillez y coste.

**Transversales**: seguridad, privacidad, leyes, accesibilidad.

**Traducir** lo que dice la empresa. Una frase puede esconder varias.

**Elegir pocas**, tres si se puede: cada una complica el diseño y unas estorban a otras.

Una regla que se cumple siempre, como no vender dos veces un asiento, es una función: pone límites a las características.

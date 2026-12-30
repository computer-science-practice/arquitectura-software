---
title: 'Tema 2. Módulos, acoplamiento y cohesión'
description: Resumen del tema 2 de Arquitectura de Software para repasar.
sidebar:
  label: '2. Módulos, acoplamiento y cohesión'
  order: 2
---

**Módulo**: código relacionado, con nombre y límite. División lógica. Sin vigilancia, la modularidad siempre empeora.

**Entrantes**: cuántos lo usan. **Salientes**: a cuántos usa.

| Medida | Fórmula | Lectura |
|---|---|---|
| Inestabilidad | $I = \frac{\text{salientes}}{\text{entrantes} + \text{salientes}}$ | 0 estable, 1 inestable |
| Abstracción | $A = \frac{\text{abstractos}}{\text{total}}$ | 0 concreto, 1 abstracto |
| Distancia | $D = \lvert A + I - 1 \rvert$ | cerca de 0, bien |

Las flechas, **hacia lo estable**. **Zona de dolor**: muy usado y concreto. **Zona de inutilidad**: abstracto y sin usar.

**Falta de cohesión**: une los métodos que comparten atributos o se llaman. Varios grupos sueltos, varias clases en una.

**Cambiar juntos**, de débil a fuerte. En el código: nombre, tipo, significado, posición, algoritmo. Al ejecutar: orden, momento, valores, identidad.

**Mejorar**: aflojar el lazo, acercar los fuertes dentro de un módulo y reducir cuántos lo comparten.

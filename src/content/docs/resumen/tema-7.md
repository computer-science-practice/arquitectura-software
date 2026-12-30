---
title: 'Tema 7. Monolitos: en capas y modular'
description: Resumen del tema 7 de Arquitectura de Software para repasar.
sidebar:
  label: '7. Monolitos: en capas y modular'
  order: 7
---

**Estilo**: forma conocida de organizar todo el sistema. **Monolito**: se despliega como un solo programa. Sencillo y barato. Lo malo es la **bola de barro**.

| | En capas | Modular |
|---|---|---|
| División | Técnica | Por dominio |
| Un cambio del negocio | Cruza las capas | Casi siempre en un módulo |
| Coste | Muy bajo | Bajo, vigilando los límites |
| Publicar y ampliar | Todo entero | Todo entero |

**Capa cerrada**: no se salta. **Abierta**: se puede saltar, con un motivo escrito.

**Capas de paso**: no hacen nada con la petición. Si pasa casi siempre, el estilo no encaja.

**Módulo**: una **entrada** pública y lo demás interno. Cada uno, con **sus tablas**.

**Protegerlos**: visibilidad del lenguaje, funciones de aptitud y pocas llamadas entre ellos.

**Límite de los dos**: un solo *quantum*. Si una parte necesita algo muy distinto, no bastan.

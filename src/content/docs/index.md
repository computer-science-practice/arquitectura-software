---
title: Arquitectura de Software
description: Material de refuerzo para aprender arquitectura de software (características, estilos, microservicios, pruebas y publicación), para el Grado en Ingeniería Informática.
tableOfContents: false
---

¿Un solo programa o veinte servicios pequeños? ¿Se llaman entre ellos o se dejan mensajes? ¿Qué pasa si uno se cae a mitad de una compra?
Esta asignatura trata de las **decisiones grandes** de un sistema: las que cuesta cambiar después. No hay recetas que valgan para todo. Casi
siempre se gana algo a cambio de perder otra cosa, y lo importante es saber qué.

El hilo es **Vencejo, una empresa inventada de autobuses** que vende billetes entre ciudades. Empieza con un programa sencillo y, según
crece, se encuentra con los problemas que resuelve cada tema: los picos de Navidad, dos personas que quieren el mismo asiento o publicar una versión nueva en plena operación salida.

Se da por sabido programar en Java y los patrones de diseño más comunes, y vienen bien las redes. Si te falta soltura, repásalos en
[Diseño de Software](https://computer-science-practice.github.io/diseno-software/) y
[Redes de Computadores](https://computer-science-practice.github.io/redes-computadores/).

Según la universidad, esta materia tiene otros nombres, como "Arquitecturas de Software" o "Ingeniería del Software de Componentes y Sistemas
Distribuidos". El contenido también puede variar: compáralo con la guía docente de tu asignatura.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con diagramas y casos.
- **Conceptos**: una ficha por idea, estilo o patrón. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: 60 por tema, de nivel fácil, medio y difícil, con corrección al momento, y unos cuantos más para justificar una
  decisión por escrito. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Proyectos](proyectos/)**: tres programas en Java, con Spring Boot y Docker, que forman un pequeño sistema de microservicios.
- **[Recursos](recursos/)**: libros abiertos, vídeos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.

Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Pensar la arquitectura

1. [Qué es la arquitectura y qué decide un arquitecto](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Módulos, acoplamiento y cohesión](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Qué características necesita un sistema](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Medir y vigilar las características](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Dividir un sistema en componentes](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)
6. [Decidir, documentar y valorar riesgos](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)

### Estilos

7. [Monolitos: en capas y modular](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Tuberías y micronúcleo](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Sistemas distribuidos: qué se complica](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)
10. [Basados en servicios, SOA y basada en espacio](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Arquitectura dirigida por eventos](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [Microservicios](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [Elegir un estilo](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)

### Diseñar microservicios

14. [Dividir por áreas del negocio](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Arquitectura hexagonal y lógica de negocio](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Llamadas directas: REST, gRPC y qué hacer si algo falla](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)
17. [Mensajes y colas](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [Transacciones repartidas: sagas](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)
19. [Guardar los eventos](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)
20. [Consultas entre servicios y CQRS](temario/tema-20/) · [resumen](resumen/tema-20/) · [ejercicios](ejercicios/tema-20/) · [examen](ejercicios/tema-20/examen/)
21. [La puerta de entrada y la seguridad](temario/tema-21/) · [resumen](resumen/tema-21/) · [ejercicios](ejercicios/tema-21/) · [examen](ejercicios/tema-21/examen/)

### Probar

22. [Estrategia de pruebas y pruebas unitarias](temario/tema-22/) · [resumen](resumen/tema-22/) · [ejercicios](ejercicios/tema-22/) · [examen](ejercicios/tema-22/examen/)
23. [Pruebas de integración, de contrato y de extremo a extremo](temario/tema-23/) · [resumen](resumen/tema-23/) · [ejercicios](ejercicios/tema-23/) · [examen](ejercicios/tema-23/examen/)

### Llevarlo a producción

24. [DevOps, integración y entrega continuas](temario/tema-24/) · [resumen](resumen/tema-24/) · [ejercicios](ejercicios/tema-24/) · [examen](ejercicios/tema-24/examen/)
25. [Contenedores y orquestación](temario/tema-25/) · [resumen](resumen/tema-25/) · [ejercicios](ejercicios/tema-25/) · [examen](ejercicios/tema-25/examen/)
26. [Publicar sin parar el servicio y observar qué pasa](temario/tema-26/) · [resumen](resumen/tema-26/) · [ejercicios](ejercicios/tema-26/) · [examen](ejercicios/tema-26/examen/)


---
title: Software Architecture
description: Study material for learning software architecture (characteristics, styles, microservices, testing and release), for Computer Science degree students.
tableOfContents: false
---

A single program or twenty small services? Do they call each other or leave messages? What happens if one goes down in the middle of a purchase?
This subject is about the **big decisions** in a system: the ones that are expensive to change later. No recipe works for everything. You almost
always gain something in exchange for losing something else, and what matters is knowing what.

The common thread is **Vencejo, an invented coach company** that sells tickets between cities. It starts with a simple program and, as it
grows, it runs into the problems each topic solves: the Christmas peaks, two people who want the same seat or releasing a new version in the middle of the holiday rush.

You are expected to know how to program in Java and the most common design patterns, and networks come in handy. If you are not comfortable
with them, review them in
[Software Design](https://computer-science-practice.github.io/diseno-software/en/) and
[Computer Networks](https://computer-science-practice.github.io/redes-computadores/en/).

Depending on the university, this subject has other names, such as "Arquitecturas de Software" or "Ingeniería del Software de Componentes y
Sistemas Distribuidos" in Spanish. The content may also vary: compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with diagrams and cases.
- **Concepts**: one card per idea, style or pattern. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: 60 per topic, easy, intermediate and hard, checked instantly, plus a few more to justify a decision in
  writing. Each topic also has an exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Projects](proyectos/)**: three Java programs, with Spring Boot and Docker, that make up a small microservice system.
- **[Resources](recursos/)**: open books, videos and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.

Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### Thinking about architecture

1. [What architecture is and what an architect decides](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [Modules, coupling and cohesion](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)
3. [Which characteristics a system needs](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Measuring and guarding the characteristics](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [Dividing a system into components](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)
6. [Deciding, documenting and assessing risks](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)

### Styles

7. [Monoliths: layered and modular](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [Pipeline and microkernel](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Distributed systems: what gets harder](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)
10. [Service-based, SOA and space-based](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Event-driven architecture](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [Microservices](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)
13. [Choosing a style](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)

### Designing microservices

14. [Dividing by areas of the business](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Hexagonal architecture and business logic](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Direct calls: REST, gRPC and what to do when something fails](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)
17. [Messages and queues](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)
18. [Distributed transactions: sagas](temario/tema-18/) · [summary](resumen/tema-18/) · [exercises](ejercicios/tema-18/) · [exam](ejercicios/tema-18/examen/)
19. [Storing the events](temario/tema-19/) · [summary](resumen/tema-19/) · [exercises](ejercicios/tema-19/) · [exam](ejercicios/tema-19/examen/)
20. [Queries across services and CQRS](temario/tema-20/) · [summary](resumen/tema-20/) · [exercises](ejercicios/tema-20/) · [exam](ejercicios/tema-20/examen/)
21. [The entry gateway and security](temario/tema-21/) · [summary](resumen/tema-21/) · [exercises](ejercicios/tema-21/) · [exam](ejercicios/tema-21/examen/)

### Testing

22. [Testing strategy and unit tests](temario/tema-22/) · [summary](resumen/tema-22/) · [exercises](ejercicios/tema-22/) · [exam](ejercicios/tema-22/examen/)
23. [Integration, contract and end-to-end tests](temario/tema-23/) · [summary](resumen/tema-23/) · [exercises](ejercicios/tema-23/) · [exam](ejercicios/tema-23/examen/)

### Taking it to production

24. [DevOps, continuous integration and delivery](temario/tema-24/) · [summary](resumen/tema-24/) · [exercises](ejercicios/tema-24/) · [exam](ejercicios/tema-24/examen/)
25. [Containers and orchestration](temario/tema-25/) · [summary](resumen/tema-25/) · [exercises](ejercicios/tema-25/) · [exam](ejercicios/tema-25/examen/)
26. [Releasing without stopping the service and observing what happens](temario/tema-26/) · [summary](resumen/tema-26/) · [exercises](ejercicios/tema-26/) · [exam](ejercicios/tema-26/examen/)


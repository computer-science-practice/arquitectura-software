# Software Architecture

The Software Architecture course of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It teaches how to decide the way a whole system is divided:
characteristics, styles, microservices, testing and taking it to production, with figures and Java
code. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/arquitectura-software/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with maps of the system, sequence diagrams and Java code. |
| Concepts | One card per style, pattern or idea. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 60 per topic, at three levels, with hints and instant marking, some to justify a decision in writing, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Projects | Three linked projects in Java, with Spring Boot and Docker, with tests and a solution. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-six topics in five blocks:

**Thinking about architecture**

1. [What architecture is and what an architect decides](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-1/)
2. [Modules, coupling and cohesion](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-2/)
3. [Which characteristics a system needs](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-3/)
4. [Measuring and guarding the characteristics](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-4/)
5. [Dividing a system into components](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-5/)
6. [Deciding, documenting and assessing risks](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-6/)

**Styles**

7. [Monoliths: layered and modular](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-7/)
8. [Pipeline and microkernel](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-8/)
9. [Distributed systems: what gets harder](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-9/)
10. [Service-based, SOA and space-based](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-10/)
11. [Event-driven architecture](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-11/)
12. [Microservices](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-12/)
13. [Choosing a style](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-13/)

**Designing microservices**

14. [Dividing by areas of the business](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-14/)
15. [Hexagonal architecture and business logic](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-15/)
16. [Direct calls: REST, gRPC and what to do when something fails](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-16/)
17. [Messages and queues](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-17/)
18. [Distributed transactions: sagas](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-18/)
19. [Storing the events](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-19/)
20. [Queries across services and CQRS](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-20/)
21. [The entry gateway and security](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-21/)

**Testing**

22. [Testing strategy and unit tests](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-22/)
23. [Integration, contract and end-to-end tests](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-23/)

**Taking it to production**

24. [DevOps, continuous integration and delivery](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-24/)
25. [Containers and orchestration](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-25/)
26. [Releasing without stopping the service and observing what happens](https://computer-science-practice.github.io/arquitectura-software/en/temario/tema-26/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
public/proyectos/        ← the project ZIPs (en/ for the English ones)
astro.config.mjs         ← course configuration
```

The figures are drawn at build time, from the text in the exercises and in the files under
`src/content/`. The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).

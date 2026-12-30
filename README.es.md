# Arquitectura de Software

Asignatura de Arquitectura de Software de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Enseña a decidir cómo se reparte un sistema
entero: características, estilos, microservicios, pruebas y puesta en producción, con figuras y
código en Java. El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/arquitectura-software/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con mapas del sistema, diagramas de secuencia y código en Java. |
| Conceptos | Una ficha por estilo, patrón o idea. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 60 por tema, de tres niveles, con pistas y corrección al momento, algunos para justificar una decisión por escrito, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Proyectos | Tres proyectos encadenados en Java, con Spring Boot y Docker, con pruebas y una solución. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintiséis temas en cinco bloques:

**Pensar la arquitectura**

1. [Qué es la arquitectura y qué decide un arquitecto](https://computer-science-practice.github.io/arquitectura-software/temario/tema-1/)
2. [Módulos, acoplamiento y cohesión](https://computer-science-practice.github.io/arquitectura-software/temario/tema-2/)
3. [Qué características necesita un sistema](https://computer-science-practice.github.io/arquitectura-software/temario/tema-3/)
4. [Medir y vigilar las características](https://computer-science-practice.github.io/arquitectura-software/temario/tema-4/)
5. [Dividir un sistema en componentes](https://computer-science-practice.github.io/arquitectura-software/temario/tema-5/)
6. [Decidir, documentar y valorar riesgos](https://computer-science-practice.github.io/arquitectura-software/temario/tema-6/)

**Estilos**

7. [Monolitos: en capas y modular](https://computer-science-practice.github.io/arquitectura-software/temario/tema-7/)
8. [Tuberías y micronúcleo](https://computer-science-practice.github.io/arquitectura-software/temario/tema-8/)
9. [Sistemas distribuidos: qué se complica](https://computer-science-practice.github.io/arquitectura-software/temario/tema-9/)
10. [Basados en servicios, SOA y basada en espacio](https://computer-science-practice.github.io/arquitectura-software/temario/tema-10/)
11. [Arquitectura dirigida por eventos](https://computer-science-practice.github.io/arquitectura-software/temario/tema-11/)
12. [Microservicios](https://computer-science-practice.github.io/arquitectura-software/temario/tema-12/)
13. [Elegir un estilo](https://computer-science-practice.github.io/arquitectura-software/temario/tema-13/)

**Diseñar microservicios**

14. [Dividir por áreas del negocio](https://computer-science-practice.github.io/arquitectura-software/temario/tema-14/)
15. [Arquitectura hexagonal y lógica de negocio](https://computer-science-practice.github.io/arquitectura-software/temario/tema-15/)
16. [Llamadas directas: REST, gRPC y qué hacer si algo falla](https://computer-science-practice.github.io/arquitectura-software/temario/tema-16/)
17. [Mensajes y colas](https://computer-science-practice.github.io/arquitectura-software/temario/tema-17/)
18. [Transacciones repartidas: sagas](https://computer-science-practice.github.io/arquitectura-software/temario/tema-18/)
19. [Guardar los eventos](https://computer-science-practice.github.io/arquitectura-software/temario/tema-19/)
20. [Consultas entre servicios y CQRS](https://computer-science-practice.github.io/arquitectura-software/temario/tema-20/)
21. [La puerta de entrada y la seguridad](https://computer-science-practice.github.io/arquitectura-software/temario/tema-21/)

**Probar**

22. [Estrategia de pruebas y pruebas unitarias](https://computer-science-practice.github.io/arquitectura-software/temario/tema-22/)
23. [Pruebas de integración, de contrato y de extremo a extremo](https://computer-science-practice.github.io/arquitectura-software/temario/tema-23/)

**Llevarlo a producción**

24. [DevOps, integración y entrega continuas](https://computer-science-practice.github.io/arquitectura-software/temario/tema-24/)
25. [Contenedores y orquestación](https://computer-science-practice.github.io/arquitectura-software/temario/tema-25/)
26. [Publicar sin parar el servicio y observar qué pasa](https://computer-science-practice.github.io/arquitectura-software/temario/tema-26/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
public/proyectos/        ← los ZIP de los proyectos (en/ para los de inglés)
astro.config.mjs         ← configuración de la asignatura
```

Las figuras se dibujan al compilar, a partir del texto que llevan los ejercicios y los archivos de
`src/content/`. La configuración común, el encabezado, el pie y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).

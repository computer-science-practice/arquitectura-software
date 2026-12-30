// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'arquitectura-software',
	parts: [
		{ label: { es: 'Pensar la arquitectura', en: 'Thinking about architecture' }, topics: [1, 2, 3, 4, 5, 6] },
		{ label: { es: 'Estilos', en: 'Styles' }, topics: [7, 8, 9, 10, 11, 12, 13] },
		{ label: { es: 'Diseñar microservicios', en: 'Designing microservices' }, topics: [14, 15, 16, 17, 18, 19, 20, 21] },
		{ label: { es: 'Probar', en: 'Testing' }, topics: [22, 23] },
		{ label: { es: 'Llevarlo a producción', en: 'Taking it to production' }, topics: [24, 25, 26] },
	],
	architecture: true,
	name: { es: 'Arquitectura de Software', en: 'Software Architecture' },
	starlight: {
		customCss: [
			'./src/styles/arquitectura-software.css',
		],
	},
	description: {
		es: 'Las decisiones grandes de un sistema: qué características necesita, qué estilo le conviene, cómo se reparte en microservicios, cómo se prueba y cómo se publica sin pararlo, con casos, diagramas y ejercicios que se corrigen al momento.',
		en: 'The big decisions in a system: which characteristics it needs, which style suits it, how to divide it into microservices, how to test it and how to release it without stopping it, with cases, diagrams and exercises that are checked instantly.',
	},
});

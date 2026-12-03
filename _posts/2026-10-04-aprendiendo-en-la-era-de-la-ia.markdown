---
layout: post
title: Aprendiendo en la era de la IA
date: 2026-10-04 10:00:00 +0300
description: 'La forma de aprender ha cambiado por la aparición de la IA, esto ya lo habíamos vivido y la respuesta siempre ha estado ahí.'
img: aprendiendo-en-la-era-de-la-ia.webp
img-cover: aprendiendo-en-la-era-de-la-ia-cover.webp
tags: [ Developer ]
category: desarrollo-de-software
ref: learning-in-the-age-of-ai
---

Cuando empezaba durante la universidad a aprender algorítmica y programación los problemas que enfrentábamos eran en parte obra de los profesores que impartían las asignaturas, sus planteamientos muy creativos hacían que no fuesen por ejemplo: implementa un camino hamiltoniano o un “quick sort”.

Estaban pensados para tener que usar lo aprendido y la imaginación, era un trabajo muy creativo y retador. Os pongo un ejemplo de un taller que hice en su momento:

Alguien en su trabajo de doctorado, había diseñado un programa en C++ que permitía controlar un robot dentro de una habitación de NxM en donde podría haber cubos de colores desperdigados. El robot tenía una serie de instrucciones:

- avanzar
- rotar a la derecha e izquierda
- recoger y soltar cubo

y podrías preguntarle sobre el entorno:

- Hay pared enfrente
- Hay cubo
- Si tenía un cubo, el color del cubo

El tablero sería algo así:

<div class="center-text">
    <img height="400px" alt="Tablero inicial" src="{{site.baseurl}}/assets/images/blog/aprendiendo-en-la-era-de-la-ia-2.webp" />
</div>

Durante las clases te explicaban algoritmos sencillos para que te familiarizaras con el programa y al final del curso planteaban un escenario a resolver, voy a intentar plantear el que me tocó a mí.

Se tiene una habitación de NxM en donde hay X cantidad de cubos de diferentes colores, en ese mundo hay una sola habitación con una entrada del tamaño de un cuadro y está pegada a una de las paredes del mundo. En el mundo hay un robot que inicia en cualquier posición.

El robot tiene que ordenar los cubos en la pared contraria a donde está la habitación en forma de histograma ascendente y terminar dentro de la habitación.

La solución sería algo así.

<div class="center-text">
    <img height="400px" alt="Tablero inicial" src="{{site.baseurl}}/assets/images/blog/aprendiendo-en-la-era-de-la-ia-3.webp" />
</div>

Tomando en cuenta que no se sabe:

- El tamaño del tablero.
- La cantidad de cubos y sus colores.
- La ubicación de la habitación y su tamaño.
- La posición inicial del robot.

Aunque el problema parece sencillo (y lo es), estoy seguro de que muchos que se dedican al desarrollo de software actualmente no serían capaces de resolverlo sin ayuda de la IA.

Esta forma de aprender es el pilar de las ingenierías, te dan las bases teóricas, te dan ejemplos aplicados y luego te plantean un problema donde tienes que aplicar todo lo aprendido. Incluso hay bases que necesitas para otras asignaturas, de ahí los prerrequisitos en las mallas curriculares, no puedes ver “Interconectividad” (redes) sin haber visto antes “Sistemas Operativos” que a su vez necesita “Arquitectura del Ordenador”.

Muchos dicen que la universidad imparte contenidos antiguos y desfasados, cosa que puede ser cierta (aunque discutible), pero es que el centro de la universidad, y menos aún de las ingenierías, no es el contenido que presenta, es la forma de pensar, racionalizar y solucionar lo que te enseñan.

Si revisáis a los grandes innovadores de internet, no todos, pero un porcentaje alto de ellos, empezaron la universidad y la abandonaron porque descubrieron cómo solucionar un problema que requería el 100% de su tiempo. Son personas que naturalmente tenían aquello que les podría aportar la universidad de forma natural. El otro 99% tenemos que pasar por ese camino.

Ahora tenemos el problema que ha nacido gracias a la IA, el proceso que describí antes, no se está dando a ningún nivel. La IA es un sistema probabilístico no determinista, lo que significa que para una misma pregunta o prompt, la respuesta no será igual (parecida quizás) y se enfocará en la solución, no hay proceso de aprendizaje.

Quienes tuvimos la fortuna de enfrentar errores, problemas y desarrollos pre-IA, sabemos que la forma para ser mejor profesional es pelearte leyendo documentación, entendiendo cómo funcionaba el sistema por debajo, haciendo “prueba y error” hasta que al final se tenía la solución funcionando. Ahí hay un proceso de aprendizaje.

La pregunta entonces sería: ¿Cómo se puede aprender usando la IA? revisemos el proceso de resolución de un requisito:

- Preparación del Contexto para la IA.
- Diseño Tecnológico Asistido y Arquitectura.
- Generación del Código Base.
- Generación de Pruebas Unitarias (*TDD / Unit Testing*).
- Revisión, Refactorización y Calidad.

(Fuente: *AI-Assisted Software Engineering* o *SDLC asistido por IA*)

El proceso descrito no difiere en nada del enfoque tradicional sin IA, pero introduce un punto opcional y que el enfoque moderno del uso de la IA lo hace necesario, hablo del: “Human-in-the-Loop”.

Incluir al humano dentro de todos los pasos aun cuando la IA pueda resolverlo todo, es el primer requisito para que el desarrollador (senior o junior) tenga la posibilidad de adquirir conocimiento, pero su presencia por sí misma no garantiza nada, es igual o más importante que este actor sea siempre crítico y activo frente a las soluciones propuestas por la IA, es durante esta interacción donde puede haber un proceso de aprendizaje.

Concluyendo, el primer responsable de su aprendizaje es el mismo desarrollador sin importar su experticia, la habilidad innata del pensamiento crítico que deberían tener todos los ingenieros es la herramienta principal a usar en cualquier entorno de cambio tecnológico (ya se vio durante la era de la digitalización) y si bien la IA ha vuelto a cambiarlo todo, esto no es excusa para ser mediocre.
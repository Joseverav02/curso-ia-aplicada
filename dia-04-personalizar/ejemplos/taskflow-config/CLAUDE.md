# TaskFlow

Gestor de tareas web en HTML, CSS y JavaScript, sin dependencias ni servidor.

## Comandos
- Tests: `npm test` (node --test). Ejecútalos SIEMPRE antes de dar una tarea por terminada.
- Abrir la app: `start index.html` (recargar con F5 tras cada cambio).

## Estructura
- `tasks.js`: lógica pura, sin acceso al DOM. Toda la lógica nueva va aquí y con tests.
- `app.js`: interfaz. Solo pinta la lista y escucha eventos; llama a funciones de `tasks.js`.
- `tests/tasks.test.js`: tests de `tasks.js`.
- Los requisitos funcionales están en `README.md`: respétalos.

## Normas
- Sin dependencias externas ni herramientas de compilación.
- Textos de la interfaz, comentarios y mensajes de commit en español.
- Nunca uses `innerHTML` con texto que escribe el usuario (riesgo de XSS): usa `textContent`.
- No modifiques los tests existentes sin preguntarme antes.
- Cambios mínimos: no reformatees ni reorganices código que no tenga que ver con la tarea.

## Cómo comunicarte conmigo
- No soy programador: al terminar, explica cada cambio en 1–2 frases no técnicas.
- Si algo del pedido es ambiguo, pregúntame antes de implementar.

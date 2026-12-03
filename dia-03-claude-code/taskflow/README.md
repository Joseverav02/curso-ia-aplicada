# TaskFlow

Gestor de tareas sencillo hecho con HTML, CSS y JavaScript, sin dependencias.

## Cómo usarlo

- **Abrir la app:** haz doble clic en `index.html` (se abre en el navegador). Las tareas se guardan en el propio navegador.
- **Ejecutar los tests:** `npm test` (necesita Node.js).

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página |
| `styles.css` | Estilos |
| `tasks.js` | Lógica de negocio: crear, filtrar, buscar, ordenar tareas… |
| `app.js` | Interfaz: pinta la lista y responde a los clics |
| `tests/tasks.test.js` | Tests automáticos de `tasks.js` |

## Requisitos funcionales

1. Crear tareas con título (obligatorio, máx. 100 caracteres), prioridad (alta, media, baja) y fecha límite opcional.
2. Marcar y desmarcar tareas como completadas.
3. Borrar tareas.
4. Filtrar: todas, pendientes, completadas.
5. Buscar por texto en el título, **sin distinguir mayúsculas ni minúsculas**.
6. Ordenar siempre por prioridad (alta → media → baja) y, a igual prioridad, por fecha límite (más próxima primero; sin fecha, al final).
7. Resaltar las tareas **vencidas**: fecha límite anterior a hoy y no completadas. Una tarea que vence hoy no está vencida.
8. Mostrar estadísticas: «X de Y completadas (Z %)». Sin tareas, debe mostrar 0 %.

## Estado

Versión 0.3.0. Hay usuarios que reportan que «algunas cosas no funcionan bien».

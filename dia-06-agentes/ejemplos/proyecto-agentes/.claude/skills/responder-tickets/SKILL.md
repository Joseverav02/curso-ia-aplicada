---
name: responder-tickets
description: Prepara respuestas revisadas para los tickets de soporte de prioridad alta o crítica usando el patrón evaluador-optimizador (redactor + evaluador). Úsala cuando el usuario pida responder, contestar o preparar borradores para los tickets.
argument-hint: "[carpeta-de-tickets]"
disable-model-invocation: true
---

# Responder tickets con revisión (patrón evaluador-optimizador)

Carpeta de tickets: $ARGUMENTS (si está vacío, usa `datos/tickets`).

## Paso 1 — Seleccionar

Lee todos los tickets de la carpeta y selecciona los de prioridad **alta o crítica** (alguien no puede trabajar, hay dinero de por medio, datos personales o un cliente bloqueado). Muestra la lista seleccionada con una línea de motivo por ticket.

## Paso 2 — Bucle redactor ↔ evaluador (para cada ticket seleccionado)

Puedes procesar varios tickets en paralelo.

1. Pide al subagente **redactor** que escriba la respuesta y la guarde en `respuestas/<ID>.md`.
2. Pide al subagente **evaluador** que la evalúe, pasándole el ticket original y la respuesta.
3. Si el veredicto es **MEJORAR**, pasa al redactor la respuesta y los comentarios del evaluador y vuelve al punto 2.
4. **Máximo 3 rondas** por ticket. Si tras 3 rondas no se aprueba, márcalo para revisión humana.

## Paso 3 — Informe final

Crea `respuestas/RESUMEN.md` con una tabla: ID, asunto, rondas necesarias, nota final, estado (Aprobada / Revisión humana) y, para los no aprobados, el último comentario del evaluador.

Muestra la tabla al usuario. **No envíes nada**: son borradores para que una persona los revise y los envíe.

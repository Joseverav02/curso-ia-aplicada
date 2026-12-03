---
name: acta
description: Convierte notas desordenadas de una reunión en un acta clara con asistentes, decisiones, acciones (responsable y fecha) y temas abiertos, y la guarda en la carpeta actas. Úsala cuando el usuario pida un acta, un resumen de reunión o las tareas que salieron de una reunión.
argument-hint: "[ruta-del-archivo-de-notas]"
---

# Acta de reunión

Archivo de notas: $ARGUMENTS (si está vacío, pregunta cuál, o usa el más reciente de `notas/`).

## Reglas

1. **No inventes nada.** Todo lo que pongas en el acta debe estar en las notas. Si algo no está claro (quién, cuándo), escribe «Sin asignar» o «Sin fecha» y añádelo a «Temas abiertos».
2. **Fechas absolutas.** Convierte las fechas relativas («el miércoles», «el viernes que viene») en fechas concretas usando la fecha de la reunión. Si no puedes deducirla con seguridad, márcala con «(revisar)».
3. **Acciones = verbo + resultado.** «Investigar por qué se cae el entorno de pruebas», no «entorno de pruebas».
4. **Decisiones explícitas.** Incluye también lo que se decidió NO hacer.
5. Lenguaje claro y profesional; corrige las abreviaturas («q» → «que»).

## Pasos

1. Lee el archivo de notas.
2. Rellena la plantilla de [plantilla-acta.md](plantilla-acta.md).
3. Guarda el acta en `actas/<mismo-nombre-que-las-notas>.md`.
4. Pide al subagente **verificador-acta** que compare el acta con las notas originales.
5. Si el verificador encuentra problemas, corrígelos y vuelve a guardar el acta (máximo 2 rondas).
6. Muestra al usuario un resumen: número de decisiones, número de acciones, temas abiertos y el veredicto del verificador.

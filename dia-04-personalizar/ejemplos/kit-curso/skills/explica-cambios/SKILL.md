---
name: explica-cambios
description: Explica en lenguaje sencillo los cambios sin confirmar del repositorio, señala lo arriesgado y propone un mensaje de commit en español. Úsala cuando el usuario pregunte qué ha cambiado, pida un mensaje de commit o quiera revisar sus cambios antes de confirmarlos.
---

# Explicar los cambios pendientes

## Cambios actuales

Estado del repositorio:
!`git status --short`

Diferencias respecto al último commit:
!`git diff HEAD`

## Instrucciones

1. Analiza los cambios de arriba. Si no hay cambios, dilo y termina.
2. Explica los cambios para una persona que **no programa**: qué nota el usuario de la app, no cómo está hecho.
3. Señala cualquier riesgo: cambios en tests, código borrado, datos del usuario, seguridad, cosas a medio hacer.
4. Comprueba si hay archivos que probablemente no deberían confirmarse (`.env`, archivos temporales, logs).
5. Propón un mensaje de commit en español, en imperativo, con un título de menos de 60 caracteres y, si hace falta, 2–3 líneas de detalle.

## Formato de salida

### Qué ha cambiado
- (lista de puntos, uno por cambio, en lenguaje no técnico)

### Por qué importa
(1–2 frases)

### ⚠️ Riesgos
- (o «Ninguno detectado»)

### Mensaje de commit sugerido
```
Título del commit

Detalle opcional
```

No hagas el commit: solo propónlo.

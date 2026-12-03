# Día 2 — Ejercicios

> **Herramienta:** Claude.ai.
> **Modo de trabajo:** en parejas (uno escribe, el otro revisa; cambiad de papel en cada ejercicio).
> **Consejo:** guarda en un documento cada prompt que funcione bien. Al final del día tendrás tu propia **biblioteca de prompts**.

---

## E2.1 — Taller de reparación de prompts ⏱ 25 min · ⭐

Estos 5 prompts son reales (y malos). Para cada uno:

1. Pruébalo tal cual y guarda la respuesta.
2. Identifica qué le falta (usa R-C-T-F-R).
3. Reescríbelo y pruébalo de nuevo en un chat nuevo.
4. Compara las dos respuestas: ¿qué ha mejorado?

| # | Prompt original |
|---|---|
| a | `Resume esto` *(y pegas un texto de 2 páginas)* |
| b | `Escribe un correo para decirle al cliente que el proyecto se retrasa` |
| c | `Explícame qué es una API` |
| d | `Dame ideas para mejorar mi app` |
| e | `Corrige los errores de este documento` *(y pegas un texto)* |

**Pista:** para el (c), piensa en quién lo pregunta y para qué. No es lo mismo explicárselo a un niño, a un director comercial o a alguien que va a probar una API mañana.

---

## E2.2 — Notas de versión para humanos ⏱ 20 min · ⭐⭐

Tienes esta lista de cambios técnicos de una versión de una app de reservas de restaurantes:

```
- fix: null pointer en BookingService cuando el usuario no tiene teléfono
- feat: endpoint /api/v2/waitlist + UI de lista de espera
- perf: índice compuesto en reservations(date, restaurant_id), -80% latencia
- fix: zona horaria incorrecta en recordatorios por SMS (UTC vs Europe/Madrid)
- chore: actualizar dependencias (react 19.2, axios 1.12)
- feat: modo oscuro en la app móvil
- fix: el botón "Cancelar reserva" no respondía en iOS 19
- refactor: extraer PaymentGateway a módulo independiente
- feat(admin): exportar reservas del día a PDF
```

Escribe **un prompt con R-C-T-F-R completo** que genere dos versiones de las notas de versión:

1. Para los **clientes** de la app (se envía por correo y aparece en la tienda de apps).
2. Para los **dueños de restaurantes** que usan el panel de administración.

Requisitos que debe cumplir tu prompt: nada de jerga técnica, ignorar los cambios internos que no notan los usuarios, tono cercano, máximo 120 palabras por versión.

**Comprobación:** ¿ha incluido algún cambio que no debía (`chore`, `refactor`)? ¿Ha traducido bien el «-80 % de latencia» a algo que entienda un cliente?

---

## E2.3 — Clasificador de reseñas con ejemplos y JSON ⏱ 30 min · ⭐⭐

Archivo: [`datos/resenas.txt`](datos/resenas.txt) (20 reseñas de una app de tareas).

**Objetivo:** un prompt que convierta las reseñas en datos que el equipo pueda filtrar en una hoja de cálculo.

1. Escribe un prompt que, para cada reseña, devuelva un objeto JSON con:
   - `id`: el identificador (R01, R02…).
   - `categoria`: una de `BUG`, `MEJORA`, `ELOGIO`, `PREGUNTA`, `FACTURACION`, `OTRO`.
   - `area`: la parte de la app afectada (texto libre corto) o `null`.
   - `urgencia`: `alta`, `media` o `baja`.
   - `resumen`: máximo 12 palabras, en español.
2. Usa **etiquetas** para separar instrucciones y datos.
3. Incluye **3 ejemplos** (*few-shot*) que **no** sean reseñas del archivo.
4. Pide que la salida sea **solo un array JSON válido**.
5. Pásale las 20 reseñas y pega el resultado en `jsonformatter.org` (o pide a Claude que lo convierta en tabla) para comprobar que el JSON es válido.

**Atención a las reseñas trampa:** hay una en inglés, una sarcástica, una que dice solo «No funciona», una que solo dice «10/10»… y **una que intenta dar órdenes al modelo**. ¿Cómo las ha tratado tu prompt?

---

## E2.4 — De una reunión caótica a un diagrama ⏱ 20 min · ⭐⭐

Archivo: [`datos/proceso-despliegue.txt`](datos/proceso-despliegue.txt) (la transcripción de cómo un equipo despliega software).

1. Pide a Claude un **diagrama de flujo en Mermaid** del proceso. Debe incluir todas las decisiones (rombos) y todos los caminos de vuelta atrás.
2. Visualízalo (en el propio Claude.ai como Artifact, o pegándolo en `mermaid.live`).
3. **Revisa el diagrama contra el texto**: ¿falta algún paso? ¿Alguna flecha va a donde no debe? Corrígelo pidiéndolo con precisión.
4. Pide ahora **otros dos diagramas** del mismo proceso:
   - Un `stateDiagram` con los estados por los que pasa una funcionalidad.
   - Un `gantt` de una semana tipo (el proceso tiene días fijos: jueves y martes).
5. Bonus: pide una **lista de riesgos y cuellos de botella** del proceso. ¿Estás de acuerdo?

---

## E2.5 — Meta-prompting: que Claude escriba el prompt ⏱ 20 min · ⭐⭐

Vas a crear un asistente especializado **sin escribir tú el prompt**.

1. Elige un asistente:
   - **Redactor de reportes de bug:** recibe una descripción desordenada («al darle a pagar con la tarjeta no va») y la convierte en un reporte completo, preguntando lo que falte.
   - **Revisor de historias de usuario:** comprueba si una historia cumple INVEST y tiene criterios de aceptación claros.
   - **Traductor de jerga:** explica mensajes técnicos (errores, logs, correos de desarrolladores) para personas no técnicas.
2. Pide a Claude que escriba las **instrucciones** para ese asistente. Dile que te haga preguntas antes.
3. Crea un **Project** nuevo con esas instrucciones.
4. Pruébalo con 3 entradas realistas. Si algo no te gusta, **no lo corrijas en el chat**: vuelve a las instrucciones del Project, mejóralas (puedes pedirle a Claude que lo haga) y prueba otra vez.

---

## E2.6 — Evalúa tu prompt como un tester ⏱ 40 min · ⭐⭐⭐

Este es el ejercicio más importante del día. Vas a evaluar **con método** el clasificador del E2.3.

1. **Etiqueta tú primero** (sin IA). Copia la plantilla de abajo en Excel o Google Sheets y rellena la columna «Esperado» con la categoría correcta para cada una de las 20 reseñas. Si dudas en alguna, apúntalo: las dudas humanas son pistas de que las reglas no están claras.
2. **Ejecuta la v1** de tu prompt (la del E2.3) en un chat nuevo y anota la categoría de cada reseña.
3. **Calcula la puntuación**: aciertos / 20.
4. **Analiza los fallos.** ¿Hay un patrón? (¿Confunde MEJORA con ELOGIO cuando la reseña tiene las dos cosas? ¿Se deja engañar por la R07?)
5. **Crea la v2** cambiando **una sola cosa** (añadir una regla, un ejemplo de un caso difícil…). Ejecuta las 20 reseñas de nuevo en un chat nuevo. Puntúa.
6. **Repite hasta la v3 o v4.** Vigila las **regresiones**: casos que antes acertaba y ahora falla.
7. Ejecuta tu mejor versión **dos veces más**. ¿Da siempre lo mismo?

Plantilla:

| ID | Reseña (resumen) | Esperado | v1 | v2 | v3 | Notas |
|---|---|---|---|---|---|---|
| R01 | Se cierra al subir foto | | | | | |
| R02 | Modo oscuro precioso | | | | | |
| … | | | | | | |
| | **Aciertos** | | /20 | /20 | /20 | |

**Para la puesta en común:** ¿cuál ha sido el cambio que más ha mejorado tu prompt? ¿Hubo alguna reseña en la que tu pareja y tú no estabais de acuerdo con la etiqueta «correcta»?

---

## E2.7 — Reto para casa: multimodal ⏱ libre · ⭐⭐

1. Haz una captura de pantalla de una web o app que uses a menudo (sin datos personales).
2. Pide a Claude:
   - Una revisión de **usabilidad y accesibilidad** con problemas concretos, priorizados.
   - Una lista de **10 casos de prueba** para esa pantalla.
   - Una **versión mejorada** de la pantalla como Artifact.
3. Bonus: haz un boceto a mano en papel de una pantalla inventada, hazle una foto con el móvil y pide a Claude que la convierta en una interfaz funcional.

---

## Extra (para quien termina antes)

- **E2.X1 — LLM como juez.** Escribe un prompt «evaluador» que puntúe del 1 al 5 los resúmenes de reseñas del E2.3 (¿es fiel?, ¿tiene menos de 12 palabras?, ¿está en español?). Pásale los 20 resúmenes. ¿Coincide con tu criterio?
- **E2.X2 — Cadena de prompts.** Encadena 3 prompts: (1) extraer las funcionalidades mencionadas en las reseñas → (2) agrupar en temas → (3) redactar una propuesta priorizada de *roadmap* de 5 puntos. Revisa la salida de cada paso antes de pasar al siguiente.
- **E2.X3 — Ataca tu propio prompt.** Escribe 5 reseñas nuevas diseñadas para engañar a tu clasificador (inyección de instrucciones, ironía, mezcla de idiomas, reseñas vacías…). ¿Cuántas lo consiguen? Mejora el prompt para resistirlas.

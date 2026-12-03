# Día 2 — Prompt engineering y context engineering

> **Objetivos del día**
> - Escribir prompts con estructura: rol, contexto, tarea, formato y restricciones.
> - Dominar 8 técnicas que funcionan con cualquier modelo.
> - Pedir salidas estructuradas (JSON, tablas, diagramas) que otras herramientas puedan usar.
> - Entender el *context engineering*: elegir qué información le das al modelo.
> - **Evaluar** prompts con casos de prueba en lugar de fiarte de una sola respuesta.

---

## 1. Por qué importa cómo preguntas

El modelo solo ve lo que le escribes. No ve tu pantalla, no conoce a tu equipo, no sabe para qué quieres la respuesta ni qué nivel tienes. **Todo lo que no está en el prompt, el modelo lo rellena con lo más probable**, que suele ser lo más genérico.

> Piensa en el modelo como en **una persona brillante que acaba de entrar en tu empresa hoy**. Sabe muchísimo, pero no sabe nada de tu contexto. ¿Cómo le explicarías la tarea?

### El mismo pedido, dos prompts

❌ **Prompt pobre**

```
Hazme casos de prueba del login
```

✅ **Prompt trabajado**

```
Eres un ingeniero de calidad con experiencia en aplicaciones web.

Contexto: estamos probando el formulario de inicio de sesión de una tienda online.
- Campos: correo y contraseña.
- La cuenta se bloquea tras 5 intentos fallidos durante 15 minutos.
- Hay opción "Recordarme" y enlace "¿Olvidaste tu contraseña?".
- Debe funcionar en web y en móvil.

Tarea: diseña casos de prueba para este formulario.

Formato: una tabla con las columnas ID, Título, Precondiciones, Pasos, Resultado esperado y Prioridad (Alta/Media/Baja).

Requisitos:
- Incluye casos positivos, negativos y de valores límite.
- Incluye al menos 2 casos de seguridad y 1 de accesibilidad.
- Máximo 15 casos, ordenados por prioridad.
```

La segunda versión no es «más larga por ser más larga»: cada línea elimina una suposición que el modelo tendría que hacer.

---

## 2. Anatomía de un buen prompt

Una estructura sencilla que funciona casi siempre. Recuérdala como **R-C-T-F-R**:

| Elemento | Pregunta que responde | Ejemplo |
|---|---|---|
| **R**ol | ¿Desde qué perspectiva debe responder? | «Eres un redactor técnico que escribe para usuarios no técnicos» |
| **C**ontexto | ¿Qué necesita saber de la situación? | «La app tiene 50.000 usuarios, la mayoría mayores de 60 años» |
| **T**area | ¿Qué tiene que hacer exactamente? | «Reescribe estas notas de versión» |
| **F**ormato | ¿Cómo quieres la salida? | «Lista de máximo 5 puntos, cada uno de 1 frase» |
| **R**estricciones | ¿Qué debe evitar o cumplir? | «Sin tecnicismos. No menciones números de versión internos» |

No siempre necesitas los cinco. Para «traduce esta frase» basta con la tarea. Pero cuanto más importante o compleja es la tarea, más te compensa completarlos.

**Consejo:** explica el **porqué**. «No uses tecnicismos» funciona; «No uses tecnicismos **porque lo van a leer personas mayores sin formación técnica**» funciona mejor, porque el modelo generaliza a casos que no previste.

---

## 3. Ocho técnicas que funcionan

### Técnica 1 — Sé claro y específico

Vago: «Mejora este texto». Específico: «Reduce este texto a la mitad, mantén las cifras y cambia el tono a uno más cercano».

Dile el **público**, el **objetivo** y el **criterio de éxito**.

### Técnica 2 — Usa etiquetas para separar las partes

Cuando el prompt mezcla instrucciones con datos (un documento, un correo, un log), sepáralos con **etiquetas XML** o delimitadores. Así el modelo no confunde tus instrucciones con el contenido.

```
Resume el siguiente informe de errores en 3 puntos para el equipo de producto.

<informe>
...aquí pegas el informe...
</informe>

<criterios>
- Prioriza lo que afecta a clientes.
- Ignora los errores del entorno de pruebas.
</criterios>
```

Los nombres de las etiquetas los inventas tú; lo importante es que sean claros y consistentes.

### Técnica 3 — Da ejemplos (*few-shot*)

Un ejemplo vale más que mil instrucciones. Si quieres un formato o un criterio concreto, **enséñalo**:

```
Clasifica cada comentario de usuario como BUG, MEJORA, ELOGIO u OTRO.

<ejemplos>
Comentario: "La app se cierra al abrir la cámara" → BUG
Comentario: "Estaría bien poder exportar a PDF" → MEJORA
Comentario: "¡Me encanta el modo oscuro!" → ELOGIO
</ejemplos>

Ahora clasifica:
<comentarios>
...
</comentarios>
```

Consejos: usa 3–5 ejemplos **variados** (incluye algún caso difícil) y que no sean todos iguales en estructura, o el modelo copiará detalles irrelevantes.

### Técnica 4 — Deja que piense

Para problemas con varios pasos (lógica, planificación, depuración, decisiones), pide que **razone antes de responder**, o activa el razonamiento extendido:

```
Antes de responder, analiza el problema paso a paso dentro de <analisis>.
Después da tu recomendación final dentro de <respuesta>.
```

Separar el razonamiento de la respuesta te permite revisar *cómo* llegó a la conclusión.

### Técnica 5 — Divide en pasos (encadenar prompts)

Una tarea grande en un solo prompt sale peor que la misma tarea en varios pasos. Ejemplo para escribir documentación:

1. «Lee este código y lista las funcionalidades.» → revisas la lista
2. «Para cada funcionalidad, escribe una descripción para usuarios.» → revisas
3. «Ahora conviértelo en una guía con índice y ejemplos.»

Cada paso es más fácil de revisar y corregir. Es el germen de los **workflows** del día 6.

### Técnica 6 — Pídele que pregunte

Si la tarea es ambigua, deja que sea el modelo quien te pregunte:

```
Quiero preparar un plan de pruebas para una nueva funcionalidad.
Antes de empezar, hazme las preguntas que necesites para hacerlo bien (máximo 5).
```

### Técnica 7 — Pide crítica y autoevaluación

El modelo tiende a ser complaciente. Pídele explícitamente lo contrario:

- «Critica este plan como lo haría un revisor exigente. Dame los 5 puntos más débiles.»
- «Revisa tu respuesta anterior: ¿qué has supuesto sin que te lo dijera? ¿Qué podría estar mal?»
- «Dame argumentos a favor y en contra antes de recomendar.»

### Técnica 8 — Meta-prompting: que el modelo escriba el prompt

Los modelos son muy buenos escribiendo prompts. Úsalo:

```
Necesito un prompt para que un asistente de IA revise las historias de usuario
que escribe mi equipo y señale si cumplen los criterios INVEST.
Escribe el prompt completo, con rol, instrucciones, formato de salida y 2 ejemplos.
Hazme antes las preguntas que necesites.
```

Después **pruebas** el prompt generado y lo ajustas. En Claude.ai también puedes pedirle que mejore las instrucciones de un Project.

---

## 4. Salidas estructuradas

Cuando la respuesta la va a leer **otra herramienta** (una hoja de cálculo, un script, otra IA), necesitas un formato estricto.

### JSON

```
Extrae los datos de este correo de incidencia y devuelve SOLO un JSON
válido, sin texto adicional, con este esquema:

{
  "cliente": string,
  "producto": string,
  "severidad": "critica" | "alta" | "media" | "baja",
  "resumen": string (máx. 20 palabras),
  "requiere_respuesta_urgente": boolean
}

<correo>
...
</correo>
```

Trucos: da el esquema exacto, indica los valores permitidos, pide «SOLO el JSON» y especifica qué hacer si falta un dato (`null`).

### Tablas, CSV y Markdown

«Devuélvelo como tabla Markdown» o «como CSV con punto y coma como separador» (útil para pegar en Excel en español).

### Diagramas con Mermaid

**Mermaid** es un lenguaje para describir diagramas con texto. Claude lo escribe muy bien y se puede visualizar en Claude.ai, GitHub, Notion, VS Code o en `mermaid.live`.

````
```mermaid
flowchart LR
    A[Código en rama] --> B{¿Pasan los tests?}
    B -- Sí --> C[Revisión de código]
    B -- No --> A
    C --> D[Despliegue a pruebas]
    D --> E{¿QA aprueba?}
    E -- Sí --> F[Producción]
    E -- No --> A
```
````

Tipos útiles: `flowchart` (procesos), `sequenceDiagram` (quién habla con quién), `stateDiagram` (estados de un ticket), `gantt` (planificación), `erDiagram` (bases de datos), `mindmap`.

---

## 5. Context engineering: el arte de elegir el contexto

*Prompt engineering* es escribir bien la petición. ***Context engineering*** es decidir **toda la información** que el modelo tiene delante cuando trabaja: instrucciones, documentos, ejemplos, historial, resultados de herramientas… Con los agentes (días 3–6) es la habilidad más importante.

### Principios

1. **Lo relevante, no todo.** Más contexto no siempre es mejor: el ruido distrae y consume tokens. Da el documento que importa, no la carpeta entera.
2. **Lo estable, una vez.** Lo que se repite en cada conversación (quién eres, cómo trabajas, normas del equipo) va en las **instrucciones del Project**, en un **estilo**, o (en Claude Code) en el **CLAUDE.md**.
3. **Lo importante, al principio o al final.** En contextos muy largos, la información del medio se aprovecha peor.
4. **Documentos primero, pregunta después.** Con textos largos, pon el documento arriba y la pregunta al final.
5. **Conversaciones limpias.** Si una conversación se ha liado (correcciones, intentos fallidos), empieza una nueva con un resumen de lo que sí sirve.
6. **Pide citas.** Con documentos largos: «Primero extrae las citas relevantes en `<citas>` y luego responde basándote solo en ellas».

### ¿Dónde pongo cada cosa?

| Información | Dónde |
|---|---|
| Una petición puntual | El mensaje |
| Cómo quiero que me responda siempre | Preferencias del perfil / estilo |
| Documentación de un producto o proyecto | Conocimiento del Project |
| Reglas de comportamiento para un tema | Instrucciones del Project |
| Un procedimiento que se repite (con plantillas) | Una **skill** |
| Datos que cambian (correos, tickets, Drive) | **Conectores / MCP** |
| Reglas de un proyecto de código | `CLAUDE.md` (día 4) |

---

## 6. Evaluar prompts: piensa como un tester

Un prompt que funciona **una vez** no es un prompt que funciona. Como el modelo no es determinista y las entradas varían, necesitas **casos de prueba**.

### El proceso

1. **Define el éxito.** ¿Qué hace que una respuesta sea buena? Criterios concretos y comprobables: «el JSON es válido», «la categoría es correcta», «no supera 100 palabras», «no inventa datos».
2. **Prepara casos de prueba.** 8–20 entradas representativas: casos normales, **casos límite** (vacíos, muy largos, ambiguos, en otro idioma) y **casos adversos** (entradas que intentan confundir al modelo).
3. **Ejecuta y puntúa.** Pasa todos los casos por el prompt y marca cuáles cumplen cada criterio. Una hoja de cálculo basta.
4. **Itera.** Cambia **una cosa** del prompt cada vez (añadir un ejemplo, aclarar una regla) y vuelve a pasar **todos** los casos. Así sabes qué ha mejorado y qué ha empeorado (¡regresiones!).
5. **Guarda la versión ganadora** con sus casos de prueba.

### Plantilla de evaluación

| Caso | Entrada | Esperado | v1 | v2 | v3 |
|---|---|---|---|---|---|
| 1 | «La app se cierra al pagar» | BUG | ✅ | ✅ | ✅ |
| 2 | «No funciona» | OTRO (sin información) | ❌ BUG | ✅ | ✅ |
| 3 | «Ojalá tuviera modo oscuro, aunque la app va genial» | MEJORA | ❌ ELOGIO | ❌ ELOGIO | ✅ |
| … | | | | | |
| **Total** | | | 6/10 | 8/10 | 10/10 |

### LLM como juez

Cuando el criterio es subjetivo (¿el tono es adecuado?, ¿el resumen es fiel?), puedes usar **otro prompt como evaluador**:

```
Eres un evaluador estricto. Puntúa del 1 al 5 si el siguiente resumen es fiel
al texto original (no añade ni omite información importante).
Justifica en una frase y da la puntuación en <nota></nota>.
```

Es útil a escala, pero **revisa a mano una muestra** para comprobar que el juez juzga bien.

> Si vienes del mundo QA, tienes ventaja: evaluar prompts es diseñar y ejecutar pruebas. Las mismas ideas —particiones, valores límite, regresión, evidencias— se aplican aquí.

---

## 7. Prompts multimodales

Claude entiende imágenes. Usos muy prácticos:

- **Capturas de pantalla de errores:** «¿Qué significa este error y cómo lo soluciono?»
- **Interfaces:** «Revisa esta pantalla: problemas de usabilidad y accesibilidad (contraste, tamaño de texto, etiquetas)».
- **Bocetos a código:** una foto de un dibujo en papel → «Crea esta interfaz como Artifact».
- **Diagramas y pizarras:** foto de la pizarra de una reunión → resumen y lista de tareas.
- **Documentos escaneados, tablas en imagen y gráficos:** extraer los datos a una tabla.

Consejo: si hay varias imágenes, **numéralas** en el prompt («En la imagen 1… en la imagen 2…»).

---

## 8. Antipatrones: lo que no funciona

| Antipatrón | Por qué falla | Mejor |
|---|---|---|
| «Hazlo bien» / «Sé preciso» | No dice qué es «bien» | Criterios concretos |
| Prompts en MAYÚSCULAS y con amenazas | Los modelos actuales ya atienden; exagerar puede provocar que aplique la regla de más | Explica el porqué con calma |
| Decir solo lo que NO quieres | El modelo necesita saber qué hacer | Di lo que SÍ quieres |
| Mezclar 5 tareas en un mensaje | Calidad desigual, se olvida de alguna | Encadenar pasos |
| Corregir 10 veces en el mismo chat | El contexto se llena de errores | Nuevo chat con el prompt mejorado |
| Fiarse de una sola prueba | No determinismo | Casos de prueba |
| Ejemplos todos iguales | Copia detalles irrelevantes | Ejemplos variados |

---

## 9. Biblioteca de prompts

Los buenos prompts son **activos reutilizables**. Guárdalos con:

- **Nombre y propósito.**
- **El prompt**, con las partes variables marcadas: `{{documento}}`, `{{publico}}`.
- **Versión** y fecha.
- **Casos de prueba** y resultado de la última evaluación.
- **Notas:** qué funciona, qué no, en qué modelo se probó.

Puedes guardarla en un documento, en un Project, o —como veremos el día 4— convertir los mejores prompts en **skills** que se activan solas.

En [`material-apoyo/banco-de-prompts.md`](../material-apoyo/banco-de-prompts.md) tienes una colección para empezar.

---

## Resumen del día

- El modelo solo sabe lo que le das: **contexto, contexto, contexto**.
- Estructura **R-C-T-F-R**: rol, contexto, tarea, formato, restricciones. Explica el porqué.
- 8 técnicas: claridad, etiquetas, ejemplos, razonamiento, encadenar, que pregunte, crítica, meta-prompting.
- **Salidas estructuradas** (JSON, CSV, Mermaid) para conectar con otras herramientas.
- **Context engineering:** lo relevante, en el sitio adecuado, en conversaciones limpias.
- **Evalúa con casos de prueba** y cambia una cosa cada vez.

## Para saber más

- Guía oficial de prompt engineering de Anthropic: `docs.claude.com` → *Build with Claude* → *Prompt engineering*.
- Tutorial interactivo de prompts de Anthropic (GitHub: `anthropics/prompt-eng-interactive-tutorial`).
- Mermaid: `mermaid.js.org` y el editor `mermaid.live`.

## Autoevaluación

1. ¿Qué significa cada letra de R-C-T-F-R?
2. ¿Para qué sirven las etiquetas XML en un prompt?
3. Tu prompt clasifica bien 7 de 10 casos. Cambias tres cosas a la vez y ahora acierta 8. ¿Qué problema tiene haber cambiado tres cosas a la vez?
4. ¿Dónde pondrías las normas de redacción de tu equipo para que Claude las aplique siempre?
5. ¿Qué es el *context engineering* y por qué importa más con agentes?

<details>
<summary>Respuestas</summary>

1. Rol, Contexto, Tarea, Formato, Restricciones.
2. Para separar instrucciones de datos y estructurar el prompt, de modo que el modelo no confunda el contenido con las órdenes.
3. No sabes cuál de los cambios ayudó, cuál no hizo nada y cuál pudo empeorar algo (quizá uno mejoró 2 casos y otro rompió 1).
4. En las instrucciones de un Project, en un estilo o, mejor aún, en una skill (y en Claude Code, en el CLAUDE.md).
5. Es diseñar toda la información que el modelo tiene delante (instrucciones, documentos, historial, resultados de herramientas). Con agentes importa más porque trabajan muchos pasos seguidos y su contexto se llena de resultados de herramientas: si el contexto es ruidoso o incompleto, se equivocan.

</details>

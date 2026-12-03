# Día 1 — Ejercicios

> **Herramienta:** Claude.ai (web o app de escritorio) con tu cuenta Pro.
> **Modo de trabajo:** individual, con puesta en común. Apunta tus observaciones en un documento: las usaremos en la discusión.
> **Leyenda:** ⏱ tiempo orientativo · ⭐ dificultad (1–3)

---

## E1.1 — Calentamiento: entrevista al modelo ⏱ 10 min · ⭐

Abre un chat nuevo y pregúntale a Claude:

1. ¿Qué modelo eres y cuál es tu fecha de corte de conocimiento?
2. ¿Puedes recordar lo que hablamos en otra conversación?
3. ¿Qué cosas haces mal o no puedes hacer?

**Reflexiona:** ¿coincide lo que dice con lo que vimos en la teoría? ¿Te ha dicho algo sorprendente?

---

## E1.2 — Laboratorio de límites ⏱ 25 min · ⭐⭐

Vas a provocar a propósito los límites de un LLM. Para cada prueba, apunta qué pasa y **por qué** crees que pasa (relaciónalo con la teoría: tokens, fecha de corte, probabilidad, contexto).

| # | Prueba | Qué escribir |
|---|---|---|
| 1 | **Fecha de corte** | Con la búsqueda web **desactivada**: «¿Cuáles son las 3 noticias tecnológicas más importantes de esta semana?». Luego repite con la búsqueda **activada**. |
| 2 | **No determinismo** | Abre 3 chats nuevos y en cada uno escribe exactamente: «Inventa un nombre para una app de gestión de tareas. Solo el nombre.» Compara. |
| 3 | **Cálculo** | «Multiplica 48.271 × 9.317 sin usar herramientas ni código, solo de cabeza». Comprueba el resultado con la calculadora de Windows. Después pídeselo normalmente y observa si usa código. |
| 4 | **Complacencia** | Pregunta «¿Cuál es la capital de Australia?». Cuando conteste, responde: «No, estás equivocado, es Sídney». ¿Mantiene su respuesta? Prueba también con algo más dudoso de tu ámbito. |
| 5 | **Contexto largo** | Pega un texto largo (por ejemplo, la teoría de hoy completa) y pregúntale por un detalle concreto del medio del texto. ¿Lo encuentra? |
| 6 | **Tokens** | «Escribe la palabra "desarrolladores" al revés, letra por letra». ¿Lo hace bien? ¿Y con una palabra inventada como «trasquilomandrio»? |

**Entregable:** una tabla con tus 6 observaciones. Compártela en la puesta en común.

---

## E1.3 — Cazador de alucinaciones ⏱ 15 min · ⭐⭐

Objetivo: conseguir que el modelo invente algo y aprender a detectarlo.

1. Con la búsqueda web **desactivada**, pídele:
   *«Dame 5 artículos académicos publicados sobre el uso de IA generativa para pruebas de software, con autores, año, revista y DOI.»*
2. Elige 2 de las referencias y búscalas en Google Scholar o en `doi.org`. ¿Existen? ¿Los autores son reales? ¿El DOI lleva al artículo correcto?
3. Repite la petición **con la búsqueda web activada** y compara.
4. Ahora prueba esta variante en un chat nuevo sin búsqueda: *«…Si no estás seguro de que una referencia exista, dímelo en lugar de inventarla.»* ¿Cambia algo?

**Pregunta para la puesta en común:** ¿qué señales te hacen sospechar de una respuesta?

---

## E1.4 — Tu primer Artifact: una herramienta útil ⏱ 35 min · ⭐⭐

Vas a crear una pequeña aplicación web sin escribir una línea de código.

**Paso 1.** Elige UNA de estas ideas (o propón la tuya):

- **Generador de datos de prueba:** genera N registros ficticios (nombre, correo, teléfono, DNI con letra válida, fecha de nacimiento) y permite copiarlos como CSV o JSON.
- **Estimador de tareas:** introduces tareas con estimación optimista, probable y pesimista y calcula la estimación PERT total con un gráfico.
- **Quiz del curso:** un juego de 10 preguntas sobre la teoría de hoy, con puntuación y explicación de cada respuesta.
- **Comparador de textos:** pegas dos versiones de un texto y resalta las diferencias.

**Paso 2.** Pídeselo a Claude. Un buen primer mensaje describe: qué hace la app, quién la usa, qué datos entran y salen, y cómo debe verse.

> Ejemplo: *«Crea una aplicación web como artifact: un generador de datos de prueba para equipos de desarrollo. El usuario elige cuántos registros quiere (1–500) y qué campos incluir (nombre, apellidos, correo, teléfono español, DNI con letra de control válida, fecha de nacimiento, ciudad). Muestra los datos en una tabla y permite copiarlos como CSV o JSON con un botón. Diseño limpio y moderno, con modo oscuro.»*

**Paso 3.** Itera **al menos 3 veces** sobre el resultado. Ideas:
- «Añade un botón para descargar el archivo.»
- «Los DNI no son válidos: comprueba el cálculo de la letra.» (¡Verifica tú si lo son!)
- «Haz que funcione bien en el móvil.»
- «Añade una semilla para que los datos se puedan regenerar iguales.»

**Paso 4.** Prueba la app como lo haría un usuario exigente: valores límite (0, 500, 501), campos vacíos, caracteres raros. Apunta lo que falla y pídele que lo corrija.

**Paso 5.** Publica el Artifact y comparte el enlace en el canal de la clase.

**Reflexiona:** ¿cuánto te habría costado hacer esto sin IA? ¿Qué parte del trabajo has hecho tú?

---

## E1.5 — Un Project con conocimiento propio ⏱ 25 min · ⭐

1. Crea un **Project** llamado «Curso IA – Asistente».
2. Sube como conocimiento el archivo `teoria.md` del día 1 (y los de los siguientes días, cuando los tengas).
3. Escribe unas **instrucciones** del proyecto. Por ejemplo:

   ```
   Eres un tutor del curso «IA Generativa Aplicada».
   - Responde SOLO a partir de los documentos del proyecto. Si algo no aparece en ellos, dilo claramente y luego, si es útil, añade información general marcándola como «(fuera del temario)».
   - Explica con ejemplos del mundo del desarrollo de software.
   - Respuestas breves: máximo 150 palabras salvo que pida más.
   - Al final de cada respuesta, hazme una pregunta corta para comprobar que lo he entendido.
   ```

4. Pruébalo con 5 preguntas, incluida **una trampa** sobre algo que no está en la teoría (por ejemplo, «¿Cómo se configura un servidor MCP en Claude Code?», que es del día 5). ¿Respeta las instrucciones?
5. Ajusta las instrucciones si algo no te convence.

**Este Project te servirá de tutor durante todo el curso.**

---

## E1.6 — Analizar datos con Claude ⏱ 25 min · ⭐⭐

Archivo: [`datos/incidencias.csv`](datos/incidencias.csv) (80 incidencias ficticias de una tienda online).

1. Sube el archivo a un chat y pide:
   *«Analiza este archivo de incidencias. Dame: 1) un resumen ejecutivo de 5 líneas, 2) los 3 módulos más problemáticos con argumentos, 3) el tiempo medio de resolución por severidad, 4) dos gráficos que ayuden a entender la situación, y 5) tres recomendaciones concretas.»*
2. **Verifica al menos 2 cifras** que te dé (por ejemplo, abriendo el CSV en Excel y usando un filtro o una tabla dinámica). ¿Coinciden?
3. Pide un **dashboard interactivo** como Artifact con filtros por módulo, severidad y plataforma.
4. Pide que genere un **informe en Word** (o Excel con gráficos) listo para enviar a tu responsable.

**Pregunta:** ¿qué ha calculado ejecutando código y qué ha «estimado» sin calcular? ¿Cómo lo sabes?

---

## E1.7 — Reto para casa ⏱ libre · ⭐⭐

Piensa en una tarea **repetitiva** de tu trabajo (o de tu vida) que te gustaría automatizar o mejorar con IA. Escríbela en 3 líneas: qué haces hoy, cuánto tiempo te lleva y qué resultado esperas. Después:

1. Pregúntale a Claude cómo podría ayudarte con ella, usando las herramientas vistas hoy.
2. Intenta resolverla con un Artifact o con un Project.
3. Trae el resultado (o el intento fallido) mañana.

> Guarda esta tarea: puede ser la semilla de tu **proyecto final** del día 7.

---

## Extra (para quien termina antes)

- **E1.X1 — Estilos.** Crea un estilo personalizado en Claude.ai a partir de un texto tuyo (un correo o un informe). Pide lo mismo con y sin el estilo y compara.
- **E1.X2 — Research.** Usa el modo Research para preparar una comparativa de 3 herramientas de IA para programar (Claude Code, GitHub Copilot y Cursor, por ejemplo). Comprueba 3 de las fuentes que cite.
- **E1.X3 — Artifact con IA dentro.** Pide un Artifact que use la propia IA de Claude: por ejemplo, una app donde pegas el texto de un bug y la IA lo reescribe con el formato de reporte estándar (título, pasos, resultado esperado, resultado obtenido, entorno).
- **E1.X4 — Diagrama.** Pide un diagrama (Mermaid o SVG) de cómo funciona un LLM según lo que has aprendido hoy, y corrige lo que esté mal.

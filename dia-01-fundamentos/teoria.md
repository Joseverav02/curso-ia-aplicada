# Día 1 — Fundamentos de IA generativa y Claude.ai a fondo

> **Objetivos del día**
> - Entender qué es un modelo de lenguaje grande (LLM) y cómo «piensa» de verdad.
> - Conocer sus límites: alucinaciones, fecha de corte, ventana de contexto.
> - Orientarse en el panorama de modelos y herramientas de IA generativa.
> - Usar Claude.ai como herramienta de trabajo: Projects, Artifacts, archivos, búsqueda, memoria, conectores y skills.

---

## 1. De la IA a la IA generativa

**Inteligencia artificial** es un término paraguas: cualquier sistema que hace tareas que asociamos a la inteligencia humana. Dentro hay capas:

```
Inteligencia artificial
└── Aprendizaje automático (machine learning): aprender patrones a partir de datos
    └── Aprendizaje profundo (deep learning): redes neuronales con muchas capas
        └── IA generativa: modelos que CREAN contenido nuevo (texto, imagen, audio, código)
            └── Modelos de lenguaje grandes (LLM): generan texto (y código, que es texto)
```

La IA «clásica» clasifica o predice (¿este correo es spam?, ¿cuánto venderemos?). La IA **generativa** produce algo nuevo: un correo, un programa, una imagen, un resumen.

### Una historia muy corta

| Año | Hito | Por qué importa |
|---|---|---|
| 2017 | Google publica *Attention Is All You Need* (arquitectura **Transformer**) | La base de todos los LLM actuales |
| 2018–2020 | GPT-1, GPT-2, GPT-3 (OpenAI) | Se descubre que «más grande + más datos» = capacidades nuevas |
| Nov. 2022 | **ChatGPT** | La IA generativa llega al gran público |
| 2023 | Claude (Anthropic), Llama (Meta), Gemini (Google), Mistral | Explosión de modelos, abiertos y cerrados |
| 2024 | Modelos multimodales (texto + imagen + voz), **Artifacts**, **MCP** | La IA empieza a «hacer» y a conectarse con herramientas |
| 2025 | **Claude Code** y otros agentes de programación, modelos que razonan, **Agent Skills** | De chatbots a **agentes** que actúan durante horas |
| 2026 | Agentes en segundo plano, en la nube, en el navegador y en el escritorio | La IA como compañero de trabajo autónomo |

La tendencia es clara: **de responder preguntas a ejecutar tareas**. Este curso sigue ese mismo recorrido: empezamos chateando (días 1–2) y terminamos construyendo agentes (días 6–7).

---

## 2. Cómo funciona un LLM (sin matemáticas)

### 2.1 La idea central: predecir el siguiente fragmento

Un LLM hace, en esencia, **una sola cosa**: dado un texto, calcula qué fragmento es más probable que venga a continuación. Lo elige, lo añade al texto, y repite.

```
Entrada:    "El cielo es de color"
Modelo:     azul (72 %), gris (9 %), rojo (4 %), ...
Elige:      "azul"
Nueva entrada: "El cielo es de color azul"
Modelo:     "." (40 %), "," (25 %), " y" (12 %), ...
...y así hasta terminar la respuesta.
```

Todo lo que ves —escribir código, resumir un PDF, razonar un problema— emerge de repetir esto miles de veces con un modelo enorme entrenado con muchísimo texto.

**Consecuencia práctica n.º 1:** el modelo no «busca» la respuesta en una base de datos. **La genera**. Por eso puede inventar cosas que suenan perfectas.

### 2.2 Tokens: las «piezas» del texto

Los modelos no leen letras ni palabras, sino **tokens**: trozos de texto de tamaño variable.

```
"Desarrollo de software"  →  ["Des", "arrollo", " de", " software"]
```

Reglas aproximadas:

- En inglés, 1 token ≈ ¾ de palabra. En español, algo menos eficiente: **1.000 tokens ≈ 600–700 palabras**.
- El código, los números largos y los idiomas poco comunes «gastan» más tokens.
- **Todo se mide en tokens**: lo que cabe en la conversación, lo que cuesta la API y los límites de uso.

**Consecuencia práctica n.º 2:** como el modelo ve tokens y no letras, tareas como «cuenta las letras de esta palabra» o «escribe al revés» le han costado históricamente más de lo que parece.

### 2.3 La ventana de contexto: la memoria de trabajo

La **ventana de contexto** es la cantidad máxima de tokens que el modelo puede «tener delante» a la vez: tus mensajes, sus respuestas, los archivos que subes, las instrucciones del sistema… Los modelos actuales manejan **cientos de miles de tokens** (y algunos, un millón): el equivalente a varios libros.

Pero:

- Un modelo **no tiene memoria entre conversaciones** por sí mismo. Si «recuerda» algo, es porque la aplicación le vuelve a pasar esa información (funciones de memoria, Projects, CLAUDE.md…).
- Cuanto más llena está la ventana, **peor** suele atender a todo: la información del medio de un contexto enorme se aprovecha peor que la del principio o el final.
- Cuando la conversación se llena, las herramientas **compactan** (resumen) lo anterior y se pierden detalles.

**Consecuencia práctica n.º 3:** conversaciones cortas y enfocadas > una conversación eterna. Nuevo tema = nuevo chat.

### 2.4 Cómo se entrena un modelo

1. **Preentrenamiento.** El modelo lee una cantidad gigantesca de texto (web, libros, código) y aprende a predecir el siguiente token. Aquí adquiere conocimiento del mundo, gramática y capacidad de razonamiento. Cuesta meses y cientos de millones.
2. **Ajuste fino e instrucciones.** Se le enseña a seguir instrucciones y a conversar con ejemplos de buenas respuestas.
3. **Alineamiento.** Se refuerza el comportamiento útil, honesto e inofensivo, con valoraciones humanas (RLHF) y, en el caso de Anthropic, con una «constitución» de principios (*Constitutional AI*).
4. **Entrenamiento en tareas agénticas.** Los modelos recientes se entrenan además para usar herramientas, programar y trabajar en tareas largas de varios pasos.

**Consecuencia práctica n.º 4: la fecha de corte.** El modelo solo «sabe» lo que había en sus datos de entrenamiento. Todo lo posterior lo desconoce, salvo que le des la información o use una herramienta de búsqueda web.

### 2.5 Probabilidad y temperatura

Como el modelo elige entre opciones probables, **la misma pregunta puede dar respuestas distintas**. La *temperatura* controla cuánto se arriesga:

- Temperatura baja → respuestas más previsibles y repetibles.
- Temperatura alta → respuestas más creativas y variadas (y más errores).

En el chat no puedes tocarla, pero en la API sí. Lo importante: **no esperes que una respuesta sea idéntica dos veces**, y si algo importa, pídelo varias veces o verifícalo.

### 2.6 Modelos que «razonan»

Los modelos actuales pueden **pensar antes de responder** (*extended thinking* o razonamiento extendido): generan un razonamiento interno, paso a paso, antes de dar la respuesta final. Mejora mucho en matemáticas, lógica, programación y planificación, a cambio de tardar más y consumir más tokens. En Claude.ai se activa desde las opciones del chat; en Claude Code se ajusta con el nivel de esfuerzo (`/effort`).

---

## 3. Alucinaciones y otros límites

Una **alucinación** es una respuesta falsa presentada con total seguridad. No es un fallo puntual: es una consecuencia directa de que el modelo **genera** texto plausible.

### Dónde alucinan más

| Situación | Ejemplo |
|---|---|
| Datos muy concretos | Fechas, cifras, versiones, números de artículo de una ley |
| Referencias y citas | Libros, artículos científicos, URLs que «suenan» bien pero no existen |
| Personas poco conocidas | Biografías mezcladas o inventadas |
| Información reciente | Cosas posteriores a su fecha de corte |
| APIs y librerías | Funciones u opciones que no existen en esa versión |
| Cuando le presionas | Si insistes en que algo es verdad, puede darte la razón |

### Cómo reducirlas

1. **Dale la información** en lugar de pedirle que la recuerde (sube el documento, pega el texto).
2. **Activa la búsqueda web** para datos actuales y pide las fuentes.
3. **Permítele decir «no lo sé»**: «Si no estás seguro, dilo».
4. **Pide citas textuales** del documento que le has dado.
5. **Verifica** lo importante en una fuente independiente.
6. En tareas con herramientas (días 3–6), **haz que lo compruebe él mismo**: ejecutar el código, pasar los tests, abrir la web.

### Otros límites que debes conocer

- **No es determinista:** misma pregunta, respuestas distintas.
- **Es complaciente:** tiende a darte la razón. Pídele explícitamente que te contradiga o critique.
- **Sesgos:** refleja sesgos de sus datos de entrenamiento.
- **Cálculo exacto:** puede fallar en aritmética larga si no usa una herramienta (las versiones actuales a menudo ejecutan código para calcular).
- **No sabe lo que no ve:** no conoce tu empresa, tu código ni tu contexto salvo que se lo des.

> **Regla de oro del curso:** la IA produce borradores excelentes a una velocidad increíble. **Tú eres responsable del resultado final.**

---

## 4. Panorama de modelos y herramientas (diciembre de 2026)

### 4.1 Los principales modelos

| Empresa | Familia | Notas |
|---|---|---|
| **Anthropic** | **Claude** (Fable, Opus, Sonnet, Haiku) | Muy fuerte en programación, agentes y textos largos. El que usamos en el curso |
| OpenAI | GPT y modelos de razonamiento | ChatGPT, Codex |
| Google | Gemini | Muy integrado en Google Workspace y Android |
| Meta | Llama | Modelos de pesos abiertos |
| Mistral (Francia) | Mistral | Europea, con modelos abiertos y comerciales |
| DeepSeek, Alibaba (Qwen) y otros | — | Modelos abiertos muy competitivos |

Dentro de una familia suele haber **tamaños**: modelos grandes, más listos pero más lentos y caros, y modelos pequeños, rápidos y baratos. En Claude, de forma orientativa: **Haiku** (rápido y ligero), **Sonnet** (equilibrio, el «caballo de batalla»), **Opus** (máxima capacidad) y **Fable** (la gama más reciente). Los nombres y versiones cambian a menudo: consulta siempre el selector de modelos.

**Modelos abiertos vs. cerrados.** Los abiertos (Llama, Mistral, Qwen…) se pueden descargar y ejecutar en tus propios servidores (privacidad, control, coste fijo). Los cerrados (Claude, GPT, Gemini) se usan a través de la nube, suelen ser los más capaces y no requieren infraestructura.

### 4.2 Tipos de herramientas

| Categoría | Ejemplos | Para qué |
|---|---|---|
| Asistentes de chat | Claude.ai, ChatGPT, Gemini, Le Chat | Uso general, análisis, escritura |
| Agentes de programación | **Claude Code**, Codex, Gemini CLI, Cursor, GitHub Copilot, Windsurf | Crear y modificar software |
| Creadores de apps sin código | Lovable, v0, Bolt, Replit | Prototipos web a partir de una descripción |
| Investigación | Claude Research, Perplexity, NotebookLM | Buscar, sintetizar y citar fuentes |
| Imagen y vídeo | Midjourney, DALL·E / GPT Image, Imagen, Veo, Sora, Flux | Contenido visual |
| Voz y audio | ElevenLabs, modos de voz de los chats | Narración, transcripción, conversación |
| Automatización | n8n, Zapier, Make + IA | Flujos entre aplicaciones |
| Agentes de navegador y escritorio | Claude in Chrome, uso del ordenador (*computer use*) | Que la IA use webs y aplicaciones por ti |

No hace falta dominarlas todas. Los conceptos que aprenderás (contexto, prompts, herramientas, agentes, MCP) **se transfieren** a cualquiera de ellas.

---

## 5. Claude.ai a fondo

Claude.ai (web, app de escritorio y móvil) es mucho más que un chat. Estas son las funciones que usaremos.

### 5.1 Elegir modelo y modo

- **Selector de modelo:** cambia entre modelos según la tarea. Para el día a día, Sonnet; para problemas difíciles, Opus o Fable; para respuestas rápidas, Haiku.
- **Razonamiento extendido:** actívalo para problemas que requieran pensar (planificación, lógica, depuración).
- **Estilos:** cambian el tono y formato de las respuestas (conciso, explicativo, formal…). Puedes crear el tuyo a partir de un texto de ejemplo.

### 5.2 Archivos y análisis

Puedes adjuntar PDFs, documentos, hojas de cálculo, imágenes y capturas de pantalla. Claude puede:

- Resumir y responder preguntas sobre documentos largos.
- **Ejecutar código** para analizar datos (por ejemplo, un CSV) y generar gráficos.
- **Crear archivos** descargables: documentos Word, hojas Excel, presentaciones, PDFs.
- Interpretar capturas de pantalla: interfaces, mensajes de error, diagramas.

### 5.3 Búsqueda web e investigación

- **Búsqueda web:** Claude busca en internet y cita las fuentes. Imprescindible para información reciente.
- **Research (investigación):** Claude hace muchas búsquedas encadenadas durante varios minutos y entrega un informe con fuentes. Ideal para comparativas y estados del arte.

### 5.4 Artifacts: crear cosas, no solo texto

Un **Artifact** es un contenido independiente que Claude crea en un panel aparte: un documento, un diagrama, una página web o **una aplicación interactiva** que funciona en el propio navegador.

Ejemplos:

- Una calculadora de estimaciones de proyecto.
- Un juego de preguntas para formar al equipo.
- Un generador de datos de prueba (nombres, correos, DNI ficticios).
- Un tablero con gráficos a partir de un CSV.
- Un diagrama de flujo de un proceso.

Los Artifacts se pueden **iterar** («ahora añade un botón para exportar»), **publicar y compartir** con un enlace, y en algunos casos hasta usar la propia IA de Claude dentro de la app.

> **Idea clave:** con Artifacts, una persona que no programa ya puede crear pequeñas herramientas útiles en minutos. Es el primer paso del camino de «usuario» a «constructor».

### 5.5 Projects: el contexto que no se olvida

Un **Project** agrupa conversaciones que comparten:

- **Conocimiento:** documentos que subes una vez (manuales, especificaciones, guías de estilo) y que Claude consulta en todos los chats del proyecto.
- **Instrucciones:** cómo debe comportarse Claude dentro del proyecto («Responde siempre en español, con tablas, y pregunta antes de suponer»).

Usos típicos: un asistente del equipo con la documentación del producto, un proyecto por cliente, un tutor con los apuntes de un curso.

### 5.6 Memoria

Claude puede recordar información entre conversaciones (preferencias, contexto de tu trabajo) si activas la memoria en la configuración. Puedes ver, editar y borrar lo que recuerda. Los Projects tienen su propia memoria separada. Para conversaciones que no quieras que se recuerden, existe el **chat incógnito**.

### 5.7 Conectores

Los **conectores** dan a Claude acceso a tus herramientas: Google Drive, Gmail, Google Calendar, Notion, GitHub, Slack, Jira y muchas más. Por debajo usan **MCP**, el protocolo que estudiaremos el día 5. Con ellos puedes pedir cosas como «resume los correos de esta semana sobre el proyecto X» o «busca en Drive la última versión de la especificación».

### 5.8 Skills

Las **skills** son paquetes de instrucciones (y, opcionalmente, scripts y plantillas) que enseñan a Claude a hacer una tarea concreta a tu manera: crear documentos con el formato de tu empresa, seguir un procedimiento, aplicar una guía de estilo… Claude las carga **solo cuando las necesita**. Se gestionan en la configuración de Claude.ai, y son las mismas que usaremos en Claude Code el día 4.

### 5.9 Más allá del chat

- **App de escritorio:** incluye el chat y **Claude Code** en modo gráfico (pestaña «Code»).
- **Claude in Chrome:** extensión que permite a Claude navegar y actuar en páginas web.
- **Claude Code:** el agente de programación en la terminal (días 3–6).

---

## 6. Privacidad y uso responsable (primeras pautas)

- **No pegues datos sensibles** (datos personales de clientes, contraseñas, claves, información confidencial) en herramientas que no estén aprobadas por tu empresa.
- Revisa en **Configuración > Privacidad** si permites que tus conversaciones se usen para mejorar los modelos.
- Los planes de empresa (Team, Enterprise) tienen garantías contractuales distintas de los planes personales.
- **Cita** cuando uses contenido generado en trabajos o documentos oficiales si tu organización lo requiere.
- **Verifica** todo lo que vaya a tener consecuencias.

Lo veremos en profundidad el día 7.

---

## 7. Resumen del día

- Un LLM **predice el siguiente token**: genera, no busca. Por eso puede alucinar.
- Todo se mide en **tokens**; la **ventana de contexto** es su memoria de trabajo y no persiste entre chats.
- Tiene **fecha de corte**: para lo reciente, búsqueda web o dale tú la información.
- Hay muchos modelos y herramientas, pero **los conceptos son los mismos**.
- Claude.ai ofrece **Projects** (contexto persistente), **Artifacts** (crear apps y documentos), análisis de archivos, búsqueda, memoria, **conectores** y **skills**.
- **Tú eres responsable** de verificar el resultado.

## Para saber más

- *Attention Is All You Need* (Vaswani et al., 2017) — el artículo del Transformer (lectura técnica, opcional).
- Centro de ayuda de Claude: `support.claude.com`.
- Guía de prompts de Anthropic: `docs.claude.com` → *Prompt engineering*.
- 3Blue1Brown, serie en vídeo sobre redes neuronales y transformers (YouTube, con subtítulos): la mejor explicación visual de cómo funciona un LLM.

## Autoevaluación

1. ¿Por qué un LLM puede inventarse una cita bibliográfica que parece real?
2. ¿Qué pasa con la información que le diste en otro chat?
3. Quieres saber qué ha cambiado en la última versión de una librería publicada la semana pasada. ¿Qué haces?
4. ¿Qué diferencia hay entre un Project y un Artifact?
5. Nombra tres formas de reducir las alucinaciones.

<details>
<summary>Respuestas</summary>

1. Porque genera texto probable, no consulta una base de datos: una cita con formato correcto, autores plausibles y un título coherente es «muy probable» aunque no exista.
2. No la ve, salvo que la memoria esté activada o la conversación esté en el mismo Project con ese conocimiento.
3. Activar la búsqueda web o darle tú el texto de las release notes: el modelo no lo sabe por su fecha de corte.
4. Un Project es un espacio de trabajo con conocimiento e instrucciones compartidos entre chats; un Artifact es un contenido (documento, app, diagrama) que Claude crea en un panel aparte.
5. Darle la información, activar la búsqueda y pedir fuentes, permitir el «no lo sé», pedir citas textuales, verificar, hacer que lo compruebe con herramientas.

</details>

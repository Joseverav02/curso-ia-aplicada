# Glosario

| Término | Definición |
|---|---|
| **Agente** | Sistema en el que un modelo decide por sí mismo qué pasos dar y qué herramientas usar, en bucle, para conseguir un objetivo |
| **Agent SDK** | Librería (Python y TypeScript) con el motor de Claude Code para construir agentes propios. Funciona con clave de API |
| **AGENTS.md** | Archivo de instrucciones de proyecto compartido por varias herramientas de IA, equivalente al CLAUDE.md |
| **Alucinación** | Respuesta falsa generada con apariencia de verdad |
| **API** | Interfaz para que un programa use un servicio. La API de Claude permite usar los modelos desde código |
| **Artifact** | Contenido independiente (documento, app, diagrama) que Claude crea en un panel aparte en Claude.ai |
| **Bucle agéntico** | Ciclo pensar → actuar (usar una herramienta) → observar el resultado, que se repite hasta terminar la tarea |
| **Checkpoint** | Punto de restauración que Claude Code guarda antes de cada cambio; se recupera con `/rewind` |
| **CLAUDE.md** | Archivo de instrucciones que Claude Code carga al empezar cada sesión |
| **Claude Code** | Agente de programación de Anthropic para la terminal, el IDE, el escritorio y la web |
| **Claude in Chrome** | Extensión que permite a Claude usar el navegador Chrome |
| **Commit** | «Foto» guardada del estado de un proyecto en Git, con un mensaje |
| **Compactar** | Resumir una conversación larga para liberar contexto (`/compact`) |
| **Conector** | Integración de Claude.ai con un servicio externo (Drive, Gmail, GitHub…). Usa MCP |
| **Context engineering** | Diseñar toda la información que el modelo tiene delante: instrucciones, documentos, historial y resultados de herramientas |
| **Evaluador-optimizador** | Patrón en el que un modelo genera y otro evalúa, en bucle, hasta aprobar |
| **Extended thinking** (razonamiento extendido) | Modo en el que el modelo razona paso a paso antes de responder |
| **Fecha de corte** | Fecha hasta la que llegan los datos de entrenamiento de un modelo |
| **Few-shot** | Técnica de prompt que incluye ejemplos de entrada y salida |
| **Frontmatter** | Cabecera entre `---` al principio de un archivo Markdown con datos de configuración (en skills y subagentes) |
| **Headless** | Ejecutar Claude Code sin interfaz, desde un script (`claude -p`) |
| **Hook** | Script que Claude Code ejecuta automáticamente en un momento del ciclo (antes de usar una herramienta, al terminar…) |
| **LLM** (*Large Language Model*) | Modelo de lenguaje grande, entrenado para predecir el siguiente token |
| **MCP** (*Model Context Protocol*) | Estándar abierto para conectar aplicaciones de IA con herramientas y datos externos |
| **Meta-prompting** | Pedir al modelo que escriba o mejore un prompt |
| **Modo plan** | Modo de Claude Code en el que solo investiga y propone un plan, sin cambiar nada |
| **Multimodal** | Que entiende o genera varios tipos de contenido (texto, imagen, audio) |
| **Orquestador** | Agente que reparte subtareas entre otros agentes (trabajadores) y combina los resultados |
| **Plugin** | Paquete instalable con skills, subagentes, hooks y servidores MCP |
| **Prompt** | Instrucción o mensaje que se le da al modelo |
| **Prompt injection** | Ataque que esconde instrucciones dentro de datos que lee la IA (webs, correos, documentos) |
| **Project** (Claude.ai) | Espacio de trabajo con conocimiento e instrucciones compartidos entre conversaciones |
| **RLHF** | Aprendizaje por refuerzo con retroalimentación humana: técnica de entrenamiento para alinear el modelo |
| **Rutina** | Tarea programada de Claude Code que se ejecuta en la nube (`/schedule`) |
| **Skill** | Carpeta con un `SKILL.md` (y archivos de apoyo) que enseña a Claude un procedimiento; se carga solo cuando hace falta |
| **stdio** | Entrada y salida estándar. Transporte MCP para servidores locales |
| **Subagente** | Instancia separada de Claude, con su propio contexto, instrucciones y herramientas, a la que se delega una tarea |
| **Temperatura** | Parámetro que controla cuánto varían las respuestas del modelo |
| **Token** | Fragmento de texto con el que trabaja el modelo. 1.000 tokens ≈ 600–700 palabras en español |
| **Tool use** (uso de herramientas) | Capacidad del modelo de pedir que se ejecute una herramienta y usar su resultado |
| **Ventana de contexto** | Cantidad máxima de tokens que el modelo puede considerar a la vez |
| **Workflow** | Proceso con pasos definidos de antemano en el que la IA resuelve algunos pasos |
| **Worktree** | Copia de trabajo aislada de un repositorio Git; permite que varios agentes trabajen sin pisarse |

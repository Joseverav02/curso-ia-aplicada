# Día 7 — IA responsable, panorama y proyecto final

> **Objetivos del día**
> - Identificar los **riesgos** de usar IA generativa en el trabajo y saber mitigarlos.
> - Conocer lo básico del marco legal: **RGPD**, **Reglamento Europeo de IA** y propiedad intelectual.
> - Aplicar **buenas prácticas** de uso de IA en una empresa.
> - Tener una visión del **panorama y las tendencias**, y un plan para seguir aprendiendo.
> - Construir y presentar tu **proyecto final**.

---

## 1. Mapa de riesgos

| Riesgo | Qué es | Ejemplo | Mitigación |
|---|---|---|---|
| **Alucinación** | Contenido falso con apariencia de verdad | Una función de librería que no existe; una cifra inventada en un informe | Verificación, fuentes, tests, «di si no lo sabes» |
| **Prompt injection** | Instrucciones maliciosas dentro de datos que lee la IA | Una web o un ticket que ordena al agente filtrar datos (días 2, 5 y 6) | Mínimos privilegios, revisión humana de acciones con efectos, no mezclar datos sensibles con contenido no confiable |
| **Fuga de datos** | Enviar información confidencial o personal a un servicio externo | Pegar la base de clientes en un chat personal | Herramientas aprobadas, planes empresariales, anonimizar, reglas `deny` |
| **Secretos expuestos** | Claves o contraseñas en prompts, código o repositorios | Una clave de API en un `.mcp.json` subido a GitHub | Variables de entorno, `.gitignore`, reglas `deny`, escáneres de secretos |
| **Código inseguro** | La IA genera código con vulnerabilidades | `innerHTML` con texto del usuario (XSS), consultas SQL concatenadas | Revisión (humana y con subagentes), análisis de seguridad, tests |
| **Acciones irreversibles** | Un agente borra, envía, publica o paga | `git push --force`, borrar una carpeta, enviar un correo a clientes | Permisos, hooks, modo plan, Git, borradores en lugar de envíos |
| **Sesgos** | Respuestas que reflejan prejuicios de los datos de entrenamiento | Filtrar CV con criterios discriminatorios | No delegar decisiones sobre personas, revisar con diversidad de casos |
| **Propiedad intelectual** | Contenido que reproduce obras protegidas o con licencia incompatible | Código copiado de un proyecto con licencia restrictiva | Revisar licencias, herramientas de detección, políticas de empresa |
| **Dependencia y pérdida de habilidades** | Dejar de entender lo que se entrega | Aprobar cambios sin leerlos | Entender antes de aceptar, pedir explicaciones, practicar sin IA |
| **Coste descontrolado** | Consumo de tokens o de límites sin control | Un bucle de agentes toda la noche | Límites, modelos adecuados, monitorizar `/usage` |

### La «tríada letal» de los agentes

Un agente es especialmente peligroso cuando **combina** estas tres cosas:

1. Acceso a **datos privados** (tus archivos, correos, bases de datos).
2. Exposición a **contenido no confiable** (webs, correos de terceros, issues públicos).
3. Capacidad de **comunicarse con el exterior** (enviar correos, hacer peticiones web, publicar).

Con las tres, una inyección de instrucciones puede convertirse en una fuga de datos. **Rompe al menos una de las tres** en cada diseño.

---

## 2. Marco legal (lo básico, sin ser abogados)

> Esto es una orientación general, no asesoramiento legal. Consulta siempre con el área legal o de protección de datos de tu organización.

### Protección de datos (RGPD)

- Si envías **datos personales** a una herramienta de IA, eso es un tratamiento de datos: necesita base legal, información a los afectados y, si el proveedor los procesa, un contrato de encargado del tratamiento.
- Los **planes empresariales** (Team, Enterprise, API) suelen incluir acuerdos de tratamiento de datos y no usan tus datos para entrenar. Los **planes personales** tienen condiciones distintas: revísalas.
- **Minimiza:** anonimiza o usa datos ficticios siempre que puedas (como hemos hecho en todo el curso).

### Reglamento Europeo de Inteligencia Artificial (AI Act)

El Reglamento (UE) 2024/1689 es la primera ley integral de IA del mundo. Clasifica los sistemas por **nivel de riesgo**:

| Nivel | Ejemplos | Qué implica |
|---|---|---|
| **Inaceptable** (prohibido) | Puntuación social, manipulación que cause daño, reconocimiento de emociones en el trabajo (con excepciones) | Prohibido desde febrero de 2025 |
| **Alto riesgo** | IA en selección de personal, crédito, educación, infraestructuras críticas | Requisitos estrictos: gestión de riesgos, datos de calidad, supervisión humana, documentación |
| **Riesgo de transparencia** | Chatbots, contenido generado (deepfakes) | Informar de que se interactúa con una IA; marcar el contenido generado |
| **Riesgo mínimo** | Filtros de spam, la mayoría de usos de productividad | Sin obligaciones específicas |

Además, los **modelos de propósito general** (como los LLM) tienen obligaciones propias para sus proveedores desde agosto de 2025.

Las obligaciones entran en vigor **de forma escalonada entre 2025 y 2027**, y en 2025 la Comisión Europea propuso retrasar parte de las de alto riesgo: comprueba el calendario vigente. En España, la supervisión corresponde a la **AESIA** (Agencia Española de Supervisión de la Inteligencia Artificial).

Un detalle que te afecta directamente: el artículo 4 obliga a las organizaciones que usan IA a garantizar un **nivel suficiente de alfabetización en IA** de su personal. Este curso es exactamente eso.

### Propiedad intelectual

- La protección por derechos de autor de contenido generado íntegramente por IA es **dudosa** en muchas jurisdicciones; la aportación humana creativa importa.
- Los proveedores principales ofrecen compromisos de defensa frente a reclamaciones de copyright en sus planes comerciales: revisa las condiciones.
- En código, vigila la **compatibilidad de licencias** de lo que se incorpore.

---

## 3. Buenas prácticas en una empresa

### Para las personas

1. **Usa solo herramientas aprobadas** por tu organización para datos de trabajo.
2. **Nunca** pegues contraseñas, claves, datos personales de clientes o información confidencial en herramientas no aprobadas.
3. **Eres responsable** de lo que entregas, lo haya escrito quien lo haya escrito.
4. **Verifica** proporcionalmente al impacto: un correo interno no es un informe para un cliente ni un cambio en producción.
5. **Sé transparente** sobre el uso de IA cuando importe (documentos oficiales, trabajos evaluables, comunicación con clientes).
6. **Lee** lo que apruebas en los agentes.

### Para los equipos que trabajan con agentes de código

| Práctica | Cómo |
|---|---|
| Configuración compartida | `CLAUDE.md`, `.claude/settings.json`, skills y `.mcp.json` en el repositorio |
| Permisos por defecto seguros | Reglas `deny` para secretos; `ask` para `git push` y despliegues |
| Revisión obligatoria | Todo cambio hecho con IA pasa por revisión de código (humana, apoyada por subagentes) |
| Tests como red de seguridad | Sin tests, no hay forma fiable de que el agente verifique su trabajo |
| Entornos aislados para autonomía alta | Contenedores, máquinas virtuales o sandbox para modos sin permisos |
| Trazabilidad | Commits pequeños y descriptivos; registro de lo que hacen los agentes automatizados |
| Formación | Alfabetización en IA para todos (y obligatoria según el AI Act) |

### Una política de uso de IA en una página

Si tu empresa no tiene política, propón una con estos puntos: herramientas aprobadas y para qué datos; datos prohibidos; responsabilidad y verificación; transparencia; seguridad (secretos, permisos, agentes); propiedad intelectual; a quién preguntar. En los ejercicios de hoy redactarás una con ayuda de Claude.

---

## 4. Panorama y tendencias (diciembre de 2026)

Lo que hemos visto en el curso es el presente. Estas son las direcciones en las que se mueve el sector:

1. **De asistentes a agentes autónomos.** Agentes que trabajan horas o días en segundo plano, en la nube, y entregan resultados (pull requests, informes, análisis). El papel humano pasa a ser definir objetivos, revisar y decidir.
2. **Multiagente y orquestación.** Equipos de agentes especializados coordinados, con herramientas para gestionarlos como si fueran un equipo.
3. **Estándares abiertos.** MCP para herramientas, skills como formato portable, AGENTS.md para instrucciones de proyecto. Lo que aprendes con una herramienta sirve en otras.
4. **IA que usa el ordenador y el navegador.** Agentes que operan aplicaciones y webs como una persona.
5. **Modelos más capaces, rápidos y baratos.** Cada generación hace viable lo que antes era caro; los modelos pequeños hacen hoy lo que hacían los grandes hace un año.
6. **IA en todas las herramientas.** Hojas de cálculo, presentaciones, navegadores, IDE, gestores de tareas… La IA deja de ser «una aplicación» para ser una capa de todo.
7. **Regulación y gobernanza.** AI Act, políticas internas, auditoría de agentes.
8. **Nuevos perfiles.** Quien sabe **definir problemas, diseñar flujos con IA y verificar resultados** es cada vez más valioso, programe o no. Ese es el perfil que has empezado a construir esta semana.

---

## 5. Cómo seguir aprendiendo

- **Practica cada día** con tareas reales: la habilidad se construye usando.
- **Construye tu kit:** CLAUDE.md de usuario, skills personales, plugins. Mejóralo cada semana.
- **Lee la documentación oficial:** `code.claude.com/docs`, `docs.claude.com`, `modelcontextprotocol.io`.
- **Anthropic Academy** (`anthropic.com/learn`): cursos gratuitos sobre Claude, la API, MCP y Claude Code.
- **Blog de ingeniería de Anthropic:** artículos sobre agentes, contexto y buenas prácticas.
- **Comunidades:** repositorios de skills y plugins, foros y comunidades de usuarios de Claude Code.
- **Enseña lo que sabes:** explicar a un compañero es la mejor forma de consolidar.

---

## 6. El proyecto final

El enunciado completo está en [`enunciado.md`](enunciado.md), las ideas en [`ideas-proyectos.md`](ideas-proyectos.md) y un ejemplo resuelto en [`ejemplo-resuelto/`](ejemplo-resuelto/).

En resumen: construye **algo útil para ti o tu equipo** que combine al menos **tres** de las piezas del curso (prompt evaluado, Artifact, Project, CLAUDE.md, skill, subagente, hook, MCP, automatización headless) y preséntalo en **5 minutos**.

---

## Resumen del día

- Riesgos: alucinación, **prompt injection**, fuga de datos, secretos, código inseguro, acciones irreversibles, sesgos, propiedad intelectual, dependencia, coste.
- **Tríada letal:** datos privados + contenido no confiable + comunicación externa. Rompe al menos una.
- **RGPD** (minimiza datos), **AI Act** (riesgos, transparencia, alfabetización), **propiedad intelectual**.
- Buenas prácticas: herramientas aprobadas, responsabilidad, verificación proporcional, transparencia, configuración segura compartida.
- Tendencias: agentes autónomos, multiagente, estándares abiertos, IA en todas las herramientas, nuevos perfiles.

## Autoevaluación

1. ¿Cuáles son los tres elementos de la «tríada letal»? Pon un ejemplo de agente que los tenga.
2. ¿En qué nivel de riesgo del AI Act estaría un chatbot de atención al cliente? ¿Y un sistema que filtra CV automáticamente?
3. Un compañero sube a GitHub un `.mcp.json` con una clave de API dentro. ¿Qué riesgo hay y qué debería hacer?
4. ¿Qué obligación del AI Act tiene que ver directamente con este curso?

<details>
<summary>Respuestas</summary>

1. Acceso a datos privados, exposición a contenido no confiable y capacidad de comunicarse con el exterior. Ejemplo: un agente que lee tus correos (privados y con contenido de terceros) y puede enviar correos.
2. El chatbot: riesgo de transparencia (debe informar de que es una IA). El filtrado de CV: alto riesgo (empleo).
3. La clave queda expuesta a cualquiera con acceso al repositorio (y en el historial de Git aunque se borre). Debe **revocarla y generar una nueva** inmediatamente, sacarla del archivo (usar variables de entorno) y revisar si se ha usado.
4. El artículo 4: alfabetización en IA del personal de las organizaciones que usan sistemas de IA.

</details>

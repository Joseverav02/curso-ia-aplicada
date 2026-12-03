# IA Generativa Aplicada: de usuario a constructor

Curso práctico de **7 días × 4 horas (28 h)** para perfiles técnicos que no programan (QA manual, soporte, analistas, product…). El objetivo no es convertir a nadie en programador, sino que cada alumno salga sabiendo **usar, combinar y construir** con herramientas de IA generativa: chat avanzado, Claude Code, skills, subagentes, hooks, MCP, agentes y automatizaciones.

> Contexto técnico del curso: Windows 11, cuenta **Claude Pro** por alumno (incluye Claude Code), ejemplos del mundo del **desarrollo de software**.
> Material revisado a fecha **diciembre de 2026**. Las herramientas de IA cambian cada pocas semanas: si un comando o una opción no coincide con lo que ves en pantalla, la documentación oficial manda.

---

## Resultados de aprendizaje

Al terminar el curso, el alumno será capaz de:

1. Explicar con sus palabras cómo funciona un LLM (tokens, contexto, probabilidad, alucinaciones) y qué implica eso para usarlo bien.
2. Escribir prompts estructurados y reutilizables, y evaluarlos con casos de prueba.
3. Usar Claude.ai a nivel avanzado: Projects, Artifacts, búsqueda, archivos, conectores y skills.
4. Trabajar con **Claude Code** en Windows para crear, entender y modificar software sin escribir el código a mano.
5. Personalizar Claude Code con **CLAUDE.md, skills, subagentes, hooks y permisos**, y empaquetarlo como plugin.
6. Conectar la IA con el mundo exterior mediante **MCP** (navegador, documentación, servicios) y crear un servidor MCP propio.
7. Diseñar **agentes y flujos automatizados** (modo headless, scripts, tareas programadas) aplicando patrones conocidos.
8. Identificar los riesgos (prompt injection, fuga de datos, licencias, sesgos) y aplicar buenas prácticas.
9. Construir y presentar un **proyecto final** que combine todo lo anterior.

## Temario

| Día | Tema | Lo que se construye |
|---|---|---|
| [1](dia-01-fundamentos/) | **Fundamentos de IA generativa y Claude.ai a fondo** | Una mini app interactiva con Artifacts y un Project con conocimiento propio |
| [2](dia-02-prompting/) | **Prompt engineering y context engineering** | Una biblioteca de prompts evaluada con casos de prueba |
| [3](dia-03-claude-code/) | **Claude Code I: tu primer agente de programación** | Arreglar y ampliar una app web real (TaskFlow) y crear otra desde cero |
| [4](dia-04-personalizar/) | **Claude Code II: memoria, skills, subagentes y hooks** | Un kit personal de skills, un subagente revisor, hooks y un plugin |
| [5](dia-05-mcp/) | **MCP: conectar la IA con todo** | Navegación web automatizada y un servidor MCP propio |
| [6](dia-06-agentes/) | **Agentes y automatización** | Un pipeline headless, un sistema multiagente y una tarea programada |
| [7](dia-07-proyecto-final/) | **IA responsable, panorama y proyecto final** | Proyecto final y demo ante la clase |

## Estructura del repositorio

```
curso-ia-aplicada/
├── README.md                  ← este archivo
├── 00-preparacion/            ← instalación en Windows y checklist previa
├── dia-01-fundamentos/
│   ├── teoria.md              ← material de estudio
│   ├── ejercicios.md          ← enunciados para clase
│   └── datos/                 ← archivos que usan los ejercicios
├── dia-02-prompting/
├── dia-03-claude-code/
│   └── taskflow/              ← proyecto de partida con bugs intencionados
├── dia-04-personalizar/
│   └── ejemplos/              ← skills, subagentes, hooks y plugin de ejemplo
├── dia-05-mcp/
│   └── ejemplos/              ← servidor MCP propio de ejemplo
├── dia-06-agentes/
│   ├── datos/                 ← tickets, logs y release notes para automatizar
│   └── ejemplos/              ← scripts headless y subagentes
├── dia-07-proyecto-final/     ← enunciado, ideas y ejemplo resuelto
├── material-apoyo/            ← glosario, chuleta, banco de prompts, recursos
└── diapositivas/              ← dia-01.pdf … dia-07.pdf
```

## Cómo usar este material

1. **Antes del día 1:** sigue [00-preparacion/instalacion-windows.md](00-preparacion/instalacion-windows.md) y ejecuta el script de verificación.
2. **Descarga el repositorio** en tu ordenador: botón verde **Code** → **Download ZIP**, o con Git:

   ```powershell
   git clone https://github.com/Joseverav02/curso-ia-aplicada.git
   ```

3. **Cada día:** lee `teoria.md` (antes o después de la clase), sigue las [diapositivas](diapositivas/) y trabaja `ejercicios.md` en clase.
4. **Los ejemplos resueltos** (carpetas `ejemplos/` y `ejemplo-resuelto/`) son para comparar **después** de intentarlo tú.

> La guía del profesor, las soluciones de los ejercicios y las presentaciones editables no forman parte de este repositorio.

## Requisitos

| Requisito | Por qué |
|---|---|
| Windows 10 1809+ o Windows 11, 8 GB de RAM recomendados | Claude Code funciona de forma nativa en Windows |
| Cuenta **Claude Pro** (o superior) | El plan gratuito no incluye Claude Code |
| Git for Windows | Control de versiones y Git Bash, que Claude Code usa para ejecutar comandos |
| Node.js LTS (22 o superior) | Lo necesitan los servidores MCP (día 5) y los tests del proyecto TaskFlow |
| Visual Studio Code | Editor para ver lo que hace Claude Code |
| Navegador Chrome o Edge | Demos web, Claude in Chrome |
| Cuenta de GitHub (gratuita) | Opcional, para el día 5 y el proyecto final |

**No hace falta saber programar.** Sí ayuda estar cómodo con el ordenador, las carpetas y la idea de «archivo de texto».

## Qué se ha verificado

Todo lo ejecutable se ha probado en Windows 11 (PowerShell 5.1, Node 22, Claude Code 2.1) durante la preparación:

| Pieza | Comprobación |
|---|---|
| `00-preparacion/verificar-entorno.ps1` | Ejecutado: detecta Git, Node, VS Code, Claude Code, Git Bash y conectividad |
| TaskFlow (día 3) | 8 tests pasan y 3 fallan por los bugs intencionados; una vez arreglados todos, pasan los tests nuevos y los existentes |
| Hooks del día 4 | Probados con el JSON de entrada: bloquean (código 2) y dejan pasar lo seguro (código 0) |
| Skill `/explica-cambios` | Ejecutada con Claude Code sobre un cambio real |
| Plugin `kit-curso` | Validado con `claude plugin validate` |
| Servidor MCP `mcp-utilidades` (día 5) | Probado con un cliente MCP y conectado a Claude Code |
| Scripts del día 6 | `clasificar-tickets.ps1` (12/12 tickets) e `informe-log.ps1` (cifras correctas) ejecutados de principio a fin |
| `/informe-guardia` (día 6) | Ejecutado: lanza los subagentes en paralelo y encuentra las 3 correlaciones |
| Ejemplo del proyecto final | Ejecutado: genera y verifica las dos actas (salida en `salida-de-ejemplo/`) |
| Diapositivas | Revisadas una a una y comprobadas automáticamente (sin texto desbordado) |

## Filosofía del curso

1. **Hacer antes que escuchar.** Al menos la mitad de cada sesión es práctica.
2. **Entender lo justo para usarlo bien.** Nada de matemáticas; sí modelos mentales correctos.
3. **El alumno dirige, la IA ejecuta.** Se aprende a pedir, revisar y decidir, no a copiar y pegar.
4. **Verificar siempre.** La IA se equivoca con total seguridad; el criterio humano es la habilidad clave.
5. **Las herramientas cambian, los conceptos no.** Se enseñan conceptos transferibles (contexto, herramientas, bucle agéntico, MCP) usando Claude como ejemplo principal.

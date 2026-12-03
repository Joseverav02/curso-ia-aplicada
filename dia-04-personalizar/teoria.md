# Día 4 — Claude Code II: memoria, skills, subagentes y hooks

> **Objetivos del día**
> - Dar a Claude **memoria del proyecto** con `CLAUDE.md`.
> - Crear **skills**: comandos y procedimientos reutilizables que Claude usa cuando los necesita.
> - Crear **subagentes**: especialistas con su propio contexto y sus propias herramientas.
> - Usar **hooks** para que ciertas cosas pasen **siempre**, de forma automática y determinista.
> - Configurar **permisos** y empaquetar todo en un **plugin** para compartirlo.

---

## 1. El problema: Claude empieza cada sesión «sin recuerdos»

Cada sesión nueva de Claude Code empieza con el contexto vacío. Ayer le explicaste que los tests se ejecutan con `npm test`, que los mensajes de commit van en español y que no toque la carpeta `legacy/`… y hoy no lo sabe.

Hoy aprendemos las piezas para que Claude Code **trabaje a tu manera** sin que tengas que repetirlo:

| Pieza | Qué es | Analogía |
|---|---|---|
| **CLAUDE.md** | Instrucciones que se cargan siempre al empezar | El manual de bienvenida del equipo |
| **Skill** | Un procedimiento que se carga solo cuando hace falta | Un procedimiento operativo en un cajón: lo sacas cuando toca |
| **Subagente** | Un asistente especializado con su propio contexto | Un compañero experto al que delegas una tarea |
| **Hook** | Un script que se ejecuta automáticamente en un momento concreto | Una regla automática: «cada vez que pase X, haz Y» |
| **Permisos** | Qué puede hacer Claude sin preguntar y qué nunca | Las llaves que le das |
| **Plugin** | Un paquete con todo lo anterior para compartir | Un kit de herramientas instalable |

### Qué ocupa el contexto al empezar una sesión

```
┌───────────────────────────────────────────────────────┐
│ Instrucciones del sistema de Claude Code               │
│ Definiciones de herramientas (incluidas las de MCP)    │
│ CLAUDE.md (completo)                          ← día 4 │
│ Nombre + descripción de cada skill (solo eso) ← día 4 │
│ Nombre + descripción de cada subagente        ← día 4 │
├───────────────────────────────────────────────────────┤
│ Tu conversación…                                       │
└───────────────────────────────────────────────────────┘
```

Fíjate: el CLAUDE.md entra **entero**, pero de las skills solo entra **una línea**. Esa diferencia es la clave de todo el día. Compruébalo tú con `/context`.

---

## 2. CLAUDE.md: la memoria del proyecto

`CLAUDE.md` es un archivo Markdown que Claude Code lee **automáticamente al empezar** cada sesión. Es el sitio para lo que Claude debe saber **siempre** en ese proyecto.

### Dónde se puede poner

| Ámbito | Ruta | Para |
|---|---|---|
| **Usuario** | `%USERPROFILE%\.claude\CLAUDE.md` | Tus preferencias en todos los proyectos («respóndeme en español») |
| **Proyecto** | `CLAUDE.md` (o `.claude\CLAUDE.md`) en la raíz del proyecto | Lo que todo el equipo comparte. Se sube a Git |
| **Local** | `CLAUDE.local.md` en la raíz | Tus notas personales del proyecto. **No** se sube a Git |
| **Subcarpetas** | `CLAUDE.md` dentro de una subcarpeta | Se carga cuando Claude trabaja en esa carpeta |

Si hay varios, **se suman** todos (no se sustituyen).

### Cómo crearlo

- **`/init`**: Claude analiza el proyecto y escribe un CLAUDE.md inicial. Si ya existe, propone mejoras.
- **`/memory`**: abre los archivos de memoria para editarlos.
- O simplemente pídelo: «Añade al CLAUDE.md que los tests se ejecutan con `npm test`».

### Qué poner (y qué no)

✅ **Sí:**

- Comandos importantes: cómo ejecutar, probar, compilar.
- Estructura del proyecto en pocas líneas.
- Convenciones: idioma, estilo, nombres.
- Reglas de trabajo: «ejecuta los tests antes de dar algo por terminado», «no modifiques los tests sin preguntar».
- Trampas conocidas («la API de pruebas tarda 30 s en arrancar»).

❌ **No:**

- Lo que Claude puede descubrir solo leyendo el código.
- Documentación larga (mejor en archivos aparte o en skills).
- Secretos, contraseñas o claves.
- Instrucciones vagas («escribe buen código»).

**Mantenlo corto: menos de 200 líneas.** Todo lo que pongas ocupa contexto en *cada* sesión. Revísalo de vez en cuando: si Claude ya hace algo bien sin la instrucción, bórrala.

### Ejemplo

```markdown
# TaskFlow

Gestor de tareas web en HTML/CSS/JS sin dependencias ni servidor.

## Comandos
- Tests: `npm test` (usa node --test). Ejecútalos SIEMPRE antes de dar una tarea por terminada.
- Abrir la app: `start index.html`

## Estructura
- `tasks.js`: lógica pura (sin acceso al DOM). Toda la lógica nueva va aquí y con tests.
- `app.js`: interfaz. Solo pinta y escucha eventos.
- `tests/`: tests de `tasks.js`.

## Normas
- Sin dependencias externas ni herramientas de compilación.
- Textos de la interfaz y mensajes de commit en español.
- Nunca uses innerHTML con texto que escribe el usuario (riesgo de XSS): usa textContent.
- No modifiques los tests existentes sin preguntarme.
```

### Más allá: importaciones, reglas y memoria automática

- **Importar** otros archivos: escribe `@docs/arquitectura.md` dentro del CLAUDE.md y su contenido se incluye.
- **Reglas por carpeta:** archivos `.md` en `.claude/rules/`. Con un bloque `paths:` en la cabecera, solo se cargan al trabajar con esos archivos (por ejemplo, reglas de la API solo cuando se toca `src/api/**`).
- **`AGENTS.md`:** formato compartido por varias herramientas de IA. Si un proyecto ya tiene `AGENTS.md`, puedes importarlo desde tu CLAUDE.md con `@AGENTS.md`.
- **Memoria automática:** Claude Code también guarda por su cuenta notas que aprende mientras trabaja (en `%USERPROFILE%\.claude\projects\...\memory\`). Se gestiona con `/memory`.

---

## 3. Skills: enseñar procedimientos a Claude

Una **skill** es una carpeta con un archivo `SKILL.md` que enseña a Claude a hacer una tarea concreta. Puede incluir además plantillas, ejemplos y scripts.

### La idea clave: divulgación progresiva

```
Nivel 1 — Siempre en contexto:   nombre + descripción   (≈ una línea)
Nivel 2 — Al usarla:             el cuerpo de SKILL.md  (las instrucciones)
Nivel 3 — Si hace falta:         archivos de apoyo      (plantillas, scripts, ejemplos)
```

Gracias a esto puedes tener **decenas de skills** instaladas sin llenar el contexto: Claude solo «abre el cajón» que necesita.

### Dónde viven

| Ámbito | Ruta |
|---|---|
| Personal (todos tus proyectos) | `%USERPROFILE%\.claude\skills\<nombre>\SKILL.md` |
| Proyecto (se comparte con Git) | `.claude\skills\<nombre>\SKILL.md` |
| Plugin | `<plugin>\skills\<nombre>\SKILL.md` |

### Anatomía de una skill

```
.claude/skills/
└── notas-version/
    ├── SKILL.md            ← obligatorio
    ├── plantilla.md        ← opcional: plantilla de salida
    └── ejemplos.md         ← opcional: ejemplos buenos
```

`SKILL.md`:

```markdown
---
name: notas-version
description: Genera notas de versión para usuarios a partir de los commits recientes. Úsala cuando el usuario pida notas de versión, un changelog o un resumen de lo publicado.
argument-hint: "[desde-que-commit-o-etiqueta]"
---

# Notas de versión

1. Obtén los commits desde $ARGUMENTS (si no se indica, los últimos 20) con `git log --oneline`.
2. Descarta los cambios internos que no nota el usuario (refactorizaciones, dependencias, tests).
3. Agrupa en: ✨ Novedades, 🐛 Correcciones, ⚡ Mejoras.
4. Redacta para usuarios no técnicos siguiendo la plantilla de [plantilla.md](plantilla.md).
5. Guarda el resultado en `NOTAS-VERSION.md`.
```

La cabecera entre `---` (el *frontmatter*) define la skill. Campos más útiles:

| Campo | Para qué |
|---|---|
| `name` | Nombre de la skill (por defecto, el de la carpeta). Es el comando: `/notas-version` |
| `description` | **El campo más importante.** Claude decide si usar la skill leyendo esto. Di **qué hace** y **cuándo usarla** |
| `argument-hint` | Pista de los argumentos que acepta, visible al escribir `/` |
| `disable-model-invocation` | `true` = solo se ejecuta si tú la llamas (útil para acciones con efectos, como desplegar) |
| `allowed-tools` | Herramientas que puede usar sin pedir permiso mientras la skill está activa |
| `model` | Forzar un modelo para esta skill |
| `context: fork` | Ejecutarla en un subagente aparte (no ensucia tu conversación) |

### Dos formas de usar una skill

1. **Tú la llamas:** escribe `/notas-version v1.2.0`. Lo que escribes después del nombre llega como `$ARGUMENTS` (o por posiciones: `$0`, `$1`…).
2. **Claude la elige sola:** si pides «prepárame el changelog de esta versión», Claude ve que la descripción encaja y la carga.

### Trucos útiles

- **Inyectar datos frescos:** una línea con `` !`git diff HEAD` `` en el cuerpo se ejecuta **antes** de que Claude lea la skill, y su salida se inserta en su lugar.
- **Referenciar archivos de la propia skill:** `${CLAUDE_SKILL_DIR}/plantilla.md`.
- **Mantener `SKILL.md` por debajo de 500 líneas;** lo extenso, en archivos de apoyo.
- **`/skills`** lista las skills disponibles; `/reload-skills` recarga si creaste una y no aparece.

### Escribir buenas descripciones

| ❌ Mala | ✅ Buena |
|---|---|
| «Ayuda con documentos» | «Crea informes de pruebas en formato Markdown con resumen, tabla de resultados y riesgos. Úsala cuando el usuario pida un informe de pruebas o de QA.» |
| «Skill de git» | «Resume los cambios sin confirmar y señala lo arriesgado. Úsala cuando el usuario pregunte qué ha cambiado, pida un mensaje de commit o quiera revisar su diff.» |

### Skills y comandos personalizados

Antes existían los «comandos personalizados» (`.claude/commands/nombre.md`). Siguen funcionando, pero **las skills los sustituyen**: hacen lo mismo y además admiten archivos de apoyo y uso automático. Para trabajo nuevo, usa skills.

### Skills fuera de Claude Code

Las skills son un **formato abierto**: el mismo `SKILL.md` funciona en Claude.ai (Configuración > Capacidades, subiendo la carpeta en un `.zip`), en la app de escritorio, en la API y en otras herramientas compatibles. Anthropic publica skills de ejemplo (crear Word, Excel, PowerPoint, PDF…) y una skill para **crear skills** (*skill-creator*).

---

## 4. Subagentes: especialistas con contexto propio

Un **subagente** es una instancia separada de Claude a la que la sesión principal **delega una tarea**. Trabaja con **su propio contexto**, sus **propias instrucciones** y, si quieres, **herramientas limitadas**, y al terminar devuelve **solo el resultado**.

### ¿Por qué usarlos?

1. **Contexto limpio.** Si un subagente lee 40 archivos para encontrar algo, esos 40 archivos no llenan tu conversación: solo vuelve la conclusión.
2. **Especialización.** Instrucciones muy concretas para un papel: revisor, tester, redactor…
3. **Seguridad.** Un revisor puede tener solo herramientas de lectura: es imposible que modifique nada.
4. **Paralelismo.** Varios subagentes pueden trabajar a la vez en partes independientes.

### Subagentes integrados

Claude Code ya trae algunos y los usa solo: **Explore** (búsqueda rápida en el código, solo lectura), **Plan** (investiga para planificar en modo plan) y **general-purpose** (uso general).

### Crear el tuyo

Un archivo Markdown en `.claude/agents/` (proyecto) o en `%USERPROFILE%\.claude\agents\` (personal):

```markdown
---
name: revisor
description: Revisor de código exigente. Úsalo después de cualquier cambio de código para revisar calidad, errores y seguridad antes de hacer commit.
tools: Read, Grep, Glob
model: sonnet
color: purple
---

Eres un revisor de código senior, exigente pero constructivo.

Cuando te invoquen:
1. Identifica los archivos modificados (pídelos si no te los dan).
2. Revisa: errores de lógica, casos límite, seguridad (XSS, datos del usuario),
   accesibilidad, legibilidad y que haya tests.
3. Devuelve una lista priorizada: 🔴 Crítico, 🟠 Importante, 🟡 Sugerencia.
   Para cada punto: archivo, línea, problema y propuesta concreta.
4. No modifiques nada: solo informa.
```

Campos útiles: `name` y `description` (obligatorios), `tools` (lista de herramientas permitidas; si lo omites, hereda todas), `model` (`haiku`, `sonnet`, `opus`, `fable` o `inherit`), `color`, `permissionMode`, `skills` (skills que debe cargar), `isolation: worktree` (trabajar en una copia aislada del repositorio).

### Cómo se usan

- **Automáticamente:** Claude delega cuando la tarea encaja con la `description`. Frases como «úsalo después de cualquier cambio» o «úsalo de forma proactiva» lo animan a delegar.
- **Explícitamente:** «Usa el subagente revisor para revisar los cambios de hoy».
- La forma más sencilla de crearlos: **pídeselo a Claude** («crea un subagente para…») y luego revisa el archivo.

### ¿Skill o subagente?

| Usa una **skill** cuando… | Usa un **subagente** cuando… |
|---|---|
| Quieres enseñar **cómo** hacer algo | Quieres delegar **quién** lo hace |
| El resultado debe quedar en tu conversación | Solo te interesa la conclusión |
| Necesitas plantillas o scripts | Necesitas limitar herramientas o aislar el contexto |
| Ej.: «cómo escribimos notas de versión» | Ej.: «un revisor que no puede editar» |

Se combinan: un subagente puede cargar skills, y una skill con `context: fork` se ejecuta en un subagente.

---

## 5. Hooks: reglas que se cumplen siempre

Las instrucciones del CLAUDE.md son **sugerencias**: Claude casi siempre las sigue, pero no hay garantía. Un **hook** es un **script que se ejecuta automáticamente** en un momento concreto del ciclo de Claude Code. **Siempre.** Es código, no una petición.

### Eventos principales

| Evento | Cuándo se dispara | Ejemplo de uso |
|---|---|---|
| `SessionStart` | Al empezar o retomar una sesión | Cargar contexto (tareas del día, rama actual) |
| `UserPromptSubmit` | Al enviar tú un mensaje | Añadir contexto o bloquear mensajes con datos sensibles |
| `PreToolUse` | **Antes** de usar una herramienta | **Bloquear** comandos peligrosos |
| `PostToolUse` | **Después** de usar una herramienta | Formatear el código editado, registrar cambios |
| `Notification` | Cuando Claude necesita tu atención (pide permiso, espera) | Sonido o notificación de escritorio |
| `Stop` | Cuando Claude termina de responder | Avisar de que ha terminado, comprobar que pasan los tests |
| `SubagentStop` | Cuando termina un subagente | Registrar resultados |
| `PreCompact` | Antes de compactar el contexto | Guardar una copia de la conversación |
| `SessionEnd` | Al cerrar la sesión | Limpieza, resumen |

### Dónde se configuran

En los archivos de configuración (`settings.json`):

| Archivo | Ámbito |
|---|---|
| `%USERPROFILE%\.claude\settings.json` | Todos tus proyectos |
| `.claude\settings.json` | El proyecto (se comparte con Git) |
| `.claude\settings.local.json` | El proyecto, solo para ti |

### Estructura

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell",
        "hooks": [
          {
            "type": "command",
            "command": "powershell.exe",
            "args": ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File",
                     "${CLAUDE_PROJECT_DIR}/.claude/hooks/bloquear-peligrosos.ps1"]
          }
        ]
      }
    ]
  }
}
```

- **`matcher`**: a qué herramientas se aplica (`Edit|Write`, `Bash`, `*` para todas). Las herramientas de MCP se llaman `mcp__<servidor>__<herramienta>`.
- **`command` + `args`**: qué ejecutar. En Windows usamos PowerShell.
- `${CLAUDE_PROJECT_DIR}`: la carpeta raíz del proyecto.

### Cómo se comunica un hook con Claude Code

- **Entrada:** el hook recibe por la entrada estándar un **JSON** con la información del evento: `hook_event_name`, `tool_name`, `tool_input` (por ejemplo, el comando que se va a ejecutar o el archivo que se va a editar), `cwd`, etc.
- **Salida (código de salida):**
  - `0` → todo bien, continúa.
  - `2` → **bloquea** la acción. Lo que el script escriba en la salida de error (stderr) se le muestra a Claude como motivo, para que corrija su rumbo.
  - Otro código → error no bloqueante (se avisa y continúa).
- Para un control más fino, el hook puede devolver un JSON (por ejemplo, en `PreToolUse`, `"permissionDecision": "deny"` con un motivo).

### Ejemplo: bloquear comandos peligrosos (PowerShell)

```powershell
# .claude/hooks/bloquear-peligrosos.ps1
$entrada = [Console]::In.ReadToEnd() | ConvertFrom-Json
$comando = $entrada.tool_input.command

$peligrosos = @('rm -rf', 'Remove-Item -Recurse', 'git push --force', 'git reset --hard', 'Format-Volume')
foreach ($p in $peligrosos) {
    if ($comando -like "*$p*") {
        [Console]::Error.WriteLine("Bloqueado por política del proyecto: '$p' no está permitido. Pide confirmación al usuario y propón una alternativa segura.")
        exit 2
    }
}
exit 0
```

### Gestionar hooks

- **`/hooks`** muestra los hooks configurados.
- Los cambios en los archivos de configuración se recargan solos.
- **Seguridad:** un hook ejecuta código con tus permisos. Revisa siempre los hooks de proyectos o plugins que no sean tuyos.

---

## 6. Permisos en settings.json

Además de aprobar en el momento, puedes dejar reglas fijas:

```json
{
  "permissions": {
    "allow": [
      "Bash(npm test)",
      "Bash(npm run *)",
      "Bash(git status)",
      "Bash(git diff *)"
    ],
    "ask": [
      "Bash(git push *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secretos/**)"
    ]
  }
}
```

- **`allow`**: sin preguntar. **`ask`**: pregunta siempre. **`deny`**: prohibido.
- Sintaxis: `Herramienta` o `Herramienta(patrón)`. Ejemplos: `Bash(npm run test *)`, `Edit(src/**)`, `Read(./.env)`, `mcp__github__create_issue`.
- **`/permissions`** muestra y edita las reglas activas.
- Las reglas `deny` protegen incluso si apruebas algo por error: úsalas para secretos.

---

## 7. Plugins: empaquetar y compartir

Un **plugin** es una carpeta que agrupa skills, subagentes, hooks y servidores MCP para **instalarlos de una vez**. Es la forma de compartir tu configuración con el equipo o con el mundo.

```
mi-kit/
├── .claude-plugin/
│   └── plugin.json          ← nombre, versión, descripción
├── skills/
│   └── notas-version/SKILL.md
├── agents/
│   └── revisor.md
├── hooks/
│   └── hooks.json
└── .mcp.json                ← servidores MCP (día 5)
```

`plugin.json` mínimo:

```json
{
  "name": "mi-kit",
  "version": "1.0.0",
  "description": "Mi kit de trabajo: notas de versión, revisor de código y hooks de seguridad"
}
```

- **Probar sin instalar:** `claude --plugin-dir .\mi-kit`. Las skills de un plugin se usan con su espacio de nombres: `/mi-kit:notas-version`.
- **Marketplaces:** catálogos de plugins (un repositorio con `.claude-plugin/marketplace.json`). Claude Code incluye el **marketplace oficial de Anthropic**.
- **`/plugin`** abre el gestor para buscar, instalar, activar y desactivar plugins.
- **Seguridad:** un plugin se ejecuta con tus permisos. Instala solo plugins de fuentes de confianza.

---

## 8. Otras personalizaciones

- **`/output-style`**: cambia el estilo de respuesta (por ejemplo, un estilo «explicativo» que enseña mientras trabaja: muy útil para aprender).
- **`/statusline`**: personaliza la línea de estado inferior (modelo, rama, contexto usado…).
- **`/config`**: tema, modo de permisos por defecto, modelo, etc.

---

## 9. Guía rápida: ¿qué uso?

| Necesito que… | Uso |
|---|---|
| Claude sepa siempre algo de este proyecto | **CLAUDE.md** |
| Claude sepa algo de mí en todos los proyectos | **CLAUDE.md de usuario** |
| Haya un procedimiento reutilizable (con o sin plantillas) | **Skill** |
| Pueda lanzar algo con `/comando` | **Skill** |
| Un especialista haga una tarea sin ensuciar mi conversación | **Subagente** |
| Algo pase **siempre**, sin excepción | **Hook** |
| Claude nunca lea o haga algo | **Permiso `deny`** (y/o hook) |
| Compartir todo lo anterior | **Plugin** |
| Conectar con un servicio externo | **MCP** (mañana) |

---

## Resumen del día

- **CLAUDE.md**: memoria siempre cargada. Corto, concreto, con comandos y normas.
- **Skills**: procedimientos con divulgación progresiva. La `description` decide cuándo se usan.
- **Subagentes**: especialistas con contexto aislado y herramientas limitadas.
- **Hooks**: scripts deterministas en eventos (`PreToolUse`, `PostToolUse`, `Stop`…). Código de salida `2` = bloquear.
- **Permisos**: `allow`, `ask`, `deny` en `settings.json`.
- **Plugins**: empaquetan todo para compartir.

## Para saber más

- Documentación: `code.claude.com/docs` → *Memory*, *Skills*, *Subagents*, *Hooks*, *Settings*, *Plugins*.
- Repositorio de skills de ejemplo de Anthropic: `github.com/anthropics/skills`.
- Marketplace oficial de plugins: `/plugin` dentro de Claude Code.

## Autoevaluación

1. ¿Por qué puedes tener 50 skills instaladas sin llenar el contexto, pero no un CLAUDE.md de 5.000 líneas?
2. ¿Qué campo de una skill es el más importante para que Claude la use automáticamente?
3. Quieres que un revisor de código no pueda modificar archivos **bajo ningún concepto**. ¿Cómo lo consigues?
4. Quieres que **nunca** se ejecute `git push --force`. ¿Lo pones en el CLAUDE.md o en un hook? ¿Por qué?
5. ¿Qué significa que un hook termine con código de salida 2?

<details>
<summary>Respuestas</summary>

1. Porque de las skills solo se carga el nombre y la descripción hasta que se usan (divulgación progresiva), mientras que el CLAUDE.md se carga entero en cada sesión.
2. La `description`: debe decir qué hace y cuándo usarla.
3. Con un subagente cuyo campo `tools` solo incluya herramientas de lectura (`Read, Grep, Glob`).
4. En un hook (y/o una regla `deny`): el CLAUDE.md es una instrucción que Claude normalmente sigue, pero un hook se ejecuta siempre y bloquea de forma determinista.
5. Que bloquea la acción; el texto de stderr se le pasa a Claude como motivo.

</details>

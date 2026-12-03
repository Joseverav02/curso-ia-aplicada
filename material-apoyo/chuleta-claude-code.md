# Chuleta de Claude Code (Windows)

> Imprímela o tenla a mano. Revisada en diciembre de 2026 (Claude Code 2.1).

## Arrancar

| Comando (PowerShell) | Qué hace |
|---|---|
| `claude` | Sesión interactiva en la carpeta actual |
| `claude "mensaje"` | Arranca con un primer mensaje |
| `claude --continue` | Retoma la última conversación de esta carpeta |
| `claude --resume` | Elige una conversación anterior |
| `claude --permission-mode plan` | Arranca en un modo concreto (`default`, `acceptEdits`, `plan`, `auto`) |
| `claude --model sonnet` | Arranca con un modelo concreto |
| `claude --plugin-dir .\mi-plugin` | Prueba un plugin sin instalarlo |
| `claude -p "mensaje"` | Modo headless: responde y termina |
| `claude doctor` | Diagnóstico de la instalación |
| `claude update` | Actualizar |

## Escribir

| Escribe | Para |
|---|---|
| `@archivo` | Referenciar un archivo (autocompleta) |
| `!comando` | Ejecutar un comando tú mismo (`! npm test`) |
| `/comando` | Comandos y skills |
| `Shift+Enter` · `Ctrl+J` | Nueva línea |
| `Ctrl+V` · `Alt+V` | Pegar una imagen |

## Atajos

| Atajo | Qué hace |
|---|---|
| `Esc` | Interrumpir a Claude |
| `Esc` `Esc` | Rebobinar (con la entrada vacía) |
| `Shift+Tab` | Cambiar modo de permisos |
| `Ctrl+R` | Buscar en el historial |
| `Ctrl+O` | Ver la transcripción detallada |
| `Ctrl+B` | Mandar a segundo plano un comando o agente |
| `Ctrl+T` | Ver la lista de tareas |
| `Alt+P` | Cambiar de modelo |
| `Alt+T` | Activar o desactivar el razonamiento extendido |
| `Ctrl+C` / `Ctrl+D` | Interrumpir / salir |
| `?` | Ayuda de atajos |

## Comandos dentro de la sesión

| Comando | Qué hace |
|---|---|
| `/help` | Ayuda |
| `/init` | Crear o mejorar el `CLAUDE.md` |
| `/memory` | Editar la memoria (`CLAUDE.md`) |
| `/clear` | Conversación nueva |
| `/compact [qué conservar]` | Resumir la conversación |
| `/context` | Ver el uso del contexto |
| `/usage` | Ver el consumo y los límites |
| `/model` | Cambiar de modelo |
| `/effort` | Ajustar cuánto piensa |
| `/plan [descripción]` | Entrar en modo plan |
| `/rewind` | Volver a un punto anterior |
| `/resume` | Retomar una conversación |
| `/diff` | Ver los cambios |
| `/permissions` | Ver y editar permisos |
| `/skills` · `/reload-skills` | Listar skills · recargarlas |
| `/agents` | Subagentes |
| `/hooks` | Ver hooks |
| `/mcp` | Servidores MCP |
| `/plugin` | Gestor de plugins |
| `/config` | Ajustes |
| `/status` | Estado y archivos de configuración cargados |
| `/output-style` | Estilo de respuesta |
| `/loop <intervalo> <tarea>` | Repetir una tarea periódicamente |
| `/schedule` | Rutinas en la nube |
| `/doctor` | Diagnóstico |
| `/exit` | Salir |

## Modos de permisos (`Shift+Tab`)

| Modo | Comportamiento |
|---|---|
| Manual (`default`) | Pregunta antes de editar y ejecutar |
| Aceptar ediciones (`acceptEdits`) | Edita sin preguntar |
| Plan (`plan`) | Solo investiga y propone; no cambia nada |
| Auto (`auto`) | Un clasificador decide qué necesita tu aprobación |

## Dónde va cada cosa

| Qué | Proyecto (se comparte con Git) | Personal (todos tus proyectos) |
|---|---|---|
| Memoria | `CLAUDE.md` · `.claude\rules\*.md` | `%USERPROFILE%\.claude\CLAUDE.md` |
| Memoria privada del proyecto | `CLAUDE.local.md` | — |
| Skills | `.claude\skills\<nombre>\SKILL.md` | `%USERPROFILE%\.claude\skills\<nombre>\SKILL.md` |
| Subagentes | `.claude\agents\<nombre>.md` | `%USERPROFILE%\.claude\agents\<nombre>.md` |
| Configuración, permisos y hooks | `.claude\settings.json` (y `settings.local.json` solo para ti) | `%USERPROFILE%\.claude\settings.json` |
| Servidores MCP | `.mcp.json` | `claude mcp add --scope user ...` |

## MCP

```powershell
claude mcp add <nombre> -- <comando> [args]                    # local (stdio)
claude mcp add --transport http <nombre> <url>                 # remoto
claude mcp add --scope project ...                             # para todo el equipo (.mcp.json)
claude mcp list · claude mcp get <nombre> · claude mcp remove <nombre>
```

## Headless

```powershell
claude -p "tarea"                                   # respuesta en texto
Get-Content datos.txt | claude -p "tarea"           # datos por la entrada estándar
claude -p "tarea" --output-format json              # JSON: result, session_id, total_cost_usd...
claude -p "tarea" --allowedTools "Read,Edit,Bash(npm test)"
claude -p "tarea" --permission-mode acceptEdits --model haiku
```

En Windows PowerShell 5.1, antes de canalizar texto con tildes:

```powershell
$utf8 = New-Object System.Text.UTF8Encoding $false; [Console]::OutputEncoding = $utf8; $OutputEncoding = $utf8
```

## El flujo de trabajo

**Explorar → Planificar → Implementar → Verificar → Confirmar (commit)**

Pide con: **qué** quieres · **dónde** (archivos) · **cómo comprobarlo** · **qué no tocar**.

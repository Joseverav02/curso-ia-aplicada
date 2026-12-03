# kit-curso

Plugin de ejemplo del curso «IA Generativa Aplicada» (día 4). Empaqueta en una sola carpeta las piezas que se construyen durante el día para poder reutilizarlas en cualquier proyecto.

## Qué incluye

| Pieza | Tipo | Qué hace |
|---|---|---|
| `/kit-curso:explica-cambios` | Skill | Explica en lenguaje sencillo los cambios sin confirmar y propone un mensaje de commit |
| `/kit-curso:notas-version` | Skill | Genera notas de versión para usuarios a partir de los commits, con plantilla |
| `revisor` | Subagente | Revisor de código de solo lectura con hallazgos priorizados |
| Bloqueo de comandos peligrosos | Hook `PreToolUse` | Impide `rm -rf`, `git reset --hard`, `git push --force`, etc. |
| Aviso sonoro | Hooks `Stop` y `Notification` | Suena cuando Claude termina o necesita tu atención |

## Requisitos

Windows con PowerShell (los hooks usan `powershell.exe`).

## Cómo probarlo

```powershell
claude --plugin-dir ruta\a\kit-curso
```

## Validarlo

```powershell
claude plugin validate ruta\a\kit-curso
```

# Asistente de reuniones (ejemplo de proyecto final)

> Ejemplo de referencia para el proyecto final del curso. Muestra el nivel esperado: un problema real, pocas piezas bien combinadas, verificación y riesgos.

## El problema

Después de cada reunión alguien tiene que convertir las notas (escritas deprisa, con abreviaturas) en un acta con decisiones y tareas. Se tarda entre 15 y 20 minutos por reunión, a menudo se hace tarde o no se hace, y las tareas sin responsable claro se pierden.

## La solución

```
notas/*.txt ──► /acta (skill) ──► actas/*.md ──► verificador-acta (subagente) ──► ¿correcta?
                    ▲                                                                │
                    └──────────────── corrige (máx. 2 rondas) ◄──────── no ──────────┘
```

| Pieza del curso | Cómo se usa |
|---|---|
| **Skill** (día 4) | `/acta`: reglas, pasos y plantilla del acta (`.claude/skills/acta/`) |
| **Subagente** (día 4) | `verificador-acta`: comprueba que el acta no inventa ni omite nada. Solo lectura |
| **Patrón evaluador-optimizador** (día 6) | La skill corrige el acta según el verificador, como máximo 2 rondas |
| **Automatización headless** (día 6) | `procesar-notas.ps1` genera las actas de todas las notas pendientes |
| **CLAUDE.md** y **permisos** (día 4) | Normas del proyecto; regla `deny` que impide modificar las notas originales |

## Cómo se usa

**Una reunión, de forma interactiva:**

```powershell
claude
```

```
/acta notas/2026-11-27-retro.txt
```

**Todas las pendientes, de una vez:**

```powershell
powershell -ExecutionPolicy Bypass -File .\procesar-notas.ps1
```

En [`salida-de-ejemplo/`](salida-de-ejemplo/) están las actas que generó el script con las dos notas de ejemplo (Claude Sonnet, diciembre de 2026), para comparar.

## Verificación

- El subagente verificador compara cada dato del acta con las notas (nada inventado, nada omitido, responsables y fechas correctos).
- Se revisaron a mano las dos actas de ejemplo contra las notas: decisiones, acciones y fechas.
- Casos difíciles incluidos a propósito en los datos de ejemplo: una acción sin responsable («alguien tiene que revisar las alertas»), fechas relativas («el miércoles que viene»), una duda sin resolver (¿la lista de espera manda SMS?) y una decisión negativa (no migrar a Node 24).

## Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| El acta inventa responsables o fechas | Regla «no inventes» en la skill + subagente verificador + «Sin asignar» / «(revisar)» |
| Se modifican o pierden las notas originales | Regla `deny` `Edit(./notas/**)` (las reglas `Edit` cubren todas las herramientas que modifican archivos) |
| Datos personales en las notas | Las notas de ejemplo son ficticias. En uso real: herramienta aprobada por la empresa y notas sin datos sensibles |
| Prompt injection en las notas | Bajo: las notas las escribe el propio equipo. El agente no tiene acceso a red ni a otros sistemas |
| La automatización hace algo inesperado | `--allowedTools` limitado a leer, escribir y delegar; sin comandos de terminal |

## Siguientes pasos

- Conector de calendario para obtener asistentes y fecha automáticamente.
- MCP de Jira o GitHub para crear las tareas (con aprobación humana).
- Enviar el acta por correo como **borrador**, nunca de forma automática.

# Día 6 — Agentes y automatización

> **Objetivos del día**
> - Saber qué es (y qué no es) un **agente**, y cuándo conviene usar uno.
> - Distinguir **workflows** de **agentes** y conocer los **5 patrones** más útiles.
> - Montar sistemas **multiagente** con subagentes de Claude Code.
> - Automatizar con **Claude Code en modo headless** (`claude -p`) y scripts de PowerShell.
> - Programar tareas que se ejecutan **solas**: Programador de tareas, `/loop`, tareas programadas y rutinas en la nube.
> - Conocer el camino para construir agentes propios: **Agent SDK**, API y herramientas no-code.
> - **Diseñar** un agente con método (Agent Canvas).

---

## 1. ¿Qué es un agente?

Llevas tres días usando uno: Claude Code. Formalicemos:

> Un **agente** es un sistema en el que un modelo de lenguaje **decide por sí mismo** qué pasos dar y qué **herramientas** usar, en **bucle**, para conseguir un **objetivo**, hasta que lo considera cumplido.

Sus componentes:

| Componente | Qué es | En Claude Code |
|---|---|---|
| **Modelo** | El «cerebro» que razona y decide | Claude (Sonnet, Opus…) |
| **Instrucciones** | Quién es, cómo debe trabajar | Prompt del sistema + CLAUDE.md + skills |
| **Herramientas** | Lo que puede hacer en el mundo | Leer, editar, ejecutar, MCP… |
| **Memoria / contexto** | Lo que sabe en cada momento | La conversación, archivos leídos, memoria |
| **Bucle** | Pensar → actuar → observar | El bucle agéntico (día 3) |
| **Criterio de parada** | Cuándo ha terminado | Tests en verde, tarea cumplida, límite de pasos |
| **Guardarraíles** | Lo que no puede hacer | Permisos, hooks, sandbox |

### Un espectro de autonomía

```
Prompt único  →  Cadena de prompts  →  Workflow con IA  →  Agente  →  Sistema multiagente
(día 2)          (día 2)               (hoy)               (días 3-5)  (hoy)
  menos autonomía, más control  ←─────────────────────→  más autonomía, menos predecible
```

**Regla de oro:** usa la **solución más simple que funcione**. Un agente es más flexible, pero también más lento, más caro y menos predecible que un script o un workflow. Muchos problemas «de agentes» se resuelven con un buen prompt o con un workflow de tres pasos.

---

## 2. Workflows frente a agentes

| | Workflow | Agente |
|---|---|---|
| ¿Quién decide los pasos? | **Tú**, de antemano (en código o en un diagrama) | **El modelo**, sobre la marcha |
| Predecible | Mucho | Menos |
| Coste | Controlado | Variable |
| Ideal para | Tareas bien definidas y repetitivas | Tareas abiertas en las que no sabes los pasos de antemano |
| Ejemplo | «Para cada ticket: clasificar → si es urgente, avisar» | «Investiga por qué falla el login y arréglalo» |

El script `clasificar-tickets.ps1` de hoy es un **workflow**: el bucle lo controla PowerShell y la IA solo resuelve un paso. Cuando le pides a Claude Code «arregla este bug», es un **agente**.

---

## 3. Los cinco patrones que debes conocer

Anthropic describió estos patrones en su guía *Building effective agents*. Son bloques de construcción: los combinarás.

### 3.1 Encadenamiento (*prompt chaining*)

```
Entrada → [Paso 1] → ¿OK? → [Paso 2] → [Paso 3] → Salida
```

Una tarea se divide en pasos fijos; cada uno usa la salida del anterior. Puedes poner **comprobaciones** entre pasos.
*Ejemplo:* commits → filtrar cambios visibles → redactar notas de versión → traducir al inglés.

### 3.2 Enrutamiento (*routing*)

```
            ┌→ [Especialista facturación]
Entrada → [Clasificador] → [Especialista técnico]
            └→ [Especialista comercial]
```

Un primer paso clasifica la entrada y la envía al flujo especializado adecuado.
*Ejemplo:* un ticket se clasifica y va al equipo correcto con una plantilla de respuesta distinta. (¡Es lo que hace `clasificar-tickets.ps1`!)

### 3.3 Paralelización

```
          ┌→ [Tarea A] ┐
Entrada → ├→ [Tarea B] ├→ [Combinar] → Salida
          └→ [Tarea C] ┘
```

Dos variantes:
- **Por secciones:** partes independientes a la vez (analizar el log y los tickets en paralelo).
- **Por votación:** la misma tarea varias veces y se combina el resultado (tres revisiones de seguridad independientes; si dos coinciden, es un hallazgo).

### 3.4 Orquestador y trabajadores

```
              ┌→ [Trabajador 1] ┐
[Orquestador] ├→ [Trabajador 2] ├→ [Orquestador combina] → Salida
  decide      └→ [Trabajador N] ┘
  las subtareas
```

Como la paralelización, pero **el orquestador decide sobre la marcha** cuántas subtareas hay y cuáles. Es como trabaja Claude Code cuando lanza varios subagentes.
*Ejemplo:* «Revisa todo el proyecto»: el orquestador decide revisar 5 módulos y lanza un trabajador por módulo.

### 3.5 Evaluador-optimizador

```
[Generador] → propuesta → [Evaluador] → ¿Aprobado? ── sí → Salida
     ↑                         │
     └──── comentarios ────────┘ no
```

Un modelo genera y otro evalúa con criterios claros; se itera hasta aprobar o hasta un máximo de rondas.
*Ejemplo:* redactor de respuestas a clientes + evaluador de calidad (ejercicio E6.4).

### 3.6 El agente autónomo

Cuando no puedes prever los pasos, das al modelo herramientas y un objetivo y le dejas trabajar en bucle. Necesita: **herramientas bien descritas**, una forma de **verificar** el progreso, **límites** (pasos, tiempo, coste) y **puntos de control humanos** para acciones con efectos.

---

## 4. Multiagente con Claude Code

Ya conoces los subagentes (día 4). Combinándolos con skills puedes montar los patrones anteriores **sin programar**:

- Una **skill orquestadora** describe el proceso: qué subagentes lanzar, en qué orden o en paralelo, cómo combinar.
- Cada **subagente** es un especialista con su propio contexto, herramientas y modelo.

En [`ejemplos/proyecto-agentes/`](ejemplos/proyecto-agentes/) tienes dos sistemas completos:

| Skill | Patrón | Subagentes |
|---|---|---|
| `/informe-guardia` | Orquestador + trabajadores en paralelo | `analista-log` + uno de propósito general para los tickets |
| `/responder-tickets` | Evaluador-optimizador | `redactor` ↔ `evaluador` (máx. 3 rondas) |

### Buenas prácticas multiagente

1. **Cada subagente, una responsabilidad.** Descripciones claras.
2. **Mínimas herramientas.** El evaluador solo lee; el analista no edita.
3. **Modelo adecuado a la tarea.** Haiku para contar y extraer; Sonnet para redactar y razonar; Opus o Fable para lo más difícil.
4. **Interfaces claras.** Define el formato de lo que devuelve cada subagente (como el `NOTA: / VEREDICTO:` del evaluador).
5. **Límites.** Máximo de rondas, de subagentes, de tiempo.
6. **Humano en el bucle** para acciones con efectos: los agentes del ejemplo generan **borradores**, no envían nada.

Otras capacidades de Claude Code relacionadas: ejecutar tareas **en segundo plano** (`Ctrl+B`, `/background`), trabajar en **copias aisladas** del repositorio (*worktrees*) para que varios agentes no se pisen, y repartir un cambio grande entre muchos subagentes (`/batch`).

---

## 5. Claude Code sin interfaz: el modo headless

Todo lo que haces en la sesión interactiva se puede hacer **desde un script**, sin intervención humana, con `claude -p` (*print*):

```powershell
claude -p "Explica qué hace este proyecto en 3 líneas"
```

Claude trabaja, imprime el resultado y termina. Eso lo convierte en una **pieza más** de cualquier automatización.

### Pasarle datos por la entrada estándar

```powershell
Get-Content .\datos\app.log | claude -p "Resume los errores de este log en 5 puntos"
git diff | claude -p "Revisa estos cambios y señala riesgos"
```

### Opciones clave

| Opción | Para qué |
|---|---|
| `--output-format text` | Solo el texto (por defecto) |
| `--output-format json` | JSON con la respuesta (`result`), el identificador de sesión y el coste estimado |
| `--output-format stream-json` | Mensajes en tiempo real, uno por línea |
| `--allowedTools "Read,Edit,Bash(npm test)"` | Herramientas permitidas sin preguntar (sin humano, nadie puede aprobar) |
| `--permission-mode acceptEdits` | Modo de permisos para esta ejecución |
| `--model haiku` | Modelo (Haiku es rápido y barato para tareas sencillas) |
| `--continue` / `--resume <id>` | Continuar una conversación anterior |
| `--json-schema '<esquema>'` | Obliga a que la respuesta cumpla un esquema JSON (en `structured_output`) |

> **Windows PowerShell 5.1 y las comillas:** al pasar a un programa externo un argumento que contiene comillas dobles (por ejemplo, un esquema JSON), PowerShell 5.1 las pierde. Por eso los scripts del curso piden el formato JSON **en el propio prompt** y validan la respuesta, en lugar de usar `--json-schema`. Con PowerShell 7 el problema es menor.

### Codificación: el detalle que rompe las tildes

En Windows PowerShell 5.1, antes de canalizar texto a `claude`, pon la consola en UTF-8:

```powershell
$utf8 = New-Object System.Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8
$OutputEncoding = $utf8
```

Sin esto, «Facturación» puede llegar como «Facturaci?n».

### Ejemplo completo

[`ejemplos/clasificar-tickets.ps1`](ejemplos/clasificar-tickets.ps1) recorre una carpeta de tickets, clasifica cada uno con `claude -p`, valida la respuesta y genera un CSV para Excel. Probado con los 12 tickets del curso: unos segundos por ticket y un coste equivalente de unos 3 céntimos de dólar con Haiku.

### ¿Lo hace la IA o lo hace un script?

Fíjate en [`ejemplos/informe-log.ps1`](ejemplos/informe-log.ps1): **primero filtra el log con PowerShell** (de 400 líneas a 78) y solo después llama a Claude. Regla práctica:

- Lo **determinista** (filtrar, contar, mover archivos) → **código**. Es exacto, gratis e instantáneo.
- Lo que requiere **criterio o lenguaje** (clasificar, resumir, redactar, explicar) → **IA**.
- Y si no sabes programar lo determinista… **pídele a Claude que escriba el script**.

---

## 6. Que se ejecute solo: programar tareas

| Opción | Dónde se ejecuta | Cuándo usarla |
|---|---|---|
| **Programador de tareas de Windows** + `claude -p` | Tu PC (encendido y con sesión iniciada) | Informes diarios, procesar una carpeta cada hora |
| **`/loop`** dentro de Claude Code | Tu sesión abierta | Repetir algo cada X minutos mientras trabajas («revisa el despliegue cada 5 minutos») |
| **Tareas programadas** de la app de escritorio | Tu PC, desde la app | Tareas recurrentes con interfaz gráfica |
| **Rutinas en la nube** (`/schedule`) | La nube de Anthropic, aunque tu PC esté apagado | Tareas periódicas sobre repositorios de GitHub |
| **GitHub Actions** con Claude Code | Los servidores de GitHub | Revisar cada pull request, responder a issues, tareas de CI/CD |

[`ejemplos/programar-tarea.ps1`](ejemplos/programar-tarea.ps1) registra el informe del log para que se genere cada mañana a las 8:00.

> **Ojo con la autonomía desatendida.** Una tarea programada corre sin que nadie apruebe nada. Usa `--allowedTools` muy restrictivo, carpetas de trabajo acotadas y **nunca** acciones irreversibles (enviar, borrar, publicar) sin revisión humana.

---

## 7. Construir tus propios agentes: Agent SDK y API

Cuando quieres que tu agente sea **una aplicación** (un bot de Slack, un servicio web, una herramienta interna), Claude Code se queda corto como interfaz. Hay tres caminos:

### 7.1 Claude Agent SDK

Es **el mismo motor de Claude Code** (bucle agéntico, herramientas, permisos, subagentes, MCP, skills) en forma de librería para **Python** y **TypeScript**.

```powershell
pip install claude-agent-sdk          # Python
npm install @anthropic-ai/claude-agent-sdk   # TypeScript
```

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, ResultMessage

async def main():
    async for mensaje in query(
        prompt="Revisa utils.py en busca de errores que provoquen fallos y corrígelos.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Edit", "Glob"],
            permission_mode="acceptEdits",
        ),
    ):
        if isinstance(mensaje, ResultMessage):
            print(f"Terminado: {mensaje.subtype}")

asyncio.run(main())
```

**Importante:** el Agent SDK funciona con una **clave de API** de la Claude Console (pago por uso), no con tu suscripción Pro.

### 7.2 La API de Claude (Messages API)

El nivel más bajo: envías mensajes y recibes respuestas, y **tú** programas el bucle, las herramientas (*tool use*) y el contexto. Máximo control, más trabajo. Hay SDK oficiales para Python, TypeScript, Java, Go, C#, Ruby y PHP.

### 7.3 Herramientas no-code

**n8n**, **Zapier**, **Make** o **Power Automate** permiten montar workflows con IA arrastrando bloques: «cuando llegue un correo → clasificarlo con Claude → crear tarea en Jira». Ideales para integraciones entre aplicaciones de negocio sin programar.

### ¿Qué elijo?

| Necesito… | Usa |
|---|---|
| Automatizar tareas en mis carpetas o repositorios | Claude Code + scripts (`claude -p`) |
| Que se ejecute sobre un repositorio de GitHub | Rutinas o GitHub Actions |
| Conectar aplicaciones de negocio (correo, CRM, hojas de cálculo) | n8n / Zapier / Make |
| Un agente dentro de mi propia aplicación | Agent SDK |
| Control total del bucle | API |

---

## 8. Diseñar un agente: el Agent Canvas

Antes de construir, rellena este lienzo (lo usarás para tu proyecto final):

| Bloque | Pregunta |
|---|---|
| **1. Objetivo** | ¿Qué resultado concreto produce? ¿Para quién? |
| **2. Disparador** | ¿Qué lo pone en marcha? (yo, una hora, un archivo nuevo, un correo…) |
| **3. Entradas** | ¿Qué datos necesita y de dónde salen? |
| **4. Herramientas** | ¿Qué necesita poder hacer? (leer, escribir, navegar, MCP…) ¿Qué **no** debe poder hacer? |
| **5. Patrón** | ¿Prompt único, cadena, enrutamiento, paralelo, orquestador, evaluador-optimizador, agente autónomo? |
| **6. Salida** | ¿Qué entrega y en qué formato? ¿Dónde se guarda? |
| **7. Verificación** | ¿Cómo sabe (y cómo sabes tú) que lo ha hecho bien? |
| **8. Humano en el bucle** | ¿En qué punto revisa o aprueba una persona? |
| **9. Riesgos y límites** | ¿Qué puede salir mal? (datos sensibles, inyección, coste, errores) ¿Qué límites pones? |
| **10. Coste y valor** | ¿Cuánto tiempo ahorra? ¿Cuánto cuesta ejecutarlo? |

### Cuándo NO usar un agente

- Cuando un **script determinista** lo resuelve (renombrar archivos, sumar columnas).
- Cuando el error es **inaceptable** y no hay verificación posible.
- Cuando la tarea ocurre **una vez** y es más rápido hacerla a mano.
- Cuando implica **datos que no puedes compartir** con un proveedor externo.

---

## Resumen del día

- **Agente** = modelo + instrucciones + herramientas + bucle + criterio de parada + guardarraíles.
- **Workflow** (tú decides los pasos) frente a **agente** (el modelo decide). Empieza por lo más simple.
- 5 patrones: **encadenamiento**, **enrutamiento**, **paralelización**, **orquestador-trabajadores**, **evaluador-optimizador**.
- Multiagente en Claude Code = **skill orquestadora + subagentes** especializados.
- **`claude -p`** convierte Claude Code en una pieza de cualquier script. Cuidado con las comillas y el UTF-8 en PowerShell 5.1.
- **Determinista → código; criterio → IA.**
- Programar: Programador de tareas, `/loop`, tareas programadas, rutinas en la nube, GitHub Actions.
- Para tus propias apps: **Agent SDK** (con clave de API), **API**, o **no-code**.
- **Agent Canvas** para diseñar antes de construir.

## Para saber más

- *Building effective agents* (Anthropic, blog de ingeniería): la referencia sobre patrones.
- Modo headless: `code.claude.com/docs` → *Headless mode*.
- Agent SDK: `code.claude.com/docs` → *Agent SDK*.
- n8n (código abierto, se puede instalar en local): `n8n.io`.

## Autoevaluación

1. ¿Qué diferencia hay entre un workflow y un agente?
2. Tienes que traducir 500 descripciones de producto al inglés con el mismo formato. ¿Agente autónomo o workflow? ¿Por qué?
3. ¿Qué patrón usarías para que tres revisores independientes evalúen la seguridad de un cambio y solo se reporte lo que detecten al menos dos?
4. ¿Por qué `informe-log.ps1` filtra el log antes de enviárselo a Claude?
5. Vas a programar una tarea que se ejecuta cada noche sin supervisión. Nombra tres precauciones.

<details>
<summary>Respuestas</summary>

1. En un workflow, los pasos los decides tú de antemano; en un agente, el modelo decide los pasos y las herramientas sobre la marcha.
2. Workflow: los pasos son siempre los mismos (un bucle que traduce cada descripción). Es más predecible, barato y fácil de verificar.
3. Paralelización por votación.
4. Porque filtrar es una tarea determinista: el código lo hace exacto, gratis e instantáneo, y así Claude recibe menos tokens (menos coste y menos ruido) y se centra en lo que requiere criterio.
5. Herramientas permitidas mínimas (`--allowedTools`), carpeta de trabajo acotada, nada irreversible sin revisión humana, límites de tiempo, registro de lo que hace, revisar los resultados periódicamente.

</details>

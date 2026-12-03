# Día 3 — Claude Code I: tu primer agente de programación

> **Objetivos del día**
> - Entender la diferencia entre un chat y un **agente**, y cómo funciona el **bucle agéntico**.
> - Moverte con soltura básica por la terminal de Windows y usar Git como red de seguridad.
> - Usar Claude Code: comandos, atajos, modos de permisos, modo plan y checkpoints.
> - Aplicar el flujo **explorar → planificar → implementar → verificar → confirmar**.
> - Arreglar y ampliar una aplicación real, y crear otra desde cero, **sin escribir código a mano**.

---

## 1. De chat a agente

En un chat, **tú** eres quien hace las cosas: copias el código que te da, lo pegas en un archivo, lo ejecutas, copias el error, se lo pegas otra vez… Eres las manos del modelo.

Un **agente** tiene sus propias manos: **herramientas** con las que actúa directamente sobre tu ordenador.

| | Chat (Claude.ai) | Agente (Claude Code) |
|---|---|---|
| Ve tus archivos | Solo los que subes | Todo el proyecto (los busca él) |
| Modifica archivos | No (te da el texto) | Sí, directamente |
| Ejecuta comandos | No (salvo su entorno de análisis) | Sí: tests, instalaciones, Git… |
| Comprueba su trabajo | Tú le cuentas si funciona | Lo ejecuta y lo ve él mismo |
| Trabaja | Un mensaje cada vez | Muchos pasos seguidos de forma autónoma |

### El bucle agéntico

Todo agente, sea Claude Code u otro, funciona con el mismo bucle:

```
           ┌──────────────────────────────────────────┐
           │                                          │
   Tarea → │  1. PENSAR: ¿qué necesito hacer ahora?   │
           │  2. ACTUAR: usar una herramienta          │
           │     (leer archivo, buscar, editar,        │
           │      ejecutar un comando…)                │
           │  3. OBSERVAR: leer el resultado           │
           │                                          │
           └──── ¿terminado? ── no ── vuelve a 1 ─────┘
                     │
                     sí
                     ↓
              Resultado + resumen
```

Por ejemplo, ante «los tests fallan, arréglalo»:

1. Ejecuta los tests → ve 3 fallos.
2. Lee el archivo del primer test que falla y la función afectada.
3. Detecta el error y edita la función.
4. Vuelve a ejecutar los tests → quedan 2 fallos.
5. … repite hasta que todo pasa.
6. Te resume qué ha cambiado y por qué.

Lo que hace potente al agente no es que «sepa más» que el chat (es el mismo modelo), sino que **puede comprobar su trabajo y corregirse**. Por eso, dale siempre **una forma de verificar**: tests, una URL, un comando, un criterio claro.

### Las herramientas de Claude Code

Claude Code tiene herramientas para:

- **Leer** archivos y **buscar** (por nombre de archivo o por contenido).
- **Escribir** y **editar** archivos.
- **Ejecutar comandos** en la terminal (en Windows, con Git Bash o PowerShell).
- **Buscar en la web** y **leer páginas**.
- **Delegar** en subagentes (día 4).
- **Gestionar una lista de tareas** para trabajos largos.
- Y todo lo que le añadas con **MCP** (día 5).

Cada vez que quiere usar una herramienta que puede tener efectos (editar, ejecutar), **te pide permiso** según el modo en que estés.

---

## 2. Dónde se usa Claude Code

| Interfaz | Cuándo |
|---|---|
| **Terminal** (`claude`) | La forma original y más completa. La que usamos en el curso |
| **Extensión de VS Code** (y JetBrains) | Si trabajas en el editor: ves los cambios como diferencias |
| **App de escritorio** (pestaña *Code*) | Interfaz gráfica, varias sesiones en paralelo |
| **Web** (`claude.ai/code`) | Sesiones en la nube sobre repositorios de GitHub, incluso desde el móvil |

Todas usan el mismo «cerebro» y la misma configuración (CLAUDE.md, skills, etc.). Lo que aprendas en la terminal sirve para todas.

---

## 3. Terminal mínima para sobrevivir

La terminal es una forma de dar órdenes al ordenador escribiendo. En Windows usamos **PowerShell** dentro de **Windows Terminal**.

### Conceptos

- **Directorio (carpeta) actual:** la terminal siempre está «dentro» de una carpeta. Se ve en el *prompt*: `PS C:\Users\ana\curso-ia>`.
- **Ruta:** la dirección de un archivo o carpeta. Absoluta (`C:\Users\ana\curso-ia\app.js`) o relativa a donde estás (`.\app.js`, `..\otra-carpeta`).
- `.` = la carpeta actual · `..` = la carpeta de arriba · `~` o `$HOME` = tu carpeta de usuario.

### Los comandos que necesitas

| Comando | Qué hace | Ejemplo |
|---|---|---|
| `pwd` | Muestra dónde estás | `pwd` |
| `ls` | Lista el contenido de la carpeta | `ls` |
| `cd` | Entra en una carpeta | `cd curso-ia` · `cd ..` · `cd ~` |
| `mkdir` | Crea una carpeta | `mkdir mi-app` |
| `code .` | Abre la carpeta actual en VS Code | `code .` |
| `start` | Abre un archivo con su programa | `start index.html` |
| `explorer .` | Abre la carpeta en el Explorador de Windows | `explorer .` |
| `cls` | Limpia la pantalla | `cls` |

### Trucos que te ahorrarán horas

- **Tabulador** (`Tab`): autocompleta nombres de carpetas y archivos. Escribe `cd cur` + `Tab`.
- **Flechas ↑ ↓**: recorren los comandos anteriores.
- **Ctrl+C**: cancela lo que se esté ejecutando.
- **Rutas con espacios**: entre comillas: `cd "Curso IA Aplicada"`.
- **Arrastrar una carpeta** del Explorador a la terminal pega su ruta.
- **Clic derecho** pega en Windows Terminal (o `Ctrl+V`).

> No necesitas más. Y si te atascas, puedes preguntarle a Claude Code: «¿cómo hago X en PowerShell?».

---

## 4. Git en 5 minutos: tu botón de deshacer

**Git** guarda «fotos» (*commits*) de tu proyecto a lo largo del tiempo. Con un agente que modifica muchos archivos a la vez, Git es tu **red de seguridad**: si algo sale mal, vuelves a la última foto buena.

| Concepto | Qué es |
|---|---|
| **Repositorio** | Una carpeta cuyo historial controla Git (tiene una subcarpeta oculta `.git`) |
| **Commit** | Una foto del proyecto con un mensaje que explica el cambio |
| **Working tree** | El estado actual de tus archivos (con cambios aún sin guardar en un commit) |
| **Diff** | Las diferencias entre dos versiones |
| **Rama** | Una línea de trabajo paralela (para probar cosas sin tocar la principal) |

Comandos básicos (aunque **puedes pedírselos a Claude**: «haz un commit con los cambios»):

```powershell
git init                       # convierte la carpeta en repositorio (una vez)
git status                     # ¿qué ha cambiado?
git diff                       # ¿qué cambios exactos hay?
git add .                      # prepara todos los cambios para el commit
git commit -m "Mensaje"        # guarda la foto
git log --oneline              # historial de fotos
git restore .                  # descarta los cambios sin guardar (¡cuidado!)
```

**Regla del curso:** cada vez que algo funcione, **commit**. Antes de pedir un cambio grande, **commit**.

---

## 5. Tu primera sesión con Claude Code

### Arrancar

```powershell
cd ruta\a\tu\proyecto
claude
```

Claude Code trabaja **en la carpeta desde la que lo arrancas**: es su «mundo». La primera vez en una carpeta te preguntará si confías en ella.

También puedes:

```powershell
claude "explícame este proyecto"     # arranca con un primer mensaje
claude --continue                    # retoma la última conversación en esta carpeta
claude --resume                      # elige una conversación anterior
```

### Escribir mensajes

Escribes en lenguaje natural, como en el chat. Algunas ayudas:

| Escribe | Para |
|---|---|
| `@` + nombre | Referenciar un archivo (autocompleta): `explica @tasks.js` |
| `!` al principio | Ejecutar un comando de terminal tú mismo: `! npm test` (el resultado queda en la conversación) |
| `/` al principio | Comandos y skills: `/help`, `/clear`… |
| `Shift+Enter` o `Ctrl+J` | Nueva línea sin enviar |
| `Ctrl+V` / `Alt+V` | Pegar una imagen (captura de pantalla) |

### Atajos esenciales

| Atajo | Qué hace |
|---|---|
| `Esc` | **Interrumpe** a Claude (úsalo sin miedo si va por mal camino) |
| `Esc` `Esc` | Con la entrada vacía: abre el menú para **rebobinar** a un punto anterior |
| `Shift+Tab` | Cambia el **modo de permisos** |
| `Ctrl+R` | Busca en tus mensajes anteriores |
| `Ctrl+O` | Ver la transcripción completa (lo que ha hecho en detalle) |
| `Ctrl+C` | Interrumpir o borrar la entrada · `Ctrl+D`: salir |
| `?` | Ayuda de atajos |

### Comandos esenciales

| Comando | Qué hace |
|---|---|
| `/help` | Ayuda |
| `/init` | Crea un `CLAUDE.md` con la descripción del proyecto (día 4) |
| `/clear` | Empieza una conversación nueva (contexto limpio) |
| `/compact` | Resume la conversación para liberar contexto |
| `/context` | Muestra cuánto contexto estás usando y en qué |
| `/usage` | Muestra tu consumo y límites del plan |
| `/model` | Cambia de modelo (por ejemplo, `sonnet`, `opus`) |
| `/effort` | Ajusta cuánto «piensa» el modelo |
| `/rewind` | Vuelve a un punto anterior (código y conversación) |
| `/resume` | Retoma una conversación anterior |
| `/diff` | Muestra los cambios hechos |
| `/permissions` | Revisa y edita qué permisos has dado |
| `/config` | Ajustes (tema, modo de permisos por defecto…) |
| `/doctor` | Diagnóstico de la instalación |
| `/exit` | Salir |

---

## 6. Permisos: tú decides cuánta autonomía tiene

Cuando Claude quiere hacer algo con efectos, te muestra **exactamente** qué va a hacer y te pregunta: **Sí**, **Sí y no volver a preguntar** (para ese tipo de acción) o **No** (y puedes decirle qué hacer en su lugar).

> **Lee siempre lo que vas a aprobar.** Es la habilidad más importante de hoy.

### Modos de permisos

Se cambian con `Shift+Tab` (el modo activo aparece abajo de la pantalla):

| Modo | Qué hace | Cuándo usarlo |
|---|---|---|
| **Manual** (`default`) | Pregunta antes de editar archivos y ejecutar comandos | Para aprender qué hace, y en tareas delicadas |
| **Aceptar ediciones** (`acceptEdits`) | Edita archivos sin preguntar; sigue preguntando para la mayoría de comandos | Cuando confías en la dirección y vas revisando con Git |
| **Plan** (`plan`) | Solo investiga y te propone un plan; **no cambia nada** hasta que apruebas | Antes de cualquier cambio no trivial |
| **Auto** (`auto`) | Un clasificador revisa cada acción y solo te pregunta lo arriesgado | Trabajo fluido del día a día (es el modo con el que arranca por defecto en las versiones recientes) |

Existe también un modo que lo aprueba **todo** sin preguntar (`bypassPermissions`). Está pensado solo para entornos aislados (contenedores, máquinas virtuales). **No lo uses en tu ordenador.**

**Recomendación para hoy:** arranca en modo **Manual** para ver cada paso: `claude --permission-mode default`. Cuando entiendas lo que hace, pasa a los otros modos.

---

## 7. El flujo de trabajo profesional

Los mejores resultados salen de seguir siempre estos pasos:

```
 1. EXPLORAR     →  2. PLANIFICAR   →  3. IMPLEMENTAR  →  4. VERIFICAR   →  5. CONFIRMAR
 «Lee y entiende»   «Propón un plan»   «Hazlo»            «Comprueba»       «Commit»
 (no cambies nada)  (modo plan)                           (tests, navegador)  (Git)
```

### 1. Explorar

Pide que entienda antes de tocar:

- «Explícame qué hace este proyecto y cómo está organizado.»
- «¿Dónde se calcula el total del carrito? No cambies nada todavía.»
- «Dibuja un diagrama Mermaid de los archivos y cómo se relacionan.»

### 2. Planificar

Entra en **modo plan** (`Shift+Tab` hasta que aparezca, o `/plan` + descripción). Claude investiga y te presenta un plan. **Léelo**: ¿ha entendido bien? ¿toca archivos que no debería? Puedes pedir cambios al plan antes de aprobarlo.

### 3. Implementar

Aprueba el plan. Claude ejecuta los cambios. Si ves que se desvía, **`Esc`** y corrige.

### 4. Verificar

Nunca des algo por bueno solo porque Claude diga «¡Listo!»:

- Pide que **ejecute los tests** (o que escriba tests si no hay).
- **Abre la app** y pruébala tú.
- Pide que **revise su propio cambio**: «Revisa el diff como un revisor exigente».

### 5. Confirmar

«Haz un commit con un mensaje descriptivo.» Ahora tienes un punto seguro al que volver.

### Cómo pedir bien en Claude Code

| ❌ Poco eficaz | ✅ Eficaz |
|---|---|
| «Arregla el bug» | «Al filtrar por "Pendientes" aparecen las completadas. Encuentra la causa, arréglala y añade un test que lo compruebe» |
| «Añade tests» | «Añade tests para `estaVencida` en @tasks.js cubriendo: sin fecha, fecha pasada, hoy, futura y completada. Ejecútalos» |
| «Mejora el diseño» | «Haz que la lista se vea bien en móvil (ancho 375 px): el formulario en dos filas y botones de al menos 44 px de alto» |
| «Hazme una app» | «Crea una app web de una sola página (HTML, CSS y JS, sin dependencias) para… Funcionalidades: 1)… 2)… Antes de empezar, hazme las preguntas que necesites» |

Claves: **qué** quieres, **dónde** (archivos), **cómo comprobarlo** y **qué no tocar**.

---

## 8. Checkpoints y rebobinar

Claude Code guarda **puntos de control** automáticamente antes de cada cambio. Si algo sale mal:

- `Esc` `Esc` (con la entrada vacía) o `/rewind` → eliges un mensaje anterior y puedes restaurar **el código**, **la conversación** o ambos.

Los checkpoints son cómodos para deshacer rápido, pero **no sustituyen a Git**: no cubren todo (por ejemplo, lo que hagan comandos externos) y son locales a la sesión.

---

## 9. Gestionar el contexto y el consumo

Todo lo que Claude lee (archivos, resultados de comandos, tu conversación) ocupa **contexto**. Con un contexto lleno trabaja peor y consume más de tu límite del plan.

- **`/context`** muestra la ocupación.
- **`/clear`** al cambiar de tarea. Una tarea = una conversación.
- **`/compact`** cuando la conversación es larga pero quieres seguir (puedes indicarle qué conservar: `/compact conserva las decisiones sobre la base de datos`).
- Claude Code **compacta automáticamente** cuando se acerca al límite.
- **`/usage`** muestra tu consumo del plan.
- **`/model`**: Sonnet para el día a día; Opus o Fable para tareas difíciles. Los modelos más grandes gastan más límite.

---

## 10. Qué puede salir mal (y cómo evitarlo)

| Problema | Prevención |
|---|---|
| Cambia más de lo que pediste | Pide «cambios mínimos», usa modo plan, revisa el diff |
| Dice que funciona y no funciona | Exige verificación: tests, abrir la app, ejecutar |
| Se mete en un bucle intentando arreglar algo | `Esc`, `/clear` y vuelve a pedirlo con más contexto o divide el problema |
| «Arregla» un test cambiando el test en vez del código | Dile explícitamente: «no modifiques los tests» |
| Borra o sobrescribe algo importante | Git + commits frecuentes; no uses modos sin permisos |
| Usa una librería o comando que no existe | Que lo ejecute y compruebe; pide que consulte la documentación |
| Instala dependencias que no necesitas | «Sin dependencias externas» como restricción |

---

## Resumen del día

- Un **agente** = modelo + **herramientas** + **bucle** (pensar → actuar → observar).
- La terminal básica: `cd`, `ls`, `mkdir`, `code .`, `Tab`, `↑`.
- **Git** es tu red de seguridad: commit cuando algo funciona.
- Claude Code: `@` archivos, `!` comandos, `/` comandos, `Esc` para parar, `Shift+Tab` para modos.
- Modos: **Manual**, **Aceptar ediciones**, **Plan**, **Auto**.
- Flujo: **explorar → planificar → implementar → verificar → confirmar**.
- Pide con **qué, dónde, cómo comprobarlo y qué no tocar**.

## Para saber más

- Documentación oficial: `code.claude.com/docs` (empieza por *Quickstart* y *Common workflows*).
- *Best practices for Claude Code* (blog de ingeniería de Anthropic).
- Git: `git-scm.com/book/es` (libro oficial en español, capítulos 1 y 2).

## Autoevaluación

1. ¿Qué tres pasos forman el bucle agéntico?
2. ¿Por qué es tan importante darle a Claude Code una forma de verificar su trabajo?
3. Vas a pedir un cambio que toca muchos archivos. ¿Qué haces antes?
4. ¿Qué diferencia hay entre `/clear` y `/compact`?
5. ¿En qué modo de permisos Claude no puede modificar nada?

<details>
<summary>Respuestas</summary>

1. Pensar (decidir el siguiente paso), actuar (usar una herramienta) y observar (leer el resultado), en bucle hasta terminar.
2. Porque así puede detectar y corregir sus propios errores dentro del bucle; sin verificación, depende de que tú descubras los fallos.
3. Un commit (punto seguro) y usar el modo plan para revisar el enfoque antes de que cambie nada.
4. `/clear` empieza una conversación nueva desde cero; `/compact` resume la actual para liberar espacio conservando lo importante.
5. En el modo plan.

</details>

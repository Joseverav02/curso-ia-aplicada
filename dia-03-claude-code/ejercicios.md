# Día 3 — Ejercicios

> **Herramientas:** Windows Terminal (PowerShell), Claude Code, VS Code, navegador.
> **Proyecto de partida:** [`taskflow/`](taskflow/) — un gestor de tareas web con **varios bugs**.
> **Regla de oro:** lee lo que apruebas y haz `commit` cada vez que algo funcione.

---

## E3.0 — Calentamiento: terminal y Git ⏱ 20 min · ⭐

Sin Claude Code todavía. Objetivo: perderle el miedo a la terminal.

1. Abre Windows Terminal y escribe `pwd`. ¿Dónde estás?
2. Ve a tu carpeta de trabajo del curso: `cd $HOME\curso-ia` (créala con `mkdir` si no existe).
3. Copia la carpeta `taskflow` del material del curso dentro de `curso-ia`. Puedes hacerlo con el Explorador de Windows o con:

   ```powershell
   Copy-Item -Recurse "RUTA\AL\MATERIAL\dia-03-claude-code\taskflow" .
   ```

   > Truco: escribe `Copy-Item -Recurse ` y **arrastra** la carpeta `taskflow` desde el Explorador a la terminal para pegar su ruta. Después añade ` .` y pulsa `Enter`.

4. Entra: `cd taskflow` y lista el contenido con `ls`.
5. Abre la app en el navegador: `start index.html`. Crea un par de tareas.
6. Abre el proyecto en VS Code: `code .`
7. Ejecuta los tests: `npm test`. ¿Cuántos pasan y cuántos fallan?
8. Convierte la carpeta en un repositorio Git y guarda la primera foto:

   ```powershell
   git init
   git add .
   git commit -m "Versión inicial de TaskFlow"
   git log --oneline
   ```

✅ **Comprobación:** `git status` dice `nothing to commit, working tree clean`.

---

## E3.1 — Primera sesión: que Claude te explique el proyecto ⏱ 25 min · ⭐

1. Dentro de `taskflow`, arranca Claude Code en modo manual:

   ```powershell
   claude --permission-mode default
   ```

2. Haz estas preguntas, **una a una**, observando qué herramientas usa (lee los archivos, busca…):
   - «Explícame qué hace este proyecto y cómo están organizados los archivos. Soy una persona que no programa.»
   - «¿Qué pasa exactamente, paso a paso, cuando escribo una tarea y pulso "Añadir"?»
   - «Dibuja un diagrama Mermaid de cómo se relacionan los archivos.»
   - «Explícame la función `ordenarTareas` de @tasks.js línea a línea.»
3. Ejecuta tú un comando desde dentro de Claude Code: `! npm test`. Después pregunta: «¿Por qué fallan estos tests? No cambies nada todavía.»
4. Prueba `/context` y `/usage`. ¿Cuánto contexto has usado?

**Reflexiona:** ¿ha leído todos los archivos o solo los necesarios? ¿Te ha pedido permiso para algo?

---

## E3.2 — Modo plan ⏱ 15 min · ⭐⭐

1. Pulsa `Shift+Tab` hasta que veas **plan mode** en la parte inferior.
2. Pide: «Quiero que los 3 tests que fallan pasen. Investiga la causa de cada fallo y propón un plan. No modifiques los tests.»
3. **Lee el plan con atención** antes de aprobarlo:
   - ¿Ha encontrado la causa de los 3 fallos?
   - ¿Va a tocar solo los archivos necesarios?
   - ¿Dice cómo va a verificarlo?
4. Si algo no te convence, pídele cambios al plan. **No lo apruebes todavía**: lo harás en el E3.3.

---

## E3.3 — Caza de bugs ⏱ 40 min · ⭐⭐

El `README.md` de TaskFlow describe cómo **debería** funcionar la app. Hay **5 bugs** en total. Los tests solo detectan 3.

**Parte A — Los bugs que detectan los tests (15 min)**

1. Aprueba el plan del E3.2 (o pídeselo de nuevo). Deja que Claude haga los cambios.
2. Comprueba tú: `! npm test`. ¿Pasan todos?
3. Revisa los cambios: pide «muéstrame el diff y explícame cada cambio» (o usa `/diff`, o mira la pestaña de control de código fuente de VS Code).
4. Haz commit: «Haz un commit con un mensaje que explique los arreglos».

**Parte B — Los bugs ocultos (25 min)**

Ahora tú eres el tester. Hay **2 bugs más** que los tests no cubren.

1. Lee los requisitos del `README.md` de TaskFlow.
2. Prueba la app en el navegador intentando romperla (recarga la página con `F5` tras cada cambio de código). Pistas:
   - ¿Qué pasa con las estadísticas cuando **no hay ninguna tarea**? (Borra todas.)
   - Crea una tarea con fecha límite **hoy**. ¿Cómo se ve?
3. Cuando encuentres un bug, descríbeselo a Claude **como un buen reporte de bug**: pasos, resultado esperado, resultado obtenido. Pídele que:
   - Primero escriba un **test que falle** y demuestre el bug.
   - Después lo arregle.
   - Ejecute todos los tests.
4. Commit tras cada bug arreglado.

✅ **Comprobación:** todos los tests pasan (deberías tener al menos 13) y la app cumple los 8 requisitos del README.

---

## E3.4 — Nueva funcionalidad ⏱ 30 min · ⭐⭐

Elige **una** (o más si te da tiempo):

| Funcionalidad | Descripción |
|---|---|
| **Editar tareas** | Doble clic en el título para editarlo; `Enter` guarda y `Esc` cancela |
| **Exportar a CSV** | Botón que descarga las tareas visibles como `tareas.csv` (que se abra bien en Excel en español) |
| **Modo oscuro** | Botón para cambiar de tema; la elección se recuerda al recargar |
| **Etiquetas** | Añadir etiquetas (`#trabajo`, `#casa`) en el título y filtrar haciendo clic en una etiqueta |
| **Contador por prioridad** | Mostrar cuántas tareas pendientes hay de cada prioridad |

Sigue el flujo completo:

1. **Planificar** en modo plan. Revisa el plan.
2. **Implementar.** Prueba a cambiar a modo *aceptar ediciones* (`Shift+Tab`).
3. **Verificar:** pide tests para la lógica nueva y pruébalo tú en el navegador.
4. **Confirmar:** commit.

**Pista:** si algo se ve mal, haz una captura (`Win+Shift+S`), pégala en Claude Code con `Ctrl+V` (o `Alt+V`) y explícale qué está mal.

---

## E3.5 — Deshacer: checkpoints y Git ⏱ 10 min · ⭐

Vamos a romper cosas a propósito.

1. Pide algo que no quieres de verdad: «Cambia todos los colores de la app a tonos rosa fosforito y pon todos los textos en mayúsculas».
2. Mira el resultado en el navegador (horrible, ¿verdad?).
3. **Opción A:** pulsa `Esc` `Esc` (con la entrada vacía) o escribe `/rewind`, elige el mensaje anterior y restaura el código.
4. Vuelve a pedir el cambio y esta vez deshazlo con **Git**: «Descarta todos los cambios desde el último commit» (o `! git restore .`).
5. Comprueba que la app vuelve a estar como antes.

**Reflexiona:** ¿cuándo usarías cada opción?

---

## E3.6 — Tu app desde cero ⏱ 40 min · ⭐⭐⭐

Ahora sin proyecto de partida.

1. Sal de Claude Code (`/exit`), vuelve a `curso-ia` (`cd ..`) y crea una carpeta nueva: `mkdir mi-app`, `cd mi-app`, `git init`.
2. Elige una idea (o la tuya):
   - **Temporizador Pomodoro** con estadísticas del día.
   - **Generador de checklists** de pruebas a partir de una plantilla editable.
   - **Quiz de repaso** del curso que lee las preguntas de un archivo JSON.
   - **Registro de horas** por proyecto con gráfico semanal.
   - **Conversor** de unidades, divisas (con tipos fijos) o formatos (JSON ↔ CSV).
3. Arranca Claude Code y empieza con un mensaje que incluya:
   - Qué hace la app y para quién.
   - Las funcionalidades (numeradas).
   - Restricciones técnicas: «Una sola página con HTML, CSS y JavaScript, sin dependencias ni servidor; los datos se guardan en localStorage».
   - Cómo verificarlo: «Separa la lógica en un archivo propio y añade tests con `node --test`».
   - «Antes de empezar, hazme las preguntas que necesites y propón un plan.»
4. Itera hasta que te guste. **Commit** tras cada paso que funcione.
5. Pide al final un `README.md` que explique cómo usar la app.

Comparte una captura en el canal de la clase.

---

## Extra (para quien termina antes)

- **E3.X1 — VS Code.** Instala la extensión de Claude Code en VS Code y repite una tarea desde ahí. ¿Qué diferencias ves al revisar los cambios?
- **E3.X2 — App de escritorio.** Abre la app de escritorio de Claude, pestaña *Code*, y abre `taskflow`. Pide una funcionalidad y compara la experiencia con la terminal.
- **E3.X3 — Revisión de código.** Pide: «Revisa todo el proyecto como un desarrollador senior exigente: errores, seguridad, accesibilidad y mantenibilidad. Prioriza los hallazgos». ¿Hay algo que no hayas detectado tú? (Pista: busca cosas relacionadas con `localStorage` o con datos que escribe el usuario.)
- **E3.X4 — GitHub.** Si tienes cuenta de GitHub, pide a Claude que te guíe para subir tu app a un repositorio y publicarla con GitHub Pages.

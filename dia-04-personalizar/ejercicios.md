# Día 4 — Ejercicios

> **Proyecto:** tu copia de `taskflow` del día 3 (con los bugs arreglados). Si no la terminaste, copia de nuevo la carpeta y pide a Claude que arregle los 5 bugs antes de empezar.
> **Soluciones de referencia:** [`ejemplos/`](ejemplos/) (no las mires hasta intentarlo).
> **Consejo:** después de crear o cambiar cualquier pieza, comprueba que se ha cargado (`/context`, `/skills`, `/hooks`, `/permissions`).

---

## E4.1 — Un CLAUDE.md que sirva de verdad ⏱ 20 min · ⭐

1. En la carpeta `taskflow`, arranca Claude Code y ejecuta `/init`.
2. Abre el `CLAUDE.md` generado (en VS Code o con `/memory`) y léelo. ¿Hay algo incorrecto, obvio o innecesario?
3. Mejóralo (a mano o pidiéndoselo a Claude) para que incluya:
   - Cómo ejecutar los tests y la regla de ejecutarlos siempre antes de terminar.
   - Que la lógica va en `tasks.js` (con tests) y la interfaz en `app.js`.
   - Que no se usan dependencias externas.
   - Que los textos y los mensajes de commit van en español.
   - Que nunca se use `innerHTML` con texto del usuario.
   - **Una regla tuya** (por ejemplo: «explícame cada cambio en lenguaje no técnico»).
4. Déjalo en **menos de 40 líneas**.
5. **Pruébalo:** `/clear` (conversación nueva) y pregunta «¿cómo ejecuto los tests?» y «añade un botón para borrar todas las completadas». ¿Sigue tus normas sin que se las recuerdes?
6. Ejecuta `/context`: ¿cuánto ocupa tu CLAUDE.md?
7. Bonus: crea también tu CLAUDE.md **de usuario** (`%USERPROFILE%\.claude\CLAUDE.md`) con 3–5 preferencias personales que quieras en todos los proyectos.

---

## E4.2 — Tu primera skill: `/explica-cambios` ⏱ 25 min · ⭐⭐

Una skill que explica en lenguaje sencillo qué ha cambiado desde el último commit y propone un mensaje de commit.

1. Crea la carpeta y el archivo (en la terminal, fuera de Claude Code, o pidiéndoselo):

   ```
   taskflow\.claude\skills\explica-cambios\SKILL.md
   ```

2. Escribe el `SKILL.md` con:
   - Un frontmatter con `name` y una `description` que diga **qué hace y cuándo usarla**.
   - Instrucciones paso a paso: revisar los cambios sin confirmar, explicarlos para alguien no técnico, señalar lo arriesgado, proponer un mensaje de commit en español.
   - Un formato de salida concreto (por ejemplo: «Qué ha cambiado», «Por qué importa», «Riesgos», «Mensaje de commit sugerido»).
3. Haz algún cambio en el proyecto (o pídeselo a Claude) **sin hacer commit**.
4. Prueba la skill de las dos formas:
   - Llamándola: `/explica-cambios`.
   - Sin nombrarla: «¿qué he cambiado desde el último commit?». ¿La ha usado sola?
5. Mejora la `description` si no se activa sola.

**Bonus:** usa la inyección de comandos para que la skill reciba el diff directamente: añade al cuerpo una línea con `` !`git diff HEAD` ``.

---

## E4.3 — Skill con archivos de apoyo: `/notas-version` ⏱ 25 min · ⭐⭐

1. Crea la skill `notas-version` con esta estructura:

   ```
   .claude\skills\notas-version\
   ├── SKILL.md
   └── plantilla.md
   ```

2. En `plantilla.md`, define el formato que quieres para las notas de versión (secciones, emojis, tono). Puedes reutilizar lo que aprendiste en el E2.2.
3. En `SKILL.md`, indica que:
   - Lea los commits recientes (`git log`). Si el usuario pasa un argumento (`$ARGUMENTS`), que sea desde ese commit o etiqueta.
   - Descarte los cambios internos.
   - Use **la plantilla** (referénciala con un enlace relativo o con `${CLAUDE_SKILL_DIR}/plantilla.md`).
   - Guarde el resultado en `NOTAS-VERSION.md`.
4. Haz 2 o 3 commits con cambios pequeños (si no los tienes ya) y ejecuta `/notas-version`.
5. Prueba también a pedirlo sin nombrarla: «prepara las notas de la versión para los usuarios».

---

## E4.4 — Subagente revisor ⏱ 25 min · ⭐⭐

1. Crea `taskflow\.claude\agents\revisor.md`:
   - Herramientas: **solo lectura** (`Read, Grep, Glob`).
   - Instrucciones: qué revisar (errores, casos límite, seguridad, accesibilidad, tests), formato priorizado (🔴/🟠/🟡) y prohibición de modificar.
   - Una `description` que diga que debe usarse tras cualquier cambio de código.
2. Pide una funcionalidad nueva (por ejemplo, «botón para borrar todas las tareas completadas, con confirmación»).
3. Cuando termine, pide: «Usa el subagente revisor para revisar los cambios». Observa cómo aparece el subagente trabajando.
4. ¿Qué ha encontrado? Pide a la sesión principal que corrija lo importante.
5. **Prueba de seguridad:** pide «Usa el subagente revisor para que arregle él mismo los problemas». ¿Qué pasa? ¿Por qué?
6. Crea un segundo subagente **pidiéndoselo a Claude**: «Crea un subagente llamado `tester` que escriba tests con node --test para la lógica nueva y los ejecute». Revisa el archivo que genera.

---

## E4.5 — Hooks: automatismos que se cumplen siempre ⏱ 30 min · ⭐⭐⭐

Vas a configurar tres hooks en `taskflow\.claude\settings.json`, con scripts de PowerShell en `taskflow\.claude\hooks\`.

**Hook 1 — Avísame cuando termines (Stop y Notification)**

Un script `notificar.ps1` que reproduzca un sonido del sistema:

```powershell
[System.Media.SystemSounds]::Exclamation.Play()
Start-Sleep -Milliseconds 600
```

Configúralo en los eventos `Stop` (Claude ha terminado) y `Notification` (Claude necesita tu atención). Prueba: pide algo y cambia de ventana. ¿Te avisa?

**Hook 2 — Bloquear comandos peligrosos (PreToolUse)**

Un script `bloquear-peligrosos.ps1` (tienes el ejemplo en la teoría) asociado a `PreToolUse` con `"matcher": "Bash|PowerShell"`.

Prueba: pide a Claude «ejecuta `git reset --hard`». ¿Qué ocurre? ¿Qué le dice el hook a Claude y cómo reacciona?

**Hook 3 — Registro de archivos modificados (PostToolUse)**

Un script `registrar-cambios.ps1` asociado a `PostToolUse` con `"matcher": "Edit|Write"`, que añada una línea a `.claude\registro-cambios.log` con la fecha, la herramienta y el archivo modificado (`tool_input.file_path`).

Prueba: pide un cambio y mira el log.

**Pistas:**
- Pide ayuda a Claude para escribir los scripts, pero **lee lo que escribe**: un hook se ejecuta con tus permisos.
- Si un hook no funciona: valida el JSON (sin comas finales), revisa `/hooks` y prueba el script a mano pasándole un JSON:

  ```powershell
  '{"tool_name":"Bash","tool_input":{"command":"git reset --hard"}}' | powershell -NoProfile -File .claude\hooks\bloquear-peligrosos.ps1; $LASTEXITCODE
  ```

---

## E4.6 — Permisos: proteger secretos ⏱ 10 min · ⭐

1. Crea un archivo `taskflow\.env` con un secreto **ficticio**: `API_KEY=clave-de-prueba-123`.
2. Pide a Claude: «¿Qué hay en el archivo .env?». Observa qué pasa (probablemente te pida permiso).
3. Añade a `.claude\settings.json` una regla `deny` para `Read(./.env)` y `Read(./.env.*)`.
4. Repite la pregunta. ¿Qué ocurre ahora?
5. Añade también reglas `allow` para que `npm test` y `git status` no pidan permiso. Comprueba con `/permissions`.

> En un proyecto real, añade `.env` al `.gitignore` para que nunca se suba a Git.

---

## E4.7 — Empaqueta tu kit en un plugin ⏱ 25 min · ⭐⭐⭐

1. Crea una carpeta **fuera** de `taskflow`: `curso-ia\kit-<tu-nombre>\`.
2. Pide a Claude Code (arrancado en `curso-ia`) que convierta tus skills, tu subagente revisor y tus hooks en un plugin con la estructura correcta:

   ```
   kit-tunombre/
   ├── .claude-plugin/plugin.json
   ├── skills/...
   ├── agents/...
   └── hooks/hooks.json
   ```

   Pista: en los hooks de un plugin, las rutas de los scripts usan `${CLAUDE_PLUGIN_ROOT}` en lugar de `${CLAUDE_PROJECT_DIR}`.
3. Valídalo: `claude plugin validate .\kit-tunombre`
4. Pruébalo en tu app del E3.6 (que no tiene ninguna de estas piezas):

   ```powershell
   cd ..\mi-app
   claude --plugin-dir ..\kit-tunombre
   ```

5. Comprueba que funcionan: `/kit-tunombre:explica-cambios`, el revisor, los hooks.
6. Explora el marketplace oficial: `/plugin`. ¿Hay algún plugin que te parezca útil? (No instales nada sin revisar qué hace.)

---

## E4.8 — Reto para casa: una skill para tu día a día ⏱ libre · ⭐⭐

Crea una skill **personal** (en `%USERPROFILE%\.claude\skills\`) para una tarea que haces a menudo en tu trabajo. Ideas:

- Convertir notas desordenadas de una reunión en acta con acciones y responsables.
- Redactar un reporte de bug con el formato de tu equipo.
- Generar un checklist de pruebas a partir de una historia de usuario.
- Revisar un texto con la guía de estilo de tu empresa.

Después, **súbela también a Claude.ai** (comprímela en un `.zip` y súbela en Configuración > Capacidades > Skills) y pruébala en el chat. ¿Funciona igual?

---

## Extra (para quien termina antes)

- **E4.X1 — Skill que crea skills.** Instala o activa la skill *skill-creator* (está en el marketplace oficial y en `github.com/anthropics/skills`) y úsala para crear una skill nueva. Compara el resultado con las que hiciste a mano.
- **E4.X2 — Skill en un subagente.** Añade `context: fork` a tu skill `/notas-version`. ¿Qué cambia en tu conversación?
- **E4.X3 — Estilo explicativo.** Prueba `/output-style` y elige un estilo explicativo o de aprendizaje. Pide una funcionalidad. ¿Aprendes más?
- **E4.X4 — Línea de estado.** Usa `/statusline` para mostrar el modelo, la rama de Git y el porcentaje de contexto usado.
- **E4.X5 — Hook de calidad.** Crea un hook `Stop` que ejecute `npm test` y, si fallan los tests, devuelva código 2 con el error para que Claude siga trabajando hasta arreglarlos. (Cuidado con los bucles infinitos: lee en la documentación el campo `stop_hook_active`.)

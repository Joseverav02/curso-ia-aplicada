# Preparación del equipo (Windows)

Haz esto **antes del primer día**. Te llevará entre 20 y 40 minutos. Si algo falla, no te preocupes: apunta el mensaje de error exacto y lo resolvemos en clase.

## Qué vas a instalar y para qué

| Herramienta | Para qué la usamos |
|---|---|
| **Windows Terminal** | La ventana donde escribirás comandos (en Windows 11 ya viene instalada) |
| **Git for Windows** | Guarda versiones de tu trabajo y permite deshacer. Claude Code lo usa por debajo |
| **Node.js LTS** | Lo necesitan los servidores MCP del día 5 y los tests de los ejercicios |
| **Visual Studio Code** | Editor para ver y revisar los archivos que crea Claude |
| **Claude Code** | El agente de IA con el que trabajaremos desde el día 3 |

Necesitas además una **cuenta de Claude Pro** (o superior) activa. El plan gratuito no incluye Claude Code.

---

## Paso 1. Abre PowerShell

1. Pulsa la tecla `Windows`, escribe **Terminal** y abre **Terminal** (Windows Terminal).
2. Comprueba que la pestaña dice **PowerShell** (no «Símbolo del sistema»).

> **¿Qué es esto?** Una terminal es una forma de hablar con el ordenador escribiendo órdenes en lugar de hacer clic. El día 3 lo veremos con calma.

## Paso 2. Instala Git, Node.js y VS Code con winget

`winget` es el «instalador de aplicaciones» de Windows desde la terminal. Copia y pega **cada línea por separado** y pulsa `Enter`. Acepta los permisos que te pida Windows.

```powershell
winget install --id Git.Git -e --source winget
```

```powershell
winget install --id OpenJS.NodeJS.LTS -e --source winget
```

```powershell
winget install --id Microsoft.VisualStudioCode -e --source winget
```

Si `winget` no funciona en tu equipo, descarga los instaladores desde las webs oficiales y acepta las opciones por defecto:

- Git: https://git-scm.com/downloads/win
- Node.js (versión **LTS**): https://nodejs.org
- VS Code: https://code.visualstudio.com

**Cierra la terminal y vuelve a abrirla** para que reconozca los programas nuevos.

## Paso 3. Instala Claude Code

En PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Este es el instalador oficial. No necesita permisos de administrador y se actualiza solo en segundo plano.

**Alternativa** si tu equipo bloquea el comando anterior:

```powershell
winget install Anthropic.ClaudeCode
```

(Con winget no se actualiza solo: para actualizar usa `winget upgrade Anthropic.ClaudeCode`.)

**Cierra la terminal y vuelve a abrirla.** Después comprueba:

```powershell
claude --version
```

Debe mostrar algo como `2.x.x (Claude Code)`. Si dice que `claude` no se reconoce, mira [Problemas frecuentes](#problemas-frecuentes).

Para un diagnóstico completo:

```powershell
claude doctor
```

## Paso 4. Inicia sesión en Claude Code

1. Crea una carpeta de trabajo para el curso y entra en ella:

   ```powershell
   mkdir $HOME\curso-ia
   ```

   ```powershell
   cd $HOME\curso-ia
   ```

2. Arranca Claude Code:

   ```powershell
   claude
   ```

3. La primera vez te preguntará por el tema de colores y abrirá el navegador para iniciar sesión. Elige **«Claude account with subscription»** (cuenta de Claude con suscripción) e inicia sesión con tu cuenta Pro.
4. Vuelve a la terminal. Si te pregunta si confías en la carpeta, responde que sí.
5. Escribe `hola, ¿qué puedes hacer?` y pulsa `Enter`. Si responde, ¡todo funciona!
6. Para salir, escribe `/exit` o pulsa `Ctrl+D`.

## Paso 5. Configura tu identidad en Git

Git necesita saber tu nombre y correo para firmar los cambios. Usa los tuyos:

```powershell
git config --global user.name "Tu Nombre"
```

```powershell
git config --global user.email "tu@correo.com"
```

```powershell
git config --global init.defaultBranch main
```

## Paso 6. Ejecuta el script de verificación

Desde la carpeta `00-preparacion` del material del curso:

```powershell
powershell -ExecutionPolicy Bypass -File .\verificar-entorno.ps1
```

Todo debería salir en **verde**. Haz una captura y envíasela al profesor.

## Paso 7 (opcional pero recomendado)

- **App de escritorio de Claude** (https://claude.ai/download): incluye el chat y una pestaña «Code» con Claude Code en modo gráfico.
- **Extensión de Claude Code para VS Code**: en VS Code, ve a Extensiones (`Ctrl+Shift+X`), busca «Claude Code» (editor: Anthropic) e instálala.
- **Claude in Chrome**: extensión oficial para Chrome que permite a Claude usar el navegador. La veremos el día 5.
- **Cuenta de GitHub** gratuita (https://github.com): útil el día 5 y para el proyecto final.

---

## Problemas frecuentes

**`claude : El término 'claude' no se reconoce...`**
Cierra **todas** las terminales y abre una nueva. Si sigue fallando, el instalador deja el programa en `%USERPROFILE%\.local\bin`. Añádelo al PATH:

```powershell
[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path","User") + ";$env:USERPROFILE\.local\bin", "User")
```

Cierra y abre la terminal de nuevo.

**`irm : El término 'irm' no se reconoce...`**
Estás en CMD (Símbolo del sistema), no en PowerShell. Abre una pestaña de PowerShell.

**`... la ejecución de scripts está deshabilitada en este sistema`**
Ejecuta el script así: `powershell -ExecutionPolicy Bypass -File .\verificar-entorno.ps1`

**Claude Code dice que no encuentra Git Bash**
Git no está instalado o está en una ruta poco habitual. Reinstala Git con las opciones por defecto. Si sigue, pide ayuda en clase.

**El navegador no vuelve a la terminal al iniciar sesión**
Copia la URL que aparece en la terminal y ábrela a mano en el navegador.

**Equipo de empresa con proxy**
Avisa al profesor: puede que IT tenga que permitir `claude.ai`, `api.anthropic.com` y `registry.npmjs.org`.

## Checklist final

- [ ] Abro PowerShell sin problemas
- [ ] `git --version` muestra una versión
- [ ] `node --version` muestra v22 o superior
- [ ] `code --version` muestra una versión
- [ ] `claude --version` muestra una versión
- [ ] He iniciado sesión en Claude Code con mi cuenta Pro y me ha respondido
- [ ] He configurado mi nombre y correo en Git
- [ ] El script `verificar-entorno.ps1` sale todo en verde

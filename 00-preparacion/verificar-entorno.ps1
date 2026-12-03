# verificar-entorno.ps1
# Comprueba que el equipo tiene todo lo necesario para el curso de IA aplicada.
# Uso: powershell -ExecutionPolicy Bypass -File .\verificar-entorno.ps1

$ErrorActionPreference = 'SilentlyContinue'
$resultados = @()

function Test-Herramienta {
    param(
        [string]$Nombre,
        [string]$Comando,
        [string[]]$Argumentos,
        [string]$Ayuda
    )
    $cmd = Get-Command $Comando -ErrorAction SilentlyContinue
    if (-not $cmd) {
        return [pscustomobject]@{ Herramienta = $Nombre; Estado = 'FALTA'; Detalle = $Ayuda }
    }
    $salida = (& $Comando @Argumentos 2>&1 | Select-Object -First 1) -as [string]
    return [pscustomobject]@{ Herramienta = $Nombre; Estado = 'OK'; Detalle = $salida.Trim() }
}

Write-Host ''
Write-Host '=== Verificacion del entorno - Curso IA Aplicada ===' -ForegroundColor Cyan
Write-Host ''

$resultados += Test-Herramienta -Nombre 'Git'         -Comando 'git'    -Argumentos @('--version') -Ayuda 'Instala Git: winget install --id Git.Git -e'
$resultados += Test-Herramienta -Nombre 'Node.js'     -Comando 'node'   -Argumentos @('--version') -Ayuda 'Instala Node LTS: winget install --id OpenJS.NodeJS.LTS -e'
$resultados += Test-Herramienta -Nombre 'npx'         -Comando 'npx'    -Argumentos @('--version') -Ayuda 'Se instala con Node.js'
$resultados += Test-Herramienta -Nombre 'VS Code'     -Comando 'code'   -Argumentos @('--version') -Ayuda 'Instala VS Code: winget install --id Microsoft.VisualStudioCode -e'
$resultados += Test-Herramienta -Nombre 'Claude Code' -Comando 'claude' -Argumentos @('--version') -Ayuda 'Instala Claude Code: irm https://claude.ai/install.ps1 | iex'

# Version minima de Node: 22
$node = $resultados | Where-Object { $_.Herramienta -eq 'Node.js' -and $_.Estado -eq 'OK' }
if ($node) {
    $mayor = [int](($node.Detalle -replace '^v','').Split('.')[0])
    if ($mayor -lt 22) {
        $node.Estado = 'AVISO'
        $node.Detalle = "$($node.Detalle) (se recomienda v22 o superior)"
    }
}

# Identidad de Git
$gitNombre = git config --global user.name
$gitCorreo = git config --global user.email
if ($gitNombre -and $gitCorreo) {
    $resultados += [pscustomobject]@{ Herramienta = 'Identidad Git'; Estado = 'OK'; Detalle = "$gitNombre <$gitCorreo>" }
} else {
    $resultados += [pscustomobject]@{ Herramienta = 'Identidad Git'; Estado = 'FALTA'; Detalle = 'git config --global user.name "Tu Nombre"  y  git config --global user.email "tu@correo.com"' }
}

# Git Bash (Claude Code lo usa para ejecutar comandos)
$rutasBash = @(
    "$env:ProgramFiles\Git\bin\bash.exe",
    "${env:ProgramFiles(x86)}\Git\bin\bash.exe",
    "$env:LOCALAPPDATA\Programs\Git\bin\bash.exe"
)
$bash = $rutasBash | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($bash) {
    $resultados += [pscustomobject]@{ Herramienta = 'Git Bash'; Estado = 'OK'; Detalle = $bash }
} else {
    $resultados += [pscustomobject]@{ Herramienta = 'Git Bash'; Estado = 'AVISO'; Detalle = 'No encontrado en la ruta habitual. Claude Code usara PowerShell.' }
}

# Sesion de Claude Code iniciada (existe la carpeta de configuracion)
if (Test-Path "$env:USERPROFILE\.claude") {
    $resultados += [pscustomobject]@{ Herramienta = 'Config. Claude'; Estado = 'OK'; Detalle = "$env:USERPROFILE\.claude existe" }
} else {
    $resultados += [pscustomobject]@{ Herramienta = 'Config. Claude'; Estado = 'AVISO'; Detalle = 'Ejecuta "claude" una vez e inicia sesion' }
}

# Conectividad basica
foreach ($dominio in @('claude.ai', 'api.anthropic.com', 'registry.npmjs.org')) {
    $ok = Test-NetConnection -ComputerName $dominio -Port 443 -InformationLevel Quiet -WarningAction SilentlyContinue
    $resultados += [pscustomobject]@{
        Herramienta = "Red: $dominio"
        Estado      = $(if ($ok) { 'OK' } else { 'FALTA' })
        Detalle     = $(if ($ok) { 'Accesible' } else { 'No accesible (proxy o cortafuegos?)' })
    }
}

foreach ($r in $resultados) {
    $color = switch ($r.Estado) { 'OK' { 'Green' } 'AVISO' { 'Yellow' } default { 'Red' } }
    Write-Host ('[{0,-5}] {1,-24} {2}' -f $r.Estado, $r.Herramienta, $r.Detalle) -ForegroundColor $color
}

Write-Host ''
$fallos = @($resultados | Where-Object { $_.Estado -eq 'FALTA' }).Count
if ($fallos -eq 0) {
    Write-Host 'Todo listo para el curso. Haz una captura de esta pantalla.' -ForegroundColor Green
} else {
    Write-Host "Hay $fallos elemento(s) por resolver. Revisa instalacion-windows.md o pide ayuda." -ForegroundColor Red
}
Write-Host ''

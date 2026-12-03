<#
.SYNOPSIS
  Programa el informe diario del log (informe-log.ps1) con el Programador de tareas de Windows.

.DESCRIPTION
  Crea una tarea que se ejecuta cada día a la hora indicada, con tu usuario y solo
  cuando tienes la sesión iniciada (así Claude Code usa tu inicio de sesión de Claude).

  Comandos útiles después:
    Start-ScheduledTask      -TaskName 'Curso IA - Informe diario'   # ejecutarla ahora para probar
    Get-ScheduledTaskInfo    -TaskName 'Curso IA - Informe diario'   # última ejecución y resultado
    Unregister-ScheduledTask -TaskName 'Curso IA - Informe diario' -Confirm:$false   # borrarla

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\programar-tarea.ps1 -Hora 08:00
#>
param(
    [string]$Hora   = '08:00',
    [string]$Nombre = 'Curso IA - Informe diario'
)

$script  = Join-Path $PSScriptRoot 'informe-log.ps1'
$carpeta = $PSScriptRoot

if (-not (Test-Path $script)) { Write-Error "No encuentro $script"; exit 1 }
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
    Write-Error 'No encuentro el comando claude en el PATH. Instala Claude Code antes de programar la tarea.'
    exit 1
}

$accion = New-ScheduledTaskAction `
    -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$script`" -NoAbrir" `
    -WorkingDirectory $carpeta

$disparador = New-ScheduledTaskTrigger -Daily -At $Hora

$ajustes = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 15)

Register-ScheduledTask `
    -TaskName $Nombre `
    -Description 'Genera cada mañana un informe HTML de incidencias del log con Claude Code (curso de IA aplicada).' `
    -Action $accion `
    -Trigger $disparador `
    -Settings $ajustes `
    -Force | Out-Null

Write-Host "Tarea '$Nombre' programada todos los días a las $Hora." -ForegroundColor Green
Write-Host "Pruébala ahora con:  Start-ScheduledTask -TaskName '$Nombre'"
Write-Host "Los informes se guardarán en: $carpeta"

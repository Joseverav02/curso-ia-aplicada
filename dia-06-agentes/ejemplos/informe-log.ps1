<#
.SYNOPSIS
  Genera un informe HTML de incidencias a partir de un log de aplicación,
  usando Claude Code en modo headless.

.DESCRIPTION
  1. Filtra del log solo las líneas WARN y ERROR (menos tokens, menos coste, menos ruido).
  2. Se las pasa a Claude por la entrada estándar.
  3. Claude devuelve una página HTML autocontenida que se guarda en disco y se abre.

  Ideal para programarlo cada mañana con el Programador de tareas (ver programar-tarea.ps1).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\informe-log.ps1
#>
param(
    [string]$Log    = (Join-Path $PSScriptRoot '..\datos\app.log'),
    [string]$Salida = (Join-Path $PSScriptRoot ("informe-{0:yyyy-MM-dd}.html" -f (Get-Date))),
    [string]$Modelo = 'sonnet',
    [switch]$NoAbrir
)

$utf8 = New-Object System.Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8
$OutputEncoding = $utf8

if (-not (Test-Path $Log)) { Write-Error "No existe el log: $Log"; exit 1 }

# Paso 1 (determinista, sin IA): filtrar lo relevante
$lineas = Get-Content -Path $Log -Encoding UTF8
$relevantes = $lineas | Where-Object { $_ -match '\s(WARN|ERROR)\s' }
Write-Host "Log: $($lineas.Count) líneas; $($relevantes.Count) avisos y errores enviados a Claude."

# Paso 2 (IA): analizar y redactar
$instrucciones = @"
Eres un ingeniero de guardia. Recibes por la entrada estándar las líneas WARN y ERROR del log de hoy de una aplicación web
(servicios: auth, orders, billing, search, notifications). El log completo tiene $($lineas.Count) líneas.

Genera un informe como UNA página HTML autocontenida (CSS dentro de una etiqueta style, sin JavaScript ni recursos externos),
en español, legible para responsables no técnicos. Debe incluir:
1. Resumen ejecutivo de 3 frases con el estado general (verde, ámbar o rojo).
2. Tabla de incidencias agrupadas por causa: servicio, mensaje, número de apariciones, primera y última hora, gravedad.
3. Cronología de los incidentes graves (por ejemplo, ventanas de tiempo con muchos errores seguidos).
4. Hipótesis de causa para cada incidencia y siguiente paso recomendado.
5. Una sección Qué vigilar mañana.

Cuenta las apariciones con exactitud a partir de las líneas recibidas; no inventes datos que no estén en el log.
Responde SOLO con el HTML, empezando por <!DOCTYPE html>, sin bloques de código ni texto adicional.
"@

$html = ($relevantes -join "`n") | claude -p $instrucciones --model $Modelo
if ($LASTEXITCODE -ne 0) { Write-Error 'Claude no pudo generar el informe'; exit 1 }

# Limpieza defensiva por si el modelo añade un bloque de código
$html = ($html | Out-String).Trim()
$html = $html -replace '^```(html)?\s*', '' -replace '\s*```$', ''

[IO.File]::WriteAllText($Salida, $html, $utf8)
Write-Host "Informe guardado en $Salida" -ForegroundColor Green
if (-not $NoAbrir) { Start-Process $Salida }

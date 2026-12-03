<#
.SYNOPSIS
  Genera actas para todas las notas de reunión que aún no tienen acta.

.DESCRIPTION
  Recorre notas\*.txt y, para cada archivo sin su correspondiente actas\<nombre>.md,
  ejecuta la skill /acta en modo headless (claude -p). La skill genera el acta y la
  verifica con el subagente verificador-acta.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\procesar-notas.ps1
#>
param([string]$Modelo = 'sonnet')

$utf8 = New-Object System.Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8
$OutputEncoding = $utf8

Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force 'actas' | Out-Null

$pendientes = Get-ChildItem 'notas\*.txt' | Where-Object { -not (Test-Path ("actas\{0}.md" -f $_.BaseName)) }
if (-not $pendientes) { Write-Host 'No hay notas pendientes: todas tienen acta.' -ForegroundColor Green; exit 0 }

foreach ($nota in $pendientes) {
    Write-Host "Procesando $($nota.Name)..." -ForegroundColor Cyan
    # acceptEdits: puede crear y editar archivos dentro del proyecto sin preguntar.
    # Las reglas deny de .claude/settings.json impiden que toque la carpeta notas.
    claude -p "/acta notas/$($nota.Name)" `
        --model $Modelo `
        --permission-mode acceptEdits `
        --allowedTools 'Read,Glob,Grep,Write,Edit,Agent,Task'
    if ($LASTEXITCODE -ne 0) { Write-Warning "Falló $($nota.Name)" }
    Write-Host ''
}

Write-Host 'Actas disponibles:' -ForegroundColor Green
Get-ChildItem 'actas\*.md' | ForEach-Object { "  $($_.Name)" }

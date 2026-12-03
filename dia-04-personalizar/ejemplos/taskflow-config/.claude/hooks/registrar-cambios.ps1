# Hook PostToolUse (Edit|Write): registra cada archivo modificado por Claude
# en .claude/registro-cambios.log (fecha, herramienta y archivo).

try {
    $entrada = [Console]::In.ReadToEnd() | ConvertFrom-Json
} catch {
    exit 0
}

$raiz = if ($env:CLAUDE_PROJECT_DIR) { $env:CLAUDE_PROJECT_DIR } else { $entrada.cwd }
$log = Join-Path $raiz '.claude\registro-cambios.log'

$fecha = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
$herramienta = $entrada.tool_name
$archivo = $entrada.tool_input.file_path

if ($archivo) {
    "$fecha`t$herramienta`t$archivo" | Out-File -FilePath $log -Append -Encoding utf8
}
exit 0

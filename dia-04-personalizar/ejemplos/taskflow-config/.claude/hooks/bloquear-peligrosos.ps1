# Hook PreToolUse: bloquea comandos destructivos antes de que se ejecuten.
# Recibe por stdin el JSON del evento. Sale con código 2 para bloquear;
# el texto de stderr se le muestra a Claude como motivo.

$ErrorActionPreference = 'Stop'

try {
    $entrada = [Console]::In.ReadToEnd() | ConvertFrom-Json
} catch {
    exit 0   # Si no podemos leer la entrada, no bloqueamos (error no bloqueante)
}

$comando = [string]$entrada.tool_input.command
if (-not $comando) { exit 0 }

# Patrones prohibidos (comparación sin distinguir mayúsculas)
$peligrosos = @(
    'rm -rf',
    'rm -fr',
    'Remove-Item * -Recurse',
    'Remove-Item -Recurse',
    'rd /s',
    'rmdir /s',
    'git push --force',
    'git push -f',
    'git reset --hard',
    'git clean -f',
    'Format-Volume',
    'del /s'
)

foreach ($patron in $peligrosos) {
    if ($comando -like "*$patron*") {
        [Console]::Error.WriteLine(
            "BLOQUEADO por la política del proyecto: el comando contiene '$patron'. " +
            "No intentes rodear este bloqueo. Explica al usuario qué querías hacer y propón una alternativa segura " +
            "(por ejemplo, 'git stash' en lugar de 'git reset --hard')."
        )
        exit 2
    }
}

exit 0

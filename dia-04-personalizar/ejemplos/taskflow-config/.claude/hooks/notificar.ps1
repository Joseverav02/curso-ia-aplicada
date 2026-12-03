# Hook Stop / Notification: avisa con un sonido cuando Claude termina
# o necesita tu atención. Útil si cambias de ventana mientras trabaja.

$entrada = $null
try { $entrada = [Console]::In.ReadToEnd() | ConvertFrom-Json } catch { }

if ($entrada -and $entrada.hook_event_name -eq 'Notification') {
    [System.Media.SystemSounds]::Exclamation.Play()   # necesita tu atención
} else {
    [System.Media.SystemSounds]::Asterisk.Play()      # ha terminado
}

# Dar tiempo a que suene antes de que el proceso termine
Start-Sleep -Milliseconds 700
exit 0

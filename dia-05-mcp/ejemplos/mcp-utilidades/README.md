# mcp-utilidades

Servidor MCP de ejemplo del curso (día 5). Expone tres herramientas:

| Herramienta | Qué hace | Parámetros |
|---|---|---|
| `validar_dni` | Comprueba la letra de control de un DNI o NIE español | `documento` |
| `generar_personas` | Genera personas ficticias (nombre, DNI válido, correo, teléfono, fecha de nacimiento, ciudad) | `cantidad` (1–200), `semilla` (opcional) |
| `dias_laborables` | Cuenta días laborables entre dos fechas, descontando festivos | `desde`, `hasta` (AAAA-MM-DD), `festivos` (opcional) |

## Instalar

```powershell
cd ruta\a\mcp-utilidades
npm install
```

## Probar con el Inspector

```powershell
npm run inspector
```

## Conectar a Claude Code

Usa la ruta **completa** al archivo:

```powershell
claude mcp add utilidades -- node C:\ruta\completa\a\mcp-utilidades\servidor.mjs
```

Después, en Claude Code:

> ¿Cuántos días laborables hay entre el 1 y el 31 de diciembre de 2026 si el 8 y el 25 son festivos?
> Genérame 5 personas de prueba con la semilla 42.
> ¿Es válido el DNI 12345678A?

## Verificado

Probado con `@modelcontextprotocol/sdk` 1.32.2 y Node.js 22 en Windows: con un cliente MCP (listar y llamar a las tres herramientas) y desde Claude Code en modo headless.

Valores de referencia:
- `12345678Z` → válido. `12345678A` → no válido (la letra esperada es Z). `X1234567L` → NIE válido.
- Diciembre de 2026 con festivos el 8 y el 25 → 21 días laborables.
- Enero de 2027 con festivos el 1 y el 6 → 19 días laborables.

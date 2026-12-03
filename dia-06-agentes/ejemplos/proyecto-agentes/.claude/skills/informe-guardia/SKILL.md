---
name: informe-guardia
description: Genera el informe de guardia del día cruzando el log de la aplicación con los tickets de soporte (patrón orquestador con trabajadores en paralelo). Úsala cuando el usuario pida el informe de guardia, el estado del día o relacionar errores con tickets.
disable-model-invocation: true
---

# Informe de guardia (orquestador + trabajadores en paralelo)

Tú eres el **orquestador**. No analices los datos tú mismo: reparte el trabajo y combina los resultados.

## Paso 1 — Lanzar en paralelo

Lanza a la vez, en un único paso:

- El subagente **analista-log**, sobre `datos/app.log`.
- Un subagente de propósito general que lea `datos/tickets/` y devuelva una tabla: ID, asunto, qué le pasa al cliente, hora o detalles técnicos que mencione.

## Paso 2 — Correlacionar

Con los dos resultados, busca relaciones entre tickets y errores del log (mismo servicio, mismo síntoma, misma franja horaria). Para cada relación, indica la evidencia concreta (línea del log o dato del ticket). No inventes relaciones sin evidencia: si no hay relación clara, dilo.

## Paso 3 — Informe

Escribe `informe-guardia.md` con:

1. Estado general (🟢 / 🟠 / 🔴) y resumen de 3 frases.
2. Tabla de correlaciones: incidencia del log ↔ tickets afectados ↔ evidencia.
3. Tickets sin relación con el log.
4. Errores del log que aún no han generado tickets (posibles problemas silenciosos).
5. Tres acciones recomendadas, priorizadas.

Muestra el resumen al usuario.

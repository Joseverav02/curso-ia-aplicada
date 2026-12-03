# Día 7 — Ejercicios

> El día 7 es sobre todo para el **proyecto final** ([`enunciado.md`](enunciado.md)). Estos ejercicios cortos se hacen en la primera hora, junto con la teoría.

---

## E7.1 — Auditoría de seguridad de tu propio trabajo ⏱ 15 min · ⭐⭐

Revisa con ojos críticos lo que has construido esta semana (TaskFlow, tus skills y hooks, tu servidor MCP, tus scripts):

1. Abre Claude Code en tu carpeta `curso-ia` y pide:

   > Actúa como auditor de seguridad. Revisa las carpetas de este directorio (código, `.claude/`, `.mcp.json`, scripts) en busca de: secretos o claves, permisos excesivos, hooks o scripts peligrosos, código vulnerable (XSS, inyección), datos personales y riesgos de prompt injection en los agentes. Prioriza los hallazgos y propón cómo corregir cada uno. No cambies nada.

2. ¿Qué ha encontrado? ¿Estás de acuerdo?
3. Aplica a tu **proyecto final** la pregunta de la tríada letal: ¿tiene acceso a datos privados? ¿Lee contenido no confiable? ¿Puede comunicarse con el exterior? Si tiene las tres, rompe una.

---

## E7.2 — Debate: dilemas reales ⏱ 15 min · ⭐

En grupos de 3–4, elegid un dilema, discutidlo 8 minutos y compartid vuestra conclusión en 1 minuto.

1. **El agente de soporte.** Tu empresa quiere que un agente responda automáticamente a los clientes sin revisión humana, porque «el 95 % de las respuestas son buenas». ¿Qué opinas? ¿Qué condiciones pondrías?
2. **El código que nadie entiende.** Un compañero entrega cada semana el doble de funcionalidades usando IA, pero cuando hay un fallo no sabe explicar su propio código. ¿Es un problema? ¿Qué haríais como equipo?
3. **Datos de clientes.** Para analizar mejor las incidencias, un compañero propone subir el CRM completo a una herramienta de IA con su cuenta personal «porque es más rápido que pedir permiso». ¿Qué riesgos hay? ¿Qué alternativa propondríais?
4. **¿Hay que decirlo?** Un informe para un cliente lo ha redactado en un 80 % la IA y lo ha revisado una persona. ¿Hay que informar al cliente? ¿Y si fuera un 20 %?
5. **El empleo.** «La IA hará que necesitemos la mitad de personas en el equipo de calidad.» ¿Estáis de acuerdo? ¿Qué habilidades serán más valiosas dentro de 3 años?

---

## E7.3 — Una política de uso de IA en una página ⏱ 15 min · ⭐⭐

Con Claude.ai, redacta una **política de uso de IA generativa** para un equipo de desarrollo de software de 20 personas.

1. Usa lo aprendido sobre prompts: rol, contexto (tamaño del equipo, herramientas, tipo de datos), tarea, formato (una página, apartados) y restricciones.
2. Debe cubrir: herramientas aprobadas, datos permitidos y prohibidos, responsabilidad y verificación, transparencia, uso de agentes (permisos, revisión), secretos, propiedad intelectual y a quién preguntar.
3. Pide después a Claude que la **critique** como lo haría el responsable de protección de datos y como lo haría un desarrollador que quiere ir rápido. Integra lo razonable.
4. Pide un **resumen en 5 reglas** para colgar en la pared (o un Artifact visual).

---

## Proyecto final ⏱ 2 h

Ver [`enunciado.md`](enunciado.md). Si necesitas ideas: [`ideas-proyectos.md`](ideas-proyectos.md). Para ver cómo podría quedar: [`ejemplo-resuelto/`](ejemplo-resuelto/).

**Plan sugerido para las 2 horas:**

| Tiempo | Qué hacer |
|---|---|
| 0:00–0:10 | Repasa tu canvas del E6.6. Define el **mínimo viable** (3 piezas) |
| 0:10–1:10 | Construye el mínimo viable. Commit cuando funcione. **Graba una demo** |
| 1:10–1:40 | Amplía: una pieza más, mejores datos de demo, verificación |
| 1:40–2:00 | README, canvas actualizado y ensayo de la presentación de 5 minutos |

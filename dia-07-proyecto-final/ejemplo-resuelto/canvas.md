# Agent Canvas — Asistente de reuniones

| Bloque | Respuesta |
|---|---|
| **1. Objetivo** | Convertir notas desordenadas de reuniones en actas claras con decisiones, acciones (responsable y fecha) y temas abiertos, para todo el equipo |
| **2. Disparador** | Yo, al terminar una reunión (`/acta`), o en lote al final del día (`procesar-notas.ps1`) |
| **3. Entradas** | Archivo de notas en texto (`notas/*.txt`). Fecha de la reunión en el nombre o en la primera línea |
| **4. Herramientas** | Sí: leer archivos, escribir en `actas/`, delegar en el verificador. No: modificar `notas/`, comandos de terminal, red |
| **5. Patrón** | Encadenamiento (leer → rellenar plantilla → guardar) + evaluador-optimizador (generar ↔ verificar, máx. 2 rondas) |
| **6. Salida** | `actas/<nombre>.md` con la plantilla del equipo + resumen en pantalla |
| **7. Verificación** | Subagente verificador de solo lectura; revisión humana del acta antes de compartirla |
| **8. Humano en el bucle** | La persona que organiza la reunión revisa el acta y la comparte ella misma |
| **9. Riesgos y límites** | Inventar datos (→ verificador y «Sin asignar»); perder notas (→ `deny`); datos sensibles (→ herramienta aprobada); máx. 2 rondas de corrección |
| **10. Coste y valor** | De 15–20 min a 2 min de revisión por reunión. Unos céntimos de uso por acta |

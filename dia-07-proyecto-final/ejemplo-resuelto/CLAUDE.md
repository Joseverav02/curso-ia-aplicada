# Asistente de reuniones

Convierte notas de reuniones (`notas/*.txt`) en actas verificadas (`actas/*.md`).

## Piezas
- Skill `/acta <archivo>`: genera el acta con la plantilla y la verifica.
- Subagente `verificador-acta`: comprueba que el acta es fiel a las notas (solo lectura).
- `procesar-notas.ps1`: procesa en lote todas las notas que aún no tienen acta (modo headless).

## Normas
- Nunca inventes datos que no estén en las notas: lo dudoso va a «Temas abiertos».
- Fechas siempre en formato AAAA-MM-DD.
- No modifiques nunca los archivos de `notas/`: son la fuente original.
- Todo en español.

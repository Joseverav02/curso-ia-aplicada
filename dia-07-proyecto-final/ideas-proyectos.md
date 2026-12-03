# Ideas para el proyecto final

Si no tienes un problema propio, elige uno de estos. Cada idea indica las piezas que encajan de forma natural y una versión mínima para asegurar que llegas a la demo.

## Desarrollo y calidad de software

### 1. Asistente de reportes de bug
Convierte descripciones desordenadas («al pagar no va») en reportes completos, pregunta lo que falta y los guarda con formato estándar.
- **Piezas:** skill con plantilla · prompt evaluado con 10 casos · subagente revisor del reporte · (opcional) MCP de GitHub o Jira para crear el issue.
- **Mínimo viable:** skill + prompt evaluado + CLAUDE.md.

### 2. Generador de checklists de pruebas desde historias de usuario
A partir de una historia de usuario, genera casos de prueba (positivos, negativos, límite, accesibilidad) en una tabla y un CSV importable.
- **Piezas:** skill · subagente crítico que busca huecos · script headless que procesa una carpeta de historias · Artifact para visualizar la cobertura.

### 3. Explorador web automático con informe
Recorre los flujos principales de una web de práctica con Playwright MCP y genera un informe con capturas de lo que funciona y lo que no.
- **Piezas:** MCP Playwright · skill con la lista de flujos · subagente que redacta el informe · hook que guarda un registro.

### 4. Notas de versión automáticas
Genera notas de versión para clientes y para el equipo de soporte en cada release.
- **Piezas:** skill · evaluador-optimizador (redactor + revisor de tono) · `claude -p` en un script que se lanza al crear una etiqueta.

### 5. Revisor de pull requests del equipo
Un sistema de 3 revisores en paralelo (seguridad, accesibilidad, legibilidad) con votación y un informe unificado.
- **Piezas:** 3 subagentes · skill orquestadora · hook que bloquea el commit si hay hallazgos críticos.

## Productividad y equipo

### 6. Asistente de reuniones
Convierte notas de reuniones en actas con decisiones, acciones, responsables y fechas, y verifica que no se inventa nada. *(Ver el [ejemplo resuelto](ejemplo-resuelto/).)*

### 7. Onboarding de un proyecto
Un Project de Claude.ai y un CLAUDE.md que permiten a una persona nueva entender un proyecto en una hora, con un quiz interactivo (Artifact) para comprobarlo.

### 8. Triaje del buzón de soporte
Clasifica tickets o correos, detecta urgencias y prepara borradores de respuesta revisados.
- **Piezas:** workflow headless de clasificación · evaluador-optimizador · reglas contra inyección.

### 9. Informe semanal automático
Cada lunes, un informe con lo que pasó la semana anterior (commits, tickets cerrados, errores en logs) para el equipo.
- **Piezas:** script headless · tarea programada · subagentes en paralelo por fuente de datos.

### 10. Glosario y documentación viva
Un servidor MCP propio con el glosario del equipo y una skill que mantiene la documentación al día a partir del código.

## Herramientas para ti

### 11. Tu kit personal de Claude Code
Un plugin con tus skills, subagentes y hooks para tu forma de trabajar, documentado y listo para compartir.

### 12. Dashboard de algo que te importe
Una app (con Claude Code) o un Artifact que visualice datos que consultas a menudo (horas, gastos, entrenamientos, lecturas…), con importación desde CSV.

### 13. Comparador de documentos
Compara dos versiones de un documento (contrato, especificación, política) y genera un resumen de cambios con su impacto.
- **Piezas:** skill · prompt evaluado con pares de documentos · Artifact para visualizar diferencias.

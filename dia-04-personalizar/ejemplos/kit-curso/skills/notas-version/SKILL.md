---
name: notas-version
description: Genera notas de versión para usuarios finales a partir de los commits del repositorio y las guarda en NOTAS-VERSION.md. Úsala cuando el usuario pida notas de versión, un changelog, un resumen de lo publicado o qué hay de nuevo en esta versión.
argument-hint: "[desde-commit-o-etiqueta]"
---

# Notas de versión para usuarios

## Pasos

1. Obtén los commits:
   - Si el usuario indica un punto de partida (`$ARGUMENTS`), usa `git log --oneline $ARGUMENTS..HEAD`.
   - Si no, usa `git log --oneline -20`.
2. Para cada commit, decide si **lo nota un usuario de la app**. Descarta:
   - Refactorizaciones, cambios de estructura interna, dependencias, configuración.
   - Tests y cambios en la documentación técnica.
   Si dudas, revisa el diff del commit con `git show --stat <hash>`.
3. Clasifica lo que queda en: Novedades, Correcciones y Mejoras.
4. Redacta siguiendo exactamente la plantilla de [plantilla.md](plantilla.md):
   - Lenguaje de usuario, sin jerga técnica (nada de «endpoint», «refactor», «null»).
   - Cada punto en una frase que empiece por lo que el usuario puede hacer o lo que ha mejorado para él.
5. Guarda el resultado en `NOTAS-VERSION.md` en la raíz del proyecto (si existe, añade la nueva versión **arriba**).
6. Muestra al usuario el texto generado y la lista de commits que has descartado, con el motivo, para que pueda revisarlo.

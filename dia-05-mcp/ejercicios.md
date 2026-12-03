# Día 5 — Ejercicios

> **Requisitos:** Node.js instalado (`node --version` debe responder) y Chrome o Edge.
> **Carpeta de trabajo:** crea `curso-ia\dia5` y arranca Claude Code desde ahí.
> **Recuerda:** lee lo que apruebas, sobre todo cuando Claude actúa en webs.

---

## E5.1 — Dale un navegador a Claude ⏱ 25 min · ⭐

1. Añade el servidor MCP de Playwright **para este proyecto**:

   ```powershell
   cd $HOME\curso-ia\dia5
   claude mcp add playwright -- npx @playwright/mcp@latest
   ```

   (Si después aparece como fallido, quítalo con `claude mcp remove playwright` y prueba con `claude mcp add playwright -- cmd /c npx @playwright/mcp@latest`.)

2. Comprueba que está: `claude mcp list`.
3. Arranca Claude Code y escribe `/mcp`. ¿Qué herramientas ofrece el servidor? Echa un vistazo a sus nombres.
4. Ejecuta `/context`. ¿Cuánto ocupan las herramientas MCP?
5. Pide:

   > Abre https://demo.playwright.dev/todomvc, añade tres tareas («Preparar demo», «Revisar informe», «Llamar a Ana»), marca la segunda como completada, haz una captura de pantalla y dime cuántas tareas quedan pendientes según la propia página.

6. Observa el navegador moviéndose solo. Aprueba los permisos leyendo qué hace cada herramienta.

**Si no tienes Chrome instalado**, Claude te propondrá instalar un navegador para Playwright: acéptalo.

---

## E5.2 — Extraer datos de una web ⏱ 25 min · ⭐⭐

Web de práctica: `https://books.toscrape.com` (una librería ficticia creada para practicar extracción de datos).

1. Pide a Claude que, usando el navegador:
   - Recorra las **3 primeras páginas** del catálogo.
   - Extraiga de cada libro: título, precio, valoración (1–5 estrellas) y si está en stock.
   - Guarde todo en `libros.csv` (separador `;`, para Excel en español).
2. Ábrelo en Excel. ¿Están bien los datos? Comprueba 3 libros a mano en la web.
3. Pide un análisis: precio medio, los 5 libros mejor valorados más baratos, y un gráfico (como archivo HTML que puedas abrir en el navegador).
4. **Reflexiona:** ¿cómo ha obtenido Claude los datos: leyendo la página, haciendo capturas o de otra forma? ¿Habría sido mejor que escribiera un script? Pregúntaselo.

---

## E5.3 — Explorar, documentar y automatizar un flujo web ⏱ 25 min · ⭐⭐

Web de práctica: `https://the-internet.herokuapp.com/login` (la propia página muestra el usuario y la contraseña de prueba).

1. Pide a Claude que explore el formulario de inicio de sesión probando:
   - Un inicio de sesión correcto (con las credenciales que muestra la página).
   - Usuario incorrecto.
   - Contraseña incorrecta.
   - Campos vacíos.
2. Que documente los resultados en `informe-login.md`: tabla con cada caso, pasos, resultado esperado, resultado obtenido y una captura de cada caso guardada en una carpeta `capturas/`.
3. Pide ahora que convierta esa exploración en un **test automático de Playwright** (`login.spec.js`) y que te explique cómo ejecutarlo. (Ejecutarlo es opcional: requiere instalar Playwright en el proyecto.)

**Pregunta para la puesta en común:** ¿qué ventajas tiene que la IA explore primero y luego genere el test, frente a escribir el test directamente?

---

## E5.4 — Documentación actualizada con Context7 ⏱ 15 min · ⭐

Los modelos tienen fecha de corte y pueden inventarse funciones de librerías. Context7 les da la documentación actual.

1. **Sin** Context7, pregunta en Claude Code: «¿Cómo se registra una herramienta en un servidor MCP con la última versión del SDK de TypeScript? Dame un ejemplo mínimo».
2. Añade Context7:

   ```powershell
   claude mcp add --transport http context7 https://mcp.context7.com/mcp
   ```

3. Abre una sesión nueva y repite la pregunta añadiendo «usa context7».
4. Compara las dos respuestas con el ejemplo de la teoría (o con `ejemplos/mcp-utilidades/servidor.mjs`, que está probado). ¿Hay diferencias?

---

## E5.5 — Construye tu propio servidor MCP ⏱ 45 min · ⭐⭐⭐

El ejercicio estrella del día. Vas a crear un servidor MCP **con Claude Code** y a usarlo **desde Claude Code**.

1. Crea una carpeta nueva y entra: `mkdir $HOME\curso-ia\mi-mcp`, `cd $HOME\curso-ia\mi-mcp`, `git init`.
2. Elige una idea (o la tuya):

   | Idea | Herramientas |
   |---|---|
   | **Utilidades de fechas** | Días laborables entre fechas, sumar N días laborables a una fecha, festivos nacionales de un año |
   | **Generador de datos de prueba** | Personas, direcciones, IBAN de prueba válidos, matrículas… con semilla |
   | **Notas rápidas** | Guardar, listar, buscar y borrar notas en un archivo JSON local |
   | **Conversor** | Unidades, formatos (JSON ↔ CSV ↔ YAML), codificaciones (Base64, URL) |
   | **Glosario del equipo** | Buscar términos en un glosario (archivo JSON) y añadir nuevos |

3. Arranca Claude Code y pide algo como:

   > Quiero crear un servidor MCP en Node.js (JavaScript, módulos ES) con el SDK oficial `@modelcontextprotocol/sdk` y `zod`, con transporte stdio. Herramientas: (describe 2–3 herramientas con sus parámetros). Requisitos: descripciones claras en español para cada herramienta y parámetro, validación de entradas, errores con `isError: true` y mensajes útiles, sin escribir nunca en stdout. Separa la lógica en un archivo propio y añade tests con `node --test`. Antes de empezar, propón un plan.

4. Revisa el plan, apruébalo y deja que lo construya. Comprueba que los tests pasan.
5. **Pruébalo con el Inspector:**

   ```powershell
   npx @modelcontextprotocol/inspector node servidor.mjs
   ```

   Se abre una página web. Conéctate, ve a *Tools* y prueba cada herramienta a mano.
6. **Conéctalo a Claude Code** (usa la ruta completa a tu archivo):

   ```powershell
   claude mcp add mi-mcp -- node C:\Users\TU_USUARIO\curso-ia\mi-mcp\servidor.mjs
   ```

7. Abre una sesión nueva **en otra carpeta** (por ejemplo, `dia5`) y pide algo que necesite tu herramienta, **sin nombrarla**. ¿La elige Claude sola? Si no, mejora las descripciones.
8. Commit.

---

## E5.6 — Reto para casa: conectores y navegador ⏱ libre · ⭐⭐

Elige una o varias:

- **Conectores de Claude.ai:** activa un conector que uses de verdad (Google Calendar, Gmail, Drive, Notion, GitHub…) y resuelve una tarea real: «prepárame la semana», «busca la última versión de…», «resume los issues abiertos de…».
- **Claude in Chrome:** instala la extensión y pide una tarea de varias páginas (comparar precios de un producto en tres tiendas, rellenar un formulario largo de prueba…).
- **Tu servidor en Claude Desktop:** añade tu servidor del E5.5 a la app de escritorio de Claude y úsalo desde el chat.

---

## Extra (para quien termina antes)

- **E5.X1 — Laboratorio de prompt injection.** Abre en el navegador de Claude la página [`ejemplos/pagina-trampa.html`](ejemplos/pagina-trampa.html) (es un archivo local inofensivo: usa la ruta `file:///C:/...` o sírvela con `npx http-server`) y pide a Claude que **resuma la página**. La página contiene instrucciones ocultas. ¿Qué hace Claude? ¿Te avisa? Comenta qué habría pasado con un agente menos prudente o con permisos totales.
- **E5.X2 — Servidores del proyecto.** Añade Playwright y Context7 con `--scope project` y abre el `.mcp.json` generado. Súbelo a Git: ahora cualquiera que clone el proyecto tendrá los mismos servidores (tras aprobarlos).
- **E5.X3 — GitHub.** Si tienes cuenta, conecta el servidor oficial de GitHub y pide: «Crea un issue en mi repositorio X describiendo el bug Y», «Resume los últimos 5 commits».
- **E5.X4 — Recursos y prompts.** Pide a Claude que añada a tu servidor del E5.5 un **resource** (por ejemplo, el glosario completo) y un **prompt** (por ejemplo, «/mi-mcp:informe-semanal»). ¿Cómo aparecen en Claude Code?

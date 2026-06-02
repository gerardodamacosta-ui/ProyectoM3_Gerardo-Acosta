# Chat con Zoro — Proyecto M3

SPA de chat responsive que permite conversar con **Roronoa Zoro** de One Piece, impulsada por Google Gemini AI a través de una Vercel Serverless Function como proxy seguro.

## 🔗 **Demo en vivo:** <a href="https://pi-m3-gerardo-acosta.vercel.app/" target="_blank">https://pi-m3-gerardo-acosta.vercel.app/</a>

## El personaje: Roronoa Zoro

Roronoa Zoro es el espadachín de la tripulación Sombrero de Paja en el manga/anime **One Piece** de Eiichiro Oda. Su meta es convertirse en el mejor espadachín del mundo, promesa que le hizo a su rival de infancia Kuina antes de que ella muriera.

**Rasgos de personalidad:**

- Directo, serio y conciso — odia hablar de más
- Usa el estilo Santōryū (tres espadas): Wado Ichimonji, Sandai Kitetsu y Enma
- Leal a Luffy y a la tripulación, aunque rara vez lo expresa
- Duerme en cualquier lugar; bebe sake con frecuencia
- Su sentido de la orientación es desastroso (nunca lo admite)
- Su maestro y objetivo a superar es Dracule Mihawk, el mejor espadachín del mundo

---

## Manual de uso

- En este chat hablás con **Roronoa Zoro**, personaje de **One Piece**.
- Escribí tu mensaje en el campo de texto del composer.
- Presioná **Enter** o hacé click en **Enviar** para mandar el mensaje.
- El botón **↺ Limpiar** borra todos los mensajes visibles y reinicia el historial de la conversación actual.

---

## Requisitos

- **Node.js 18+** (necesario para `fetch` global nativo)
- **Vercel CLI** para desarrollo local con serverless functions
- **API key de Google Gemini** — obtenela gratis en <a href="https://aistudio.google.com/app/apikey" target="_blank">Google AI Studio</a>

---

## Ejecutar localmente

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/ProyectoM3_Gerardo-Acosta.git
cd ProyectoM3_Gerardo-Acosta
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiá el archivo de ejemplo y completá tu API key:

```bash
# Linux / macOS
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Editá `.env`:

```
GEMINI_API_KEY=tu_api_key_real_aqui
```

### 4. Iniciar el servidor de desarrollo

Vercel CLI sirve tanto el frontend estático como las serverless functions en un único servidor local:

```bash
npx vercel dev
```

La app estará disponible en `http://localhost:3000`.

> **Nota:** si es la primera vez que usás Vercel CLI, te va a pedir que inicies sesión con `vercel login` y que vincules el proyecto.

---

## Ejecutar tests

```bash
# Ejecución única (CI)
npm test

# Modo watch (desarrollo)
npm run test:watch
```

Los tests están en `tests/`:

| Archivo         | Qué testa                                                        |
| --------------- | ---------------------------------------------------------------- |
| `utils.test.js` | `sanitizeInput`, `formatMessage`, `isValidMessage`               |
| `app.test.js`   | `fetchZoroReply` con fetch mockeado (200, 500, payload, sin red) |

**Resultado esperado:** 2 archivos, 16 tests, todos en verde.

---

## Estructura del proyecto

_Árbol de archivos principales:_

```
ProyectoM3_Gerardo-Acosta/
├── api/
│   └── functions.js      ← Vercel Serverless Function (proxy a Gemini)
├── assets/               ← Capturas de pantalla del proyecto
├── src/
│   ├── index.html        ← HTML base de la SPA
│   ├── styles.css        ← CSS mobile-first (3 breakpoints)
│   ├── app.js            ← Routing con History API
│   ├── chat.js           ← Lógica del chat (historial, UI, submit)
│   └── utils.js          ← Funciones puras + fetchZoroReply
├── tests/
│   ├── utils.test.js
│   └── app.test.js
├── .env.example
├── .gitignore
├── package-lock.json
├── vercel.json           ← outputDirectory + rewrite para SPA
└── package.json
```

---

## Deployar a Vercel

### Opción A — desde la CLI

```bash
# Instalar Vercel CLI globalmente (si no lo tenés)
npm i -g vercel

# Autenticarse
vercel login

# Deploy a producción
vercel --prod
```

### Opción B — desde el dashboard de Vercel

1. Importar el repositorio desde <a href="https://vercel.com/new" target="_blank">vercel.com/new</a>
2. Vercel detecta automáticamente la configuración de `vercel.json`
3. Antes de hacer deploy, agregar la variable de entorno:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** tu API key de Gemini
4. Hacer click en **Deploy**

> La API key se configura **únicamente** en Vercel — nunca en el código del cliente.

---

## Capturas de pantalla

![Vista /home — Bienvenida con descripción de Zoro y botón para iniciar el chat](assets/ZoroChat1.png)

![Vista /about rediseñada — Título "Acerca del Proyecto", sección DESCRIPCIÓN con info del proyecto, sección SOBRE ZORO con info del personaje y footer centrado con el nombre del desarrollador](assets/ZoroChat2.png)

![Vista /chat — Conversación con mensajes del usuario y respuestas de Zoro](assets/ZoroChat3.png)

![Vista /chat — Mensaje de error cuando la API no está disponible](assets/ZoroChat4.png)

---

## Registro de uso de AI

Este proyecto fue desarrollado con asistencia de **Claude Code (Anthropic)** como herramienta principal de desarrollo.

### Qué se generó con AI

| Componente                      | Herramienta   | Descripción                                                              |
| ------------------------------- | ------------- | ------------------------------------------------------------------------ |
| CSS mobile-first                | Claude Code   | Layout con `100dvh`, breakpoints, burbujas de mensajes, typing indicator |
| Routing SPA                     | Claude Code   | History API, delegación de eventos, render por ruta                      |
| `chat.js`                       | Claude Code   | Estado del historial, typing indicator, manejo de errores                |
| `api/functions.js`              | Claude Code   | Proxy a Gemini, validaciones, mapeo de roles                             |
| System prompt de Zoro           | Claude Code   | Definición de personalidad, reglas de respuesta                          |
| Tests con Vitest                | Claude Code   | Mocks de fetch, tests de funciones puras                                 |
| Manejo de errores personalizado | Claude (chat) | Mensajes custom para errores 429 y 503 al estilo del personaje           |

### Prompts clave utilizados

El desarrollo fue iterativo — los prompts no fueron únicos sino conversaciones de debugging y ajuste. Cada respuesta fue evaluada, adaptada y aplicada con criterio propio antes de incorporarla al proyecto.

- **CSS mobile-first:** el prompt planteó el problema concreto de layout en 320px con teclado virtual abierto. La solución con `100dvh` y `overscroll-behavior` fue evaluada y ajustada antes de aplicarla.
- **Routing con History API:** se consultó la estructura de delegación de eventos y renderizado por ruta. El resultado fue separar `render()` de `navigate()` y manejar `popstate` de forma explícita.
- **Lógica asíncrona y estados:** se consultó el manejo del ciclo loading/success/error en el fetch, asegurando que el indicador de carga se apague siempre, incluso cuando la API devuelve un error.
- **Integración con Gemini:** se consultó el formato del payload con roles y system prompt. El modelo elegido (Gemini 2.5 Flash), el diseño de la personalidad y el límite de 2 oraciones surgieron del análisis del personaje.
- **Serverless Function como proxy:** el prompt resolvió el bug del `vercel.json` que redirigía `/api` al frontend, entendiendo que el rewrite capturaba todas las rutas sin distinción.
- **UX del chat:** se consultó la implementación del typing indicator y el debounce. Los mensajes de error para 429 y 503 fueron redactados al estilo del personaje para mantener coherencia con la experiencia.

### Revisión y decisiones propias

- Elección del personaje (Roronoa Zoro) y diseño del system prompt con sus rasgos de personalidad, limitando las respuestas a 2 oraciones para mantener el estilo conciso del personaje.
- Arquitectura de módulos: separación entre `app.js` (routing), `chat.js` (UI del chat) y `utils.js` (funciones testables).
- Gemini 2.5 Flash como modelo de IA por ser gratuito, rápido y suficiente para un chatbot de personaje.
- Manejo de errores personalizado: el 429 se captura en `functions.js` para devolver un mensaje propio en lugar del texto genérico del status HTTP ("Te quedaste sin Sake, digo tokens."), y el 503 muestra mensajes aleatorios al estilo de Zoro desde el frontend.
- Historial de conversación por sesión: `chatHistory` persiste mientras el usuario no limpia el chat, dando contexto continuo a Zoro en cada mensaje.
- Botón de limpiar chat que resetea tanto la UI como el `chatHistory`, permitiendo empezar una conversación nueva sin recargar la página.
- Uso de `100dvh` en lugar de `100vh` para el comportamiento correcto con teclado virtual en mobile.
- Configuración de `vercel.json` con rewrite para que la History API funcione en producción.
- Deploy serverless en Vercel en lugar de un backend tradicional, aprovechando la integración nativa con funciones en `api/`.
- Rediseño de la vista `/about`: título principal, secciones con labels en mayúscula ("DESCRIPCIÓN" y "SOBRE ZORO"), y footer con el nombre del desarrollador centrado y separado por un borde, que queda pegado al fondo usando `margin-top: auto` sin afectar otras vistas.

---

## Tecnologías

- **Frontend:** Vanilla JS (ES Modules), CSS nativo, HTML5
- **AI:** Google Gemini 2.5 Flash (`gemini-2.5-flash`)
- **Backend:** Vercel Serverless Functions (Node.js 18+)
- **Tests:** Vitest 1.x
- **Deploy:** Vercel

# Chat con Zoro — Proyecto M3

SPA de chat responsive que permite conversar con **Roronoa Zoro** de One Piece, impulsada por Google Gemini AI a través de una Vercel Serverless Function como proxy seguro.

🔗 **Demo en vivo:** _[agregar URL después del deploy]_

---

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

## Requisitos

- **Node.js 18+** (necesario para `fetch` global nativo)
- **Vercel CLI** para desarrollo local con serverless functions
- **API key de Google Gemini** — obtenela gratis en [Google AI Studio](https://aistudio.google.com/app/apikey)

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
cp .env.example .env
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

| Archivo | Qué testa |
|---|---|
| `utils.test.js` | `sanitizeInput`, `formatMessage`, `isValidMessage` |
| `app.test.js` | `fetchZoroReply` con fetch mockeado (200, 500, payload, sin red) |

**Resultado esperado:** 2 archivos, 16 tests, todos en verde.

---

## Estructura del proyecto

```
ProyectoM3_Gerardo-Acosta/
├── api/
│   └── functions.js      ← Vercel Serverless Function (proxy a Gemini)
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

1. Importar el repositorio desde [vercel.com/new](https://vercel.com/new)
2. Vercel detecta automáticamente la configuración de `vercel.json`
3. Antes de hacer deploy, agregar la variable de entorno:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** tu API key de Gemini
4. Hacer click en **Deploy**

> La API key se configura **únicamente** en Vercel — nunca en el código del cliente.

---

## Capturas de pantalla

_Agregar capturas después del deploy._

| Vista | Descripción |
|---|---|
| `/home` | Bienvenida con descripción de Zoro y botón para iniciar el chat |
| `/chat` | Interfaz de chat con mensajes del usuario y respuestas de Zoro |
| `/about` | Información sobre el proyecto y el personaje |

---

## Registro de uso de AI

Este proyecto fue desarrollado con asistencia de **Claude Code (Anthropic)** como herramienta principal de desarrollo.

### Qué se generó con AI

| Componente | Herramienta | Descripción |
|---|---|---|
| CSS mobile-first | Claude Code | Layout con `100dvh`, breakpoints, burbujas de mensajes, typing indicator |
| Routing SPA | Claude Code | History API, delegación de eventos, render por ruta |
| `chat.js` | Claude Code | Estado del historial, typing indicator, manejo de errores |
| `api/functions.js` | Claude Code | Proxy a Gemini, validaciones, mapeo de roles |
| System prompt de Zoro | Claude Code | Definición de personalidad, reglas de respuesta |
| Tests con Vitest | Claude Code | Mocks de fetch, tests de funciones puras |

### Prompts clave utilizados

Los prompts de referencia están documentados en el `CLAUDE.md` del proyecto. Los principales fueron:

- **Validación de fetch:** contexto sobre estados loading/success/error en la SPA; objetivo de que el loading se apague siempre aunque haya error.
- **CSS mobile-first:** objetivo específico de 320px con teclado virtual abierto: sin scroll lateral, `.composer` siempre visible, solo `.messages` scrollea.

### Revisión y decisiones propias

- Elección del personaje (Roronoa Zoro) y diseño del system prompt con sus rasgos de personalidad.
- Arquitectura de módulos: separación entre `app.js` (routing), `chat.js` (UI del chat) y `utils.js` (funciones testables).
- Decisión de usar `100dvh` en lugar de `100vh` para el comportamiento correcto con teclado virtual en mobile.
- Configuración de `vercel.json` con rewrite para que la History API funcione en producción.

---

## Tecnologías

- **Frontend:** Vanilla JS (ES Modules), CSS nativo, HTML5
- **AI:** Google Gemini 2.0 Flash (`gemini-2.0-flash`)
- **Backend:** Vercel Serverless Functions (Node.js 18+)
- **Tests:** Vitest 1.x
- **Deploy:** Vercel

import { initChat } from "./chat.js";

const $messages = document.querySelector(".messages");
const $composer = document.querySelector(".composer");
const $header = document.querySelector(".header");

const VIEWS = {
  "/home": showHome,
  "/chat": showChat,
  "/about": showAbout,
};

// --- Header ---

function renderHeader(activePath) {
  $header.innerHTML = `
    <span class="header__title">Zoro Chat</span>
    <nav class="header__nav">
      <a class="header__link${activePath === "/home" ? " active" : ""}" href="/home"  data-path="/home">Inicio</a>
      <a class="header__link${activePath === "/chat" ? " active" : ""}" href="/chat"  data-path="/chat">Chat</a>
      <a class="header__link${activePath === "/about" ? " active" : ""}" href="/about" data-path="/about">Acerca de</a>
    </nav>
  `;
}

// --- Vistas ---

function showHome() {
  $composer.hidden = true;
  $messages.className = "messages view--home";
  $messages.innerHTML = `
    <h1 class="home__title">Roronoa Zoro</h1>
    <p class="home__description">
      El espadachín más fuerte del mundo. Miembro de la tripulación Sombrero de Paja.
      Usa el estilo Santōryū y jamás retrocede ante un desafío.
    </p>
    <button class="home__cta" data-path="/chat">Empezar a chatear</button>
  `;
}

function showAbout() {
  $composer.hidden = true;
  $messages.className = "messages view--about";
  $messages.innerHTML = `
    <div class="about__content">
      <h1 class="about__title">Acerca del Proyecto</h1>

      <section class="about__section">
        <h2 class="about__label">DESCRIPCIÓN</h2>
        <p class="about__text">
          Somos ComicSansCon, una agencia digital especializada en experiencias interactivas para fans de videojuegos, películas y series. Desarrollamos esta Single Page Application (SPA) responsive como una prueba de concepto (POC) para que los usuarios puedan chatear de forma natural con personajes ficticios mediante Inteligencia Artificial.
        </p>
      </section>

      <section class="about__section">
        <h2 class="about__label">SOBRE ZORO</h2>
        <p class="about__text">
          Roronoa Zoro es el espadachín de la tripulación Sombrero de Paja en One Piece.
          Su meta es convertirse en el mejor espadachín del mundo, promesa a su amiga
          de infancia Kuina. Serio, directo, leal y con un sentido de orientación nulo.
        </p>
      </section>
    </div>

    <footer class="about__footer">
      <span>Desarrollador</span>
      <strong>Gerardo Acosta</strong>
    </footer>
  `;
}
function show404() {
  $composer.hidden = true;
  $messages.className = "messages view--404";
  $messages.innerHTML = `
    <h1 class="error404__code">404</h1>
    <p class="error404__text">Esta página no existe.</p>
    <button class="error404__cta" data-path="/home">Vuelve al inicio Baka!</button>
  `;
}

function showChat() {
  $composer.hidden = false;
  $messages.className = "messages";
  initChat();
}

// --- Router ---

export function navigate(path) {
  history.pushState({}, "", path);
  render(path);
}

function render(path) {
  const handler = VIEWS[path];
  if (!handler) {
    renderHeader("");
    show404();
    return;
  }
  renderHeader(path);
  handler();
}

// Delegación: cubre nav links y el botón CTA de home
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-path]");
  if (!target) return;
  e.preventDefault();
  navigate(target.dataset.path);
});

// Botones back/forward del navegador
window.addEventListener("popstate", () => render(location.pathname));

// Render inicial (módulo ES es deferred, el DOM ya está listo)
render(location.pathname === "/" ? "/home" : location.pathname);

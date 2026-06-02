import { fetchZoroReply } from "./utils.js";

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const chatHistory = []; // persiste durante toda la sesión
let listenerAttached = false;

// Getters en lugar de referencias cacheadas: el elemento puede
// ser reemplazado cuando app.js cambia className del contenedor
const $msgs = () => document.querySelector(".messages");
const $input = () => document.querySelector(".composer__input");
const $send = () => document.querySelector(".composer__send");
const $clear = () => document.querySelector(".composer__clear");

export function initChat() {
  // Re-renderiza mensajes existentes (en caso de volver al /chat)
  $msgs().innerHTML = "";
  for (const msg of chatHistory) {
    renderMessage(msg.role, msg.text);
  }

  // Los listeners se adjuntan una sola vez por sesión
  if (!listenerAttached) {
    document
      .querySelector(".composer")
      .addEventListener("submit", debounce(onSubmit, 300));
    $clear().addEventListener("click", onClear);
    listenerAttached = true;
  }

  scrollToBottom();
}

function onClear() {
  chatHistory.length = 0;
  $msgs().innerHTML = "";
  $input().focus();
}

async function onSubmit(e) {
  e.preventDefault();
  const input = $input();
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  $send().disabled = true;
  addMessage("user", text);

  const typing = showTyping();

  try {
    const reply = await fetchZoroReply(chatHistory.slice(-12));
    typing.remove();
    addMessage("zoro", reply);
  } catch (err) {
    typing.remove();
    showError(err.message || "Error al conectar con la API.");
  } finally {
    $send().disabled = false;
    input.focus();
  }
}

function addMessage(role, text) {
  chatHistory.push({ role, text });
  renderMessage(role, text);
  scrollToBottom();
}

function renderMessage(role, text) {
  const el = document.createElement("div");
  el.className = `message message--${role}`;
  el.textContent = text;
  $msgs().appendChild(el);
}

function showTyping() {
  const el = document.createElement("div");
  el.className = "message message--typing";
  el.innerHTML =
    '<div class="typing-dots"><span></span><span></span><span></span></div>';
  $msgs().appendChild(el);
  scrollToBottom();
  return el;
}

function showError(text) {
  const el = document.createElement("div");
  el.className = "message message--error";
  el.textContent = text;
  $msgs().appendChild(el);
  scrollToBottom();
}

function scrollToBottom() {
  const el = $msgs();
  el.scrollTop = el.scrollHeight;
}

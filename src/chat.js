import { fetchZoroReply } from "./utils.js";

const chatHistory = [];
let listenerAttached = false;

const $msgs = () => document.querySelector(".messages");
const $input = () => document.querySelector(".composer__input");
const $send = () => document.querySelector(".composer__send");
const $clear = () => document.querySelector(".composer__clear");

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const debouncedFetch = debounce(async (history) => {
  const typing = showTyping();
  try {
    const reply = await fetchZoroReply(history);
    typing.remove();
    addMessage("zoro", reply);
  } catch (err) {
    typing.remove();
    if (err.status === 429) {
      showError(err.message);
      showRetryCountdown(30);
    } else {
      showError(err.message || "Error al conectar con la API.");
    }
  } finally {
    $send().disabled = false;
    $input().focus();
  }
}, 300);

export function initChat() {
  $msgs().innerHTML = "";
  for (const msg of chatHistory) {
    renderMessage(msg.role, msg.text);
  }

  if (!listenerAttached) {
    document.querySelector(".composer").addEventListener("submit", onSubmit);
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

  debouncedFetch(chatHistory.slice(-12));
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

function showRetryCountdown(seconds) {
  const el = document.createElement("div");
  el.className = "message message--error";
  $msgs().appendChild(el);
  scrollToBottom();

  let remaining = seconds;
  const interval = setInterval(() => {
    el.textContent = `Reintentalo en ${remaining}s...`;
    if (--remaining < 0) {
      clearInterval(interval);
      el.remove();
    }
  }, 1000);
}

function scrollToBottom() {
  const el = $msgs();
  el.scrollTop = el.scrollHeight;
}

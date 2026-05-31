const chatHistory = [];   // persiste durante toda la sesión
let listenerAttached = false;

// Getters en lugar de referencias cacheadas: el elemento puede
// ser reemplazado cuando app.js cambia className del contenedor
const $msgs  = () => document.querySelector('.messages');
const $input = () => document.querySelector('.composer__input');
const $send  = () => document.querySelector('.composer__send');

export function initChat() {
  // Re-renderiza mensajes existentes (en caso de volver al /chat)
  $msgs().innerHTML = '';
  for (const msg of chatHistory) {
    renderMessage(msg.role, msg.text);
  }

  // El listener se adjunta una sola vez por sesión
  if (!listenerAttached) {
    document.querySelector('.composer').addEventListener('submit', onSubmit);
    listenerAttached = true;
  }

  scrollToBottom();
}

async function onSubmit(e) {
  e.preventDefault();
  const input = $input();
  const text  = input.value.trim();
  if (!text) return;

  input.value = '';
  $send().disabled = true;
  addMessage('user', text);

  const typing = showTyping();

  try {
    const reply = await callApi(chatHistory);
    typing.remove();
    addMessage('zoro', reply);
  } catch (err) {
    typing.remove();
    showError(err.message || 'Error al conectar con la API.');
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
  const el = document.createElement('div');
  el.className = `message message--${role}`;
  el.textContent = text;
  $msgs().appendChild(el);
}

function showTyping() {
  const el = document.createElement('div');
  el.className = 'message message--typing';
  el.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  $msgs().appendChild(el);
  scrollToBottom();
  return el;
}

function showError(text) {
  const el = document.createElement('div');
  el.className = 'message message--error';
  el.textContent = text;
  $msgs().appendChild(el);
  scrollToBottom();
}

function scrollToBottom() {
  const el = $msgs();
  el.scrollTop = el.scrollHeight;
}

async function callApi(messages) {
  const res = await fetch('/api/functions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return data.reply;
}

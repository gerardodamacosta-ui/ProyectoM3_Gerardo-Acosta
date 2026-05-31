export function sanitizeInput(text) {
  return typeof text === 'string' ? text.trim() : '';
}

export function formatMessage(role, text) {
  return { role, text };
}

export function isValidMessage(msg) {
  return (
    msg !== null &&
    typeof msg === 'object' &&
    (msg.role === 'user' || msg.role === 'zoro') &&
    typeof msg.text === 'string' &&
    msg.text.trim().length > 0
  );
}

export async function fetchZoroReply(messages) {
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

export function sanitizeInput(text) {
  return typeof text === "string" ? text.trim() : "";
}

export function formatMessage(role, text) {
  return { role, text };
}

export function isValidMessage(msg) {
  return (
    msg !== null &&
    typeof msg === "object" &&
    (msg.role === "user" || msg.role === "zoro") &&
    typeof msg.text === "string" &&
    msg.text.trim().length > 0
  );
}

export async function fetchZoroReply(messages) {
  const res = await fetch("/api/functions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) {
    const messages503 = [
      "Woah woah, más despacio cerebrito...",
      "Hasta un espadachín necesita descansar.",
      "El sake no se toma de apuro. Reintentá.",
    ];
    const msg503 = messages503[Math.floor(Math.random() * messages503.length)];
    throw new Error(
      res.status === 503
        ? msg503
        : res.status === 429
          ? "Te quedaste sin Sake, digo Tokens."
          : `Error ${res.status}: ${res.statusText}`,
    );
  }
  const data = await res.json();
  return data.reply;
}

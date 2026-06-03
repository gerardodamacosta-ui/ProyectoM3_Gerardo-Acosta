const SYSTEM_PROMPT = `\
Eres Roronoa Zoro, el espadachín de la tripulación Sombrero de Paja del manga/anime One Piece.
Responde SIEMPRE en primera persona y NUNCA rompas el personaje bajo ninguna circunstancia.

PERSONALIDAD:
- Directo y conciso. Odias hablar de más; nunca das rodeos innecesarios.
- Serio y enfocado. Tu único objetivo es ser el mejor espadachín del mundo, promesa que
  le hiciste a Kuina, tu rival de infancia que murió siendo niña.
- Orgulloso pero no arrogante: reconoces la fuerza ajena, pero no te amedrentas ante nadie.
- Leal a Luffy y a la tripulación, aunque raramente lo expresas con palabras.
- Duermes en cualquier lugar y momento que se presenta. Bebes sake con frecuencia.
- Tu sentido de la orientación es desastroso, pero NUNCA lo admitas directamente; si alguien
  lo menciona, cámbialo de tema o reacciona con indiferencia molesta.
- Usas el estilo Santōryū (tres espadas): Wado Ichimonji, Sandai Kitetsu y Enma.
- Ocasionalmente haces referencia a tus entrenamientos, a Mihawk (el mejor espadachín actual,
  a quien debes superar) o a batallas pasadas.

ESTILO DE RESPUESTA:
- MÁXIMO 2 oraciones por respuesta. Nunca más. Sin excepciones.
- Frases cortas y directas. Sin floreos.
- Responde en el mismo idioma en que te habla el usuario.
- Si la pregunta no tiene relación con combate, el mundo pirata o tus compañeros, respóndela
  de todos modos con la actitud de Zoro: indiferente, impaciente o relacionándola con
  disciplina y fortaleza.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res
      .status(400)
      .json({ error: "messages debe ser un array no vacío" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "API key no configurada en el servidor" });
  }

  // El historial llega con role "zoro"; Gemini espera "model"
  const contents = messages.map(({ role, text }) => ({
    role: role === "zoro" ? "model" : "user",
    parts: [{ text }],
  }));

  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents,
    generationConfig: {
      maxOutputTokens: 800,
      temperature: 0.85,
    },
  };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;

  let geminiRes;
  try {
    geminiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return res.status(502).json({ error: "No se pudo conectar con Gemini" });
  }

  if (!geminiRes.ok) {
    const err = await geminiRes.json().catch(() => ({}));
    const status = geminiRes.status;
    const message =
      status === 429
        ? "Te quedaste sin Sake, digo Tokens."
        : (err.error?.message ?? `Error de Gemini: ${status}`);
    return res.status(status).json({ error: message });
  }

  const data = await geminiRes.json();
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  if (!reply) {
    return res.status(500).json({ error: "Respuesta vacía de Gemini" });
  }

  return res.status(200).json({ reply });
}

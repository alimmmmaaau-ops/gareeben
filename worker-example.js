// مثال Cloudflare Worker لمساعد صدفة. الصقه بـ Workers & Pages ← Create Worker ← Edit code.
// 1) Settings ← Variables and Secrets: أضف سر اسمه ANTHROPIC_API_KEY (مفتاحك من console.anthropic.com)
// 2) بعد النشر انسخ رابط الـ Worker وحطه بدل WORKER_URL داخل ai-companion.js
// المفتاح يبقى بالسيرفر فقط، وما ينحط أبداً بالموقع.

const ALLOWED_ORIGIN = "https://sodfa-iq.github.io"; // فقط موقعك يگدر يستعمله
const MODEL = "claude-haiku-5-5";

const cors = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || req.headers.get("Origin") !== ALLOWED_ORIGIN) return json({ error: "forbidden" }, 403);

    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    const msgs = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const messages = msgs
      .filter(m => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 300) }));
    // لازم تبدأ الرسائل بدور المستخدم وتتناوب
    while (messages.length && messages[0].role !== "user") messages.shift();
    const merged = [];
    for (const m of messages) {
      if (merged.at(-1)?.role === m.role) merged.at(-1).content += "\n" + m.content;
      else merged.push(m);
    }
    if (!merged.length || merged.at(-1).role !== "user") return json({ error: "no user message" }, 400);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 60, system: String(body.systemPrompt || "").slice(0, 2000), messages: merged }),
    });
    if (!r.ok) return json({ error: "upstream" }, 502);
    const data = await r.json();
    return json({ reply: data.content?.[0]?.text || "" });
  },
};

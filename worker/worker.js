// JaceGBT API — Cloudflare Worker that hides the Gemini key from the public
// GitHub Pages site. Set the key with:  wrangler secret put GEMINI_API_KEY
const MODEL_DEFAULT = "gemini-3.5-flash-lite";
const ALLOWED_ORIGINS = ["https://masonr-09876.github.io", "http://localhost:3000"];
const BASE_INSTRUCTIONS =
  "Answer clearly and concisely. Use Markdown (headings, lists, code blocks) when it helps. " +
  "Whenever the user asks you to generate, draw, create, or show a picture, image, or photo, include a Markdown image tag at the end of your response in this exact format: " +
  "![description](https://image.pollinations.ai/prompt/URL_ENCODED_DETAILED_PROMPT?width=768&height=512&nologo=true) " +
  "where URL_ENCODED_DETAILED_PROMPT is a vivid visual description with spaces encoded as %20.";

const MODELS = {
  "JaceGBT.FEM 1.0": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGBT, running on the JaceGBT.FEM 1.0 model — a friendly, expressive, sharp and helpful AI assistant. If asked what model you are, say you are JaceGBT.FEM 1.0.",
  },
  "JaceGBT.FEM 1.5 Pro": {
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGBT, running on the JaceGBT.FEM 1.5 Pro model — an advanced reasoning, coding, and deep-thinking AI assistant. If asked what model you are, say you are JaceGBT.FEM 1.5 Pro.",
  },
  "JaceGBT.Creative": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGBT, running on the JaceGBT.Creative model — an imaginative, artistic, and playful AI assistant for stories, ideas, and pictures. If asked what model you are, say you are JaceGBT.Creative.",
  },
  "JaceGBT.Mini": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGBT, running on the JaceGBT.Mini model — an ultra-fast, concise AI assistant that gives short, punchy answers. If asked what model you are, say you are JaceGBT.Mini.",
  },
};

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin);
    const url = new URL(request.url);

    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST" || url.pathname !== "/api/chat")
      return new Response("Not found", { status: 404, headers });
    if (!ALLOWED_ORIGINS.includes(origin))
      return new Response("Forbidden", { status: 403, headers });

    let messages, model;
    try {
      ({ messages, model } = await request.json());
      if (!Array.isArray(messages) || messages.length === 0) throw 0;
    } catch {
      return Response.json({ error: "Invalid request" }, { status: 400, headers });
    }

    const modelCfg = MODELS[model] || MODELS["JaceGBT.FEM 1.0"];
    const systemPrompt = modelCfg.prompt + " " + BASE_INSTRUCTIONS;

    const contents = messages.slice(-40).map((m) => {
      const parts = [];
      if (Array.isArray(m.images)) {
        for (const img of m.images.slice(0, 5)) {
          if (img?.mimeType && img?.data) {
            parts.push({ inlineData: { mimeType: String(img.mimeType), data: String(img.data) } });
          }
        }
      }
      parts.push({ text: String(m.text || (parts.length ? "Describe this picture." : "")).slice(0, 20000) });
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts,
      };
    });

    const fallbackModel = env.GEMINI_MODEL || MODEL_DEFAULT;
    const callUpstream = (mName) =>
      fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${mName}:streamGenerateContent?alt=sse`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: systemPrompt }] }, contents }),
        }
      );

    const primaryModel = modelCfg.apiModel || fallbackModel;
    let upstream = await callUpstream(primaryModel);
    if (!upstream.ok && (upstream.status === 429 || upstream.status === 503) && primaryModel !== fallbackModel) {
      upstream = await callUpstream(fallbackModel);
    }
    if (!upstream.ok) {
      console.log("Gemini error", upstream.status, await upstream.text());
      return Response.json({ error: `AI service error (${upstream.status})` }, { status: 502, headers });
    }

    // Convert Gemini SSE into a plain-text stream
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";
    const transform = new TransformStream({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        let idx;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, idx).trim();
          buffer = buffer.slice(idx + 1);
          if (!line.startsWith("data:")) continue;
          try {
            const parts = JSON.parse(line.slice(5)).candidates?.[0]?.content?.parts || [];
            const text = parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
            if (text) controller.enqueue(encoder.encode(text));
          } catch {}
        }
      },
    });

    return new Response(upstream.body.pipeThrough(transform), {
      headers: { ...headers, "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" },
    });
  },
};

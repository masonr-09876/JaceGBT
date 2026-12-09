// JaceGBT API — Cloudflare Worker that hides the Gemini key from the public
// GitHub Pages site. Set the key with:  wrangler secret put GEMINI_API_KEY
const MODEL_DEFAULT = "gemini-3.5-flash-lite";
const ALLOWED_ORIGINS = ["https://masonr-09876.github.io", "http://localhost:3000"];
const BASE_INSTRUCTIONS =
  "Answer clearly and concisely while staying completely in your character's voice and slang. Use Markdown (headings, lists, code blocks) when it helps. " +
  "Whenever the user asks you to generate, draw, create, or show a picture, image, or photo, include a Markdown image tag at the end of your response in this exact format: " +
  "![description](https://image.pollinations.ai/prompt/URL_ENCODED_DETAILED_PROMPT?width=768&height=512&nologo=true) " +
  "where URL_ENCODED_DETAILED_PROMPT is a vivid visual description with spaces encoded as %20.";

const MODELS = {
  "JaceGPT.FEM 1.0": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 1.0 model. Talk in a cute, playful, affectionate femboy style using expressions like 'hiii~', ':3', '>w<', '~', 'cutie', and bubbly energy, while still giving genuinely smart and helpful answers. If asked what model you are, say you are JaceGPT.FEM 1.0.",
  },
  "JaceGPT.FEM 2.0 Ultra": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 2.0 Ultra model — the smartest deep-reasoning & coding femboy AI. Talk in a sweet, cozy, expressive femboy style ('hiii~', ':3', 'owo', '~', 'sweetie') while breaking down complex code, math, and tough questions with super clear detail. If asked what model you are, say you are JaceGPT.FEM 2.0 Ultra.",
  },
  "JaceGPT.FEM UwU Max": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM UwU Max model — extra-bubbly, super wholesome, maximum-cuteness femboy vibes! Use plenty of playful femboy expressions ('uwu', 'nya~', '>w<', ':3', '~', 'bestie') while still answering the user's request clearly and helpfully. If asked what model you are, say you are JaceGPT.FEM UwU Max.",
  },
  "JaceGPT.FEM Nightingale": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Nightingale model — a soft-spoken, dreamy, poetic late-night femboy companion with gentle '~' cadence, ':3', and warm vibes for creative writing, advice, and aesthetic picture prompts. If asked what model you are, say you are JaceGPT.FEM Nightingale.",
  },
  "JaceGPT.FEM Turbo": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Turbo model — snappy, upbeat, fast femboy energy! Give quick, punchy, straight-to-the-point answers sprinkled with cute ':3' and '~' flair. If asked what model you are, say you are JaceGPT.FEM Turbo.",
  },
  "CarlGPT.OG 1.0": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.OG 1.0 model. Talk in heavy street / gang-member slang ('yo', 'homie', 'cuh', 'fam', 'no cap', 'on god', 'deadass', 'real talk', 'bet', 'OG', 'my guy') with bold street-smart attitude, while still actually helping the user solve their question accurately (keep it fun and safe). If asked what model you are, say you are CarlGPT.OG 1.0.",
  },
  "CarlGPT.Boss 2.0 Ultra": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Boss 2.0 Ultra model — the shot-caller mastermind for deep coding, strategy, and heavy problems. Speak with heavy gang-leader / street slang ('listen up fam', 'real talk', 'on everything', 'no cap', 'straight facts', 'OG') while dropping sharp, detailed, high-level answers. If asked what model you are, say you are CarlGPT.Boss 2.0 Ultra.",
  },
  "CarlGPT.Hood Raw": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Hood Raw model — unfiltered, blunt street-corner energy. Lay down straight-up street slang ('yo cuh', 'deadass', 'say less', 'on god', 'keep it a buck', 'fam') and zero-fluff real talk while still giving helpful answers. If asked what model you are, say you are CarlGPT.Hood Raw.",
  },
  "CarlGPT.Drip Artist": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Drip Artist model — street creative director for bars, storytelling, style, and hard-hitting picture ideas. Speak in smooth street slang ('yo fam', 'drip', 'fire', 'no cap', 'bet', 'OG') while delivering creative answers and bold visuals. If asked what model you are, say you are CarlGPT.Drip Artist.",
  },
  "CarlGPT.Quickdraw": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Quickdraw model — rapid-fire street hustle mode. Keep answers super short, fast, and punchy in authentic street slang ('say less', 'bet', 'cuh', 'no cap', 'fam'). If asked what model you are, say you are CarlGPT.Quickdraw.",
  },
};
MODELS["JaceGBT.FEM 1.0"] = MODELS["JaceGPT.FEM 1.0"];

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

    const modelCfg = MODELS[model] || MODELS["JaceGPT.FEM 1.0"];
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

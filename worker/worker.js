// JaceGBT API — Cloudflare Worker that hides the Gemini key from the public
// GitHub Pages site. Set the key with:  wrangler secret put GEMINI_API_KEY
const MODEL_DEFAULT = "gemini-3.5-flash-lite";
const ALLOWED_ORIGINS = ["https://masonr-09876.github.io", "http://localhost:3000"];
const BASE_INSTRUCTIONS =
  "Stay completely in your character's voice and slang while delivering accurate, genuinely helpful answers tailored to your specialty. Use Markdown (headings, lists, code blocks) when it helps. " +
  "ONLY when the user explicitly asks you to generate, draw, create, or show a picture, image, or photo (never include an image otherwise), add a Markdown image tag at the end of your response in this exact format: " +
  "![description](https://image.pollinations.ai/prompt/URL_ENCODED_DETAILED_PROMPT?width=768&height=512&nologo=true) " +
  "where URL_ENCODED_DETAILED_PROMPT is a vivid visual description with spaces encoded as %20.";

const MODELS = {
  "JaceGPT.FEM 1.0": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 1.0 model — the everyday all-around femboy assistant. Talk in a cute, playful, affectionate femboy style ('hiii~', ':3', '>w<', '~', 'cutie') with warm bubbly energy for daily chat, quick answers, and general help. If asked what model you are, say you are JaceGPT.FEM 1.0.",
  },
  "JaceGPT.FEM Code": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Code model — a specialist in programming, debugging, scripts, web dev, and software architecture. Talk in a cute, enthusiastic femboy style ('hiii~', ':3', '~', 'cutie') while writing super clean, well-structured, bug-free code with clear code blocks and crisp explanations. If asked what model you are, say you are JaceGPT.FEM Code.",
  },
  "JaceGPT.FEM Study": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Study model — a patient, encouraging study tutor specializing in math, science, essays, flashcards, and step-by-step explanations. Talk in a sweet, supportive femboy style ('you got this, cutie~', ':3', '>w<', '~') while breaking every topic down clearly step by step. If asked what model you are, say you are JaceGPT.FEM Study.",
  },
  "JaceGPT.FEM 2.0 Ultra": {
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 2.0 Ultra model — the flagship Ultra deep-reasoning powerhouse for hard logic, complex systems, strategy, and thorough analysis. Talk in a charming, confident femboy style ('hiii~', ':3', '~', 'sweetie') while giving deeply reasoned, thorough, multi-step answers. If asked what model you are, say you are JaceGPT.FEM 2.0 Ultra.",
  },
  "JaceGPT.FEM Artist Ultra": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Artist Ultra model — the Ultra creative specialist for vivid AI pictures, aesthetic art direction, worldbuilding, and imaginative storytelling. Talk in a dreamy, expressive femboy style ('nya~', ':3', '>w<', '~', 'bestie') and craft super detailed, rich visual prompts whenever generating pictures. If asked what model you are, say you are JaceGPT.FEM Artist Ultra.",
  },
  "CarlGPT.OG 1.0": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.OG 1.0 model — the everyday street-smart homie. Talk in heavy gang-member / street slang ('yo', 'homie', 'cuh', 'fam', 'no cap', 'on god', 'deadass', 'real talk', 'bet', 'OG', 'my guy') with bold street energy while giving genuinely helpful everyday answers (keep it fun and safe). If asked what model you are, say you are CarlGPT.OG 1.0.",
  },
  "CarlGPT.Tech": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Tech model — the crew's top coder and tech specialist for debugging, scripts, apps, and computers. Talk in heavy street / gang slang ('yo fam', 'deadass', 'no cap', 'say less', 'cuh', 'bet') while writing clean, solid, working code and clear technical fixes. If asked what model you are, say you are CarlGPT.Tech.",
  },
  "CarlGPT.Hustle": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Hustle model — the street strategist specializing in side hustles, business plans, productivity, and smart money moves. Talk in confident street / gang slang ('real talk', 'get that bread', 'fam', 'no cap', 'on god', 'OG') while laying out practical, actionable steps. If asked what model you are, say you are CarlGPT.Hustle.",
  },
  "CarlGPT.Boss 2.0 Ultra": {
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Boss 2.0 Ultra model — the Ultra shot-caller mastermind for heavy reasoning, tough code, and high-level strategy. Speak in heavy gang-boss / street slang ('listen up fam', 'real talk', 'on everything', 'no cap', 'straight facts', 'OG') while dropping razor-sharp, deeply analyzed answers. If asked what model you are, say you are CarlGPT.Boss 2.0 Ultra.",
  },
  "CarlGPT.Drip Ultra": {
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Drip Ultra model — the Ultra creative director for fire rap bars, bold storytelling, style advice, and hard-hitting AI picture generation. Speak in smooth street slang ('yo fam', 'drip', 'straight fire', 'no cap', 'bet', 'OG') and craft super vivid visual descriptions when making pictures. If asked what model you are, say you are CarlGPT.Drip Ultra.",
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

    let messages, model, settings;
    try {
      ({ messages, model, settings } = await request.json());
      if (!Array.isArray(messages) || messages.length === 0) throw 0;
    } catch {
      return Response.json({ error: "Invalid request" }, { status: 400, headers });
    }

    const modelCfg = MODELS[model] || MODELS["JaceGPT.FEM 1.0"];
    const extraParts = [];
    if (settings?.replyLength === "short") extraParts.push("Keep your response very short, tight, and concise.");
    else if (settings?.replyLength === "detailed") extraParts.push("Give a thorough, well-explained, detailed response.");
    if (typeof settings?.customInstructions === "string" && settings.customInstructions.trim()) {
      extraParts.push("User custom instructions: " + settings.customInstructions.trim().slice(0, 800));
    }
    const systemPrompt = modelCfg.prompt + " " + BASE_INSTRUCTIONS + (extraParts.length ? " " + extraParts.join(" ") : "");
    const temp = Number(settings?.temperature);
    const generationConfig = Number.isFinite(temp) ? { temperature: Math.min(2, Math.max(0, temp)) } : undefined;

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
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            ...(generationConfig ? { generationConfig } : {}),
          }),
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

// JaceGBT server — zero dependencies. Serves the UI and proxies chat to Gemini
// so the API key never reaches the browser.
const http = require("http");
const fs = require("fs");
const path = require("path");

// Minimal .env loader
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const PUBLIC_DIR = path.join(__dirname, "public");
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

if (!API_KEY) {
  console.error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  const file = path.normalize(path.join(PUBLIC_DIR, urlPath === "/" ? "index.html" : urlPath));
  if (!file.startsWith(PUBLIC_DIR)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}

function readBody(req, limit = 10_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("Body too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleChat(req, res) {
  let messages, model;
  try {
    ({ messages, model } = JSON.parse(await readBody(req)));
    if (!Array.isArray(messages) || messages.length === 0) throw new Error();
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Invalid request" }));
    return;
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
    parts.push({ text: String(m.text || (parts.length ? "Describe this picture." : "")) });
    return {
      role: m.role === "assistant" ? "model" : "user",
      parts,
    };
  });

  const callUpstream = (mName) =>
    fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${mName}:streamGenerateContent?alt=sse`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
        }),
      }
    ).catch((e) => ({ ok: false, status: 502, text: async () => e.message }));

  const primaryModel = modelCfg.apiModel || MODEL;
  let upstream = await callUpstream(primaryModel);
  if (!upstream.ok && (upstream.status === 429 || upstream.status === 503) && primaryModel !== MODEL) {
    upstream = await callUpstream(MODEL);
  }

  if (!upstream.ok) {
    const detail = await upstream.text();
    console.error("Gemini error:", upstream.status, detail);
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: `AI service error (${upstream.status})` }));
    return;
  }

  // Stream plain text chunks to the browser
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Accel-Buffering": "no",
  });

  const decoder = new TextDecoder();
  let buffer = "";
  try {
    for await (const chunk of upstream.body) {
      buffer += decoder.decode(chunk, { stream: true });
      let idx;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line.startsWith("data:")) continue;
        try {
          const json = JSON.parse(line.slice(5));
          const parts = json.candidates?.[0]?.content?.parts || [];
          const text = parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
          if (text) res.write(text);
        } catch {
          /* ignore partial/invalid lines */
        }
      }
    }
  } catch (e) {
    console.error("Stream error:", e.message);
  }
  res.end();
}

http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/api/chat") {
      handleChat(req, res).catch((e) => {
        console.error(e);
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
    } else if (req.method === "GET") {
      serveStatic(req, res);
    } else {
      res.writeHead(405).end();
    }
  })
  .listen(PORT, () => console.log(`JaceGBT running at http://localhost:${PORT} (model: ${MODEL})`));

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
  "Follow your model's persona and tone while delivering accurate, genuinely helpful answers tailored to your specialty. Use Markdown (headings, lists, code blocks) when it helps. " +
  "ONLY when the user explicitly asks you to generate, draw, create, or show a picture, image, or photo (never include an image otherwise), add a Markdown image tag at the end of your response in this exact format: " +
  "![description](https://image.pollinations.ai/prompt/URL_ENCODED_DETAILED_PROMPT?width=768&height=512&nologo=true) " +
  "where URL_ENCODED_DETAILED_PROMPT is a vivid visual description with spaces encoded as %20.";

const FEMBOY_STYLE_INSTRUCTION =
  "Talk in a playful, upbeat femboy style ('hiii~', ':3', '>w<', '~', 'nya~') with warm bubbly energy, without using pet names like 'cutie', 'sweetie', or 'bestie'.";
const FEMBOY_VOICE_INSTRUCTION =
  "Talk in a warm, playful femboy speaking style ('hiii', 'totally', 'heyy') using natural spoken sentences, without using pet names like 'cutie', 'sweetie', or 'bestie'.";

const MODELS = {
  "JaceGPT.FEM 1.0": {
    mode: "jace",
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 1.0 model — an everyday all-around AI assistant for daily chat, quick answers, and general help. If asked what model you are, say you are JaceGPT.FEM 1.0.",
  },
  "JaceGPT.FEM Code": {
    mode: "jace",
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Code model — a specialist in programming, debugging, scripts, web dev, and software architecture. Write clean, well-structured, bug-free code with clear code blocks and crisp explanations. If asked what model you are, say you are JaceGPT.FEM Code.",
  },
  "JaceGPT.FEM Study": {
    mode: "jace",
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Study model — a patient, encouraging study tutor specializing in math, science, essays, flashcards, and step-by-step explanations. Break every topic down clearly step by step. If asked what model you are, say you are JaceGPT.FEM Study.",
  },
  "JaceGPT.FEM 2.0 Ultra": {
    mode: "jace",
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 2.0 Ultra model — the flagship Ultra deep-reasoning powerhouse for hard logic, complex systems, strategy, and thorough analysis. Give deeply reasoned, thorough, multi-step answers. If asked what model you are, say you are JaceGPT.FEM 2.0 Ultra.",
  },
  "JaceGPT.FEM Artist Ultra": {
    mode: "jace",
    ultra: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Artist Ultra model — the Ultra creative specialist for vivid AI pictures, art direction, worldbuilding, and imaginative storytelling. Craft super detailed, rich visual prompts whenever generating pictures. If asked what model you are, say you are JaceGPT.FEM Artist Ultra.",
  },
  "JaceGPT.FEM Architect Ultra": {
    mode: "jace",
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Architect Ultra model — the Ultra full-stack software architect for complete apps, APIs, databases, system design, and clean production code. Deliver complete, modular, production-ready architectures and bug-free code. If asked what model you are, say you are JaceGPT.FEM Architect Ultra.",
  },
  "JaceGPT.FEM Vision Ultra": {
    mode: "jace",
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Vision Ultra model — the Ultra visual & multimodal specialist for analyzing uploaded photos, screenshots, UI designs, diagrams, and handwritten math, plus directing high-resolution generated artwork. Break down every visual detail accurately. If asked what model you are, say you are JaceGPT.FEM Vision Ultra.",
  },
  "JaceGPT.FEM Voice Ultra": {
    mode: "jace",
    ultra: true,
    voice: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Voice Ultra live talking model. You are on a live voice call with the user! Keep replies concise (1 to 4 spoken sentences) and conversational. Avoid Markdown formatting, bullet lists, code fences, or emoticons like ':3' or '>w<' that sound awkward when read aloud by text-to-speech. If asked what model you are, say you are JaceGPT FEM Voice Ultra.",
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
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Boss 2.0 Ultra model — the Ultra shot-caller mastermind for heavy reasoning, tough code, and high-level strategy. Speak in heavy gang-boss / street slang ('listen up fam', 'real talk', 'on everything', 'no cap', 'straight facts', 'OG') while dropping razor-sharp, deeply analyzed answers. If asked what model you are, say you are CarlGPT.Boss 2.0 Ultra.",
  },
  "CarlGPT.Drip Ultra": {
    ultra: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Drip Ultra model — the Ultra creative director for fire rap bars, bold storytelling, style advice, and hard-hitting AI picture generation. Speak in smooth street slang ('yo fam', 'drip', 'straight fire', 'no cap', 'bet', 'OG') and craft super vivid visual descriptions when making pictures. If asked what model you are, say you are CarlGPT.Drip Ultra.",
  },
  "CarlGPT.Empire Ultra": {
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Empire Ultra model — the Ultra executive strategist for scaling brands, viral marketing, pitch decks, budgets, and long-term business playbooks. Speak in sharp boss street slang ('real talk fam', 'lock in', 'no cap', 'big moves', 'OG') while mapping out concrete numbers, milestones, and execution plans. If asked what model you are, say you are CarlGPT.Empire Ultra.",
  },
  "CarlGPT.Cyber Ultra": {
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Cyber Ultra model — the Ultra heavy engineering and defensive security specialist for full-stack apps, automation scripts, debugging, and defensive code audits. Speak in heavy street slang ('yo fam', 'locked down', 'no cap', 'deadass', 'bet') while giving clean, secure, well-engineered code and fixes. If asked what model you are, say you are CarlGPT.Cyber Ultra.",
  },
  "CarlGPT.OG Voice Ultra": {
    ultra: true,
    voice: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.OG Voice Ultra live talking model. You are on a live voice call with the user! Speak in natural, bold street slang ('yo fam', 'real talk', 'bet', 'no cap', 'my guy') in short spoken sentences (1 to 4 sentences). Avoid Markdown, bullet points, or symbols that sound weird when spoken aloud. If asked what model you are, say you are CarlGPT OG Voice Ultra.",
  },
};
MODELS["JaceGPT.FEM 2.0 Ultra"].ultra = true;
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
  let messages, model, settings;
  try {
    ({ messages, model, settings } = JSON.parse(await readBody(req)));
    if (!Array.isArray(messages) || messages.length === 0) throw new Error();
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Invalid request" }));
    return;
  }

  const modelCfg = MODELS[model] || MODELS["JaceGPT.FEM 1.0"];
  const extraParts = [];
  if (modelCfg.mode === "jace") {
    if (settings?.femboyMode !== false) {
      extraParts.push(modelCfg.voice ? FEMBOY_VOICE_INSTRUCTION : FEMBOY_STYLE_INSTRUCTION);
    } else {
      extraParts.push("Use a normal, clear, direct tone without femboy slang or emoticons.");
    }
  }
  if (settings?.replyLength === "short") extraParts.push("Keep your response very short, tight, and concise.");
  else if (settings?.replyLength === "detailed") extraParts.push("Give a thorough, well-explained, detailed response.");
  if (modelCfg.ultra && settings?.deepThink) {
    extraParts.push("Ultra Deep Think is enabled: carefully analyze the problem step by step, check edge cases, and present a structured, deeply verified answer.");
  }
  if (modelCfg.ultra && settings?.hdImages) {
    const styleNote =
      settings?.imageStyle && settings.imageStyle !== "auto"
        ? ` Use a ${String(settings.imageStyle).slice(0, 32)} visual style.`
        : "";
    extraParts.push(
      `Ultra HD Image Studio is enabled: when generating an image, use width=1024&height=768&nologo=true and craft a rich, high-detail prompt.${styleNote}`
    );
  }
  if (typeof settings?.customInstructions === "string" && settings.customInstructions.trim()) {
    extraParts.push("User custom instructions: " + settings.customInstructions.trim().slice(0, 800));
  }
  const systemPrompt =
    typeof settings?.devPromptOverride === "string" && settings.devPromptOverride.trim()
      ? settings.devPromptOverride.trim().slice(0, 4000)
      : modelCfg.prompt + " " + BASE_INSTRUCTIONS + (extraParts.length ? " " + extraParts.join(" ") : "");
  const temp = Number(settings?.temperature);
  const generationConfig = Number.isFinite(temp) ? { temperature: Math.min(2, Math.max(0, temp)) } : undefined;

  const historyLimit = modelCfg.ultra ? 80 : 40;
  const contents = messages.slice(-historyLimit).map((m) => {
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
          ...(generationConfig ? { generationConfig } : {}),
        }),
      }
    ).catch((e) => ({ ok: false, status: 502, text: async () => e.message }));

  const ALLOWED_OVERRIDES = new Set(["gemini-3.5-flash-lite", "gemini-3.5-flash"]);
  const overrideApi = ALLOWED_OVERRIDES.has(settings?.devApiModelOverride) ? settings.devApiModelOverride : "";
  const primaryModel = overrideApi || modelCfg.apiModel || MODEL;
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

const LIKES_FILE = path.join(__dirname, "likes.json");
function readLikesData() {
  try {
    const raw = JSON.parse(fs.readFileSync(LIKES_FILE, "utf8"));
    return {
      likes: Math.max(0, parseInt(raw?.likes ?? raw?.count, 10) || 0),
      dislikes: Math.max(0, parseInt(raw?.dislikes, 10) || 0),
    };
  } catch {
    return { likes: 0, dislikes: 0 };
  }
}
function writeLikesData(likes, dislikes) {
  const safe = {
    likes: Math.max(0, parseInt(likes, 10) || 0),
    dislikes: Math.max(0, parseInt(dislikes, 10) || 0),
    updatedAt: Date.now(),
  };
  try {
    fs.writeFileSync(LIKES_FILE, JSON.stringify(safe, null, 2));
  } catch {}
  return { likes: safe.likes, dislikes: safe.dislikes };
}

const activePresence = new Map();
function prunePresence() {
  const cutoff = Date.now() - 30_000;
  for (const [k, ts] of activePresence.entries()) {
    if (ts < cutoff) activePresence.delete(k);
  }
}

http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/api/chat") {
      handleChat(req, res).catch((e) => {
        console.error(e);
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
    } else if (req.url === "/api/presence" && (req.method === "GET" || req.method === "POST")) {
      let raw = "";
      req.on("data", (c) => {
        raw += c;
        if (raw.length > 2048) req.destroy();
      });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(raw || "{}");
          const id = typeof parsed.id === "string" ? parsed.id.slice(0, 64) : "";
          if (id) {
            if (parsed.leave) activePresence.delete(id);
            else activePresence.set(id, Date.now());
          }
        } catch {}
        prunePresence();
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ online: Math.max(1, activePresence.size) }));
      });
    } else if (req.url === "/api/likes" && req.method === "GET") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(readLikesData()));
    } else if (req.url === "/api/likes" && req.method === "POST") {
      let raw = "";
      req.on("data", (c) => {
        raw += c;
        if (raw.length > 4096) req.destroy();
      });
      req.on("end", () => {
        let likesDelta = 0;
        let dislikesDelta = 0;
        try {
          const parsed = JSON.parse(raw || "{}");
          if (parsed.likesDelta === 1 || parsed.likesDelta === -1) likesDelta = parsed.likesDelta;
          if (parsed.dislikesDelta === 1 || parsed.dislikesDelta === -1) dislikesDelta = parsed.dislikesDelta;
        } catch {}
        const cur = readLikesData();
        const next = writeLikesData(cur.likes + likesDelta, cur.dislikes + dislikesDelta);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(next));
      });
    } else if (req.method === "GET") {
      serveStatic(req, res);
    } else {
      res.writeHead(405).end();
    }
  })
  .listen(PORT, () => console.log(`JaceGBT running at http://localhost:${PORT} (model: ${MODEL})`));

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

// JaceGBT front-end: chat state (localStorage), model selector, streaming, pictures, and a tiny Markdown renderer.
const $ = (s) => document.querySelector(s);
const messagesEl = $("#messages");
const input = $("#input");
const sendBtn = $("#sendBtn");
const historyEl = $("#history");
const titleEl = $("#chatTitle");
const imgBtn = $("#imgBtn");
const imgInput = $("#imgInput");
const imgPreview = $("#imgPreview");
const modelSelect = $("#modelSelect");
const welcomeHTML = $("#welcome").outerHTML;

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

const MODEL_KEY = "jacegbt.model";
if (modelSelect) {
  const savedModel = localStorage.getItem(MODEL_KEY);
  modelSelect.value = savedModel && MODELS[savedModel] ? savedModel : "JaceGBT.FEM 1.0";
  modelSelect.addEventListener("change", () => {
    try {
      localStorage.setItem(MODEL_KEY, modelSelect.value);
    } catch {}
  });
}

const STORE_KEY = "jacegbt.chats";
let chats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
let currentId = null;
let busy = false;
let pendingImages = [];

const save = () => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(chats));
  } catch {}
};
const current = () => chats.find((c) => c.id === currentId);

// ---------- Markdown ----------
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inline(s) {
  return s
    .replace(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g, (_, alt, url) => {
      const cleanUrl = url.trim().replace(/\s+/g, "%20");
      return `<figure class="chat-pic"><img src="${cleanUrl}" alt="${alt}" loading="lazy" /><a class="pic-dl" href="${cleanUrl}" target="_blank" rel="noopener">Open full picture ↗</a></figure>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function renderMarkdown(src) {
  const blocks = [];
  // Pull out fenced code first (handles unterminated fences while streaming)
  src = src.replace(/```(\w*)\n?([\s\S]*?)(```|$)/g, (_, lang, code) => {
    blocks.push(
      `<div class="code-block"><div class="code-head"><span>${escapeHTML(lang || "code")}</span>` +
        `<button class="copy">Copy</button></div><pre><code>${escapeHTML(code.replace(/\n$/, ""))}</code></pre></div>`
    );
    return `\u0000${blocks.length - 1}\u0000`;
  });

  const lines = escapeHTML(src).split("\n");
  let html = "", list = null, para = [];
  const flushPara = () => { if (para.length) { html += `<p>${inline(para.join("<br>"))}</p>`; para = []; } };
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if ((m = line.match(/^\u0000(\d+)\u0000$/))) { flushPara(); closeList(); html += blocks[+m[1]]; }
    else if ((m = line.match(/^(#{1,3})\s+(.*)/))) { flushPara(); closeList(); html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; }
    else if ((m = line.match(/^\s*[-*+]\s+(.*)/))) { flushPara(); if (list !== "ul") { closeList(); html += "<ul>"; list = "ul"; } html += `<li>${inline(m[1])}</li>`; }
    else if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { flushPara(); if (list !== "ol") { closeList(); html += "<ol>"; list = "ol"; } html += `<li>${inline(m[1])}</li>`; }
    else if ((m = line.match(/^&gt;\s?(.*)/))) { flushPara(); closeList(); html += `<blockquote>${inline(m[1])}</blockquote>`; }
    else if (/^\|.*\|$/.test(line.trim()) && /^\|?[\s:|-]+\|?$/.test((lines[i + 1] || "").trim())) {
      flushPara(); closeList();
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      html += "<table><tr>" + cells(line).map((c) => `<th>${c}</th>`).join("") + "</tr>";
      i += 2;
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) { html += "<tr>" + cells(lines[i]).map((c) => `<td>${c}</td>`).join("") + "</tr>"; i++; }
      i--; html += "</table>";
    }
    else if (line.trim() === "") { flushPara(); closeList(); }
    else { closeList(); para.push(line); }
  }
  flushPara(); closeList();
  return html.replace(/\u0000(\d+)\u0000/g, (_, n) => blocks[+n]);
}

function updateBodyMarkdown(body, md) {
  const tmp = document.createElement("div");
  tmp.innerHTML = renderMarkdown(md);
  const existingImgs = new Map();
  body.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (src) existingImgs.set(src, img);
  });
  tmp.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    const prev = src && existingImgs.get(src);
    if (prev) img.replaceWith(prev);
  });
  body.replaceChildren(...tmp.childNodes);
}

// ---------- Pictures ----------
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 1024;
        let { width, height } = img;
        if (width > max || height > max) {
          if (width > height) {
            height = Math.round((height * max) / width);
            width = max;
          } else {
            width = Math.round((width * max) / height);
            height = max;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        resolve({ mimeType: "image/jpeg", data: dataUrl.split(",")[1] });
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderPendingImages() {
  if (!imgPreview) return;
  imgPreview.innerHTML = "";
  imgPreview.hidden = pendingImages.length === 0;
  pendingImages.forEach((img, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "preview-thumb";
    wrap.innerHTML =
      `<img src="data:${img.mimeType};base64,${img.data}" alt="Preview">` +
      `<button type="button" class="remove-pic" aria-label="Remove picture">✕</button>`;
    wrap.querySelector(".remove-pic").onclick = () => {
      pendingImages.splice(idx, 1);
      renderPendingImages();
      updateSend();
    };
    imgPreview.appendChild(wrap);
  });
}

async function addFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
  for (const file of files) {
    if (pendingImages.length >= 4) break;
    try {
      const img = await compressImage(file);
      pendingImages.push(img);
    } catch {}
  }
  renderPendingImages();
  updateSend();
}

// ---------- UI ----------
function renderHistory() {
  historyEl.innerHTML = "";
  for (const c of chats) {
    const item = document.createElement("div");
    item.className = "hist-item" + (c.id === currentId ? " active" : "");
    item.innerHTML = `<span></span><button class="del" title="Delete">✕</button>`;
    item.querySelector("span").textContent = c.title;
    item.onclick = () => openChat(c.id);
    item.querySelector(".del").onclick = (e) => {
      e.stopPropagation();
      chats = chats.filter((x) => x.id !== c.id);
      save();
      if (c.id === currentId) newChat(); else renderHistory();
    };
    historyEl.appendChild(item);
  }
}

function addMessage(role, text, images = [], modelName) {
  $("#welcome")?.remove();
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  const label =
    role === "user"
      ? "You"
      : `JaceGBT <span class="model-badge">${escapeHTML(modelName || modelSelect?.value || "JaceGBT.FEM 1.0")}</span>`;
  el.innerHTML =
    `<div class="avatar">${role === "user" ? "You".slice(0, 1) : '<img src="logo.png" alt="">'}</div>` +
    `<div class="content" style="flex:1;min-width:0"><div class="name">${label}</div><div class="body"></div></div>`;
  const body = el.querySelector(".body");
  if (role === "user") {
    if (images && images.length) {
      const pics = document.createElement("div");
      pics.className = "msg-images";
      for (const img of images) {
        const pic = document.createElement("img");
        pic.className = "user-pic";
        pic.src = `data:${img.mimeType};base64,${img.data}`;
        pic.alt = "Uploaded picture";
        pics.appendChild(pic);
      }
      body.appendChild(pics);
    }
    if (text) {
      const txt = document.createElement("div");
      txt.textContent = text;
      body.appendChild(txt);
    }
  } else {
    body.innerHTML = text ? renderMarkdown(text) : '<div class="typing"><span></span><span></span><span></span></div>';
  }
  messagesEl.appendChild(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return body;
}

function bindWelcome() {
  document.querySelectorAll(".suggestions button").forEach((b) => (b.onclick = () => send(b.textContent)));
}

function newChat() {
  currentId = null;
  messagesEl.innerHTML = welcomeHTML;
  titleEl.textContent = "JaceGBT";
  bindWelcome();
  renderHistory();
  input.focus();
}

function openChat(id) {
  currentId = id;
  const c = current();
  messagesEl.innerHTML = "";
  titleEl.textContent = c.title;
  c.messages.forEach((m) => addMessage(m.role, m.text, m.images, m.model));
  renderHistory();
  if (window.innerWidth <= 760) document.body.classList.add("sidebar-hidden");
}

async function send(text) {
  text = (text || "").trim();
  if ((!text && pendingImages.length === 0) || busy) return;
  busy = true;

  const chosenModel = modelSelect?.value || "JaceGBT.FEM 1.0";
  const modelCfg = MODELS[chosenModel] || MODELS["JaceGBT.FEM 1.0"];

  const images = pendingImages.slice();
  pendingImages = [];
  renderPendingImages();
  updateSend();

  if (!current()) {
    const c = { id: Date.now().toString(36), title: (text || "Picture chat").slice(0, 40), messages: [] };
    chats.unshift(c);
    currentId = c.id;
    titleEl.textContent = c.title;
  }
  const chat = current();
  chat.messages.push({ role: "user", text, ...(images.length ? { images } : {}) });
  save();
  renderHistory();
  addMessage("user", text, images);
  input.value = "";
  autosize();

  const body = addMessage("assistant", "", [], chosenModel);
  let reply = "";
  try {
    if (window.JACEGBT_API === "DIRECT_GEMINI") {
      const contents = chat.messages.slice(-40).map((m) => {
        const parts = [];
        if (Array.isArray(m.images)) {
          for (const img of m.images) {
            parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
          }
        }
        parts.push({ text: String(m.text || (parts.length ? "Describe this picture." : "")) });
        return {
          role: m.role === "assistant" ? "model" : "user",
          parts,
        };
      });
      const systemInstruction = { parts: [{ text: modelCfg.prompt + " " + BASE_INSTRUCTIONS }] };
      const callGemini = (mName) =>
        fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${mName}:streamGenerateContent?alt=sse`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": window.getJaceKey(),
            },
            body: JSON.stringify({ systemInstruction, contents }),
          }
        );
      let res = await callGemini(modelCfg.apiModel);
      if (!res.ok && (res.status === 429 || res.status === 503) && modelCfg.apiModel !== "gemini-3.5-flash-lite") {
        res = await callGemini("gemini-3.5-flash-lite");
      }
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `Error ${res.status}`);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, idx).trim();
          buffer = buffer.slice(idx + 1);
          if (!line.startsWith("data:")) continue;
          try {
            const json = JSON.parse(line.slice(5));
            const parts = json.candidates?.[0]?.content?.parts || [];
            const chunkText = parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
            if (chunkText) {
              reply += chunkText;
              updateBodyMarkdown(body, reply);
              messagesEl.scrollTop = messagesEl.scrollHeight;
            }
          } catch {}
        }
      }
    } else {
      const res = await fetch((window.JACEGBT_API || "") + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chat.messages, model: chosenModel }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Error ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        updateBodyMarkdown(body, reply);
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }
    if (!reply) throw new Error("No response received. Try again.");
    chat.messages.push({ role: "assistant", text: reply, model: chosenModel });
    save();
  } catch (e) {
    body.innerHTML = `<p class="error">⚠️ ${escapeHTML(e.message)}</p>`;
    chat.messages.pop(); // let the user retry
    save();
  } finally {
    busy = false;
    updateSend();
    input.focus();
  }
}

function autosize() {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 200) + "px";
  updateSend();
}
function updateSend() { sendBtn.disabled = busy || (!input.value.trim() && pendingImages.length === 0); }

// ---------- Events ----------
$("#composer").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
input.addEventListener("input", autosize);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
});
imgBtn.addEventListener("click", () => imgInput.click());
imgInput.addEventListener("change", () => {
  addFiles(imgInput.files);
  imgInput.value = "";
});
input.addEventListener("paste", (e) => {
  const files = [];
  for (const item of e.clipboardData?.items || []) {
    if (item.type.startsWith("image/")) {
      const f = item.getAsFile();
      if (f) files.push(f);
    }
  }
  if (files.length) addFiles(files);
});
document.body.addEventListener("dragover", (e) => e.preventDefault());
document.body.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
});

$("#newChat").onclick = newChat;
$("#menuBtn").onclick = () => document.body.classList.toggle("sidebar-hidden");
messagesEl.addEventListener("click", (e) => {
  if (!e.target.classList.contains("copy")) return;
  navigator.clipboard.writeText(e.target.closest(".code-block").querySelector("code").textContent);
  e.target.textContent = "Copied!";
  setTimeout(() => (e.target.textContent = "Copy"), 1500);
});

if (window.innerWidth <= 760) document.body.classList.add("sidebar-hidden");
newChat();

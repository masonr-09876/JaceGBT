// JaceGBT front-end: chat state (localStorage), streaming, and a tiny Markdown renderer.
const $ = (s) => document.querySelector(s);
const messagesEl = $("#messages");
const input = $("#input");
const sendBtn = $("#sendBtn");
const historyEl = $("#history");
const titleEl = $("#chatTitle");
const welcomeHTML = $("#welcome").outerHTML;

const STORE_KEY = "jacegbt.chats";
let chats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
let currentId = null;
let busy = false;

const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(chats));
const current = () => chats.find((c) => c.id === currentId);

// ---------- Markdown ----------
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inline(s) {
  return s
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

function addMessage(role, text) {
  $("#welcome")?.remove();
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  el.innerHTML =
    `<div class="avatar">${role === "user" ? "You".slice(0, 1) : '<img src="logo.png" alt="">'}</div>` +
    `<div class="content" style="flex:1;min-width:0"><div class="name">${role === "user" ? "You" : "JaceGBT"}</div><div class="body"></div></div>`;
  const body = el.querySelector(".body");
  if (role === "user") body.textContent = text;
  else body.innerHTML = text ? renderMarkdown(text) : '<div class="typing"><span></span><span></span><span></span></div>';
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
  c.messages.forEach((m) => addMessage(m.role, m.text));
  renderHistory();
  if (window.innerWidth <= 760) document.body.classList.add("sidebar-hidden");
}

async function send(text) {
  text = text.trim();
  if (!text || busy) return;
  busy = true;
  updateSend();

  if (!current()) {
    const c = { id: Date.now().toString(36), title: text.slice(0, 40), messages: [] };
    chats.unshift(c);
    currentId = c.id;
    titleEl.textContent = c.title;
  }
  const chat = current();
  chat.messages.push({ role: "user", text });
  save();
  renderHistory();
  addMessage("user", text);
  input.value = "";
  autosize();

  const body = addMessage("assistant", "");
  let reply = "";
  try {
    if (window.JACEGBT_API === "DIRECT_GEMINI") {
      const model = window.JACEGBT_MODEL || "gemini-3.5-flash-lite";
      const systemPrompt =
        "You are JaceGBT, a friendly, sharp and helpful AI assistant. " +
        "Answer clearly and concisely. Use Markdown (headings, lists, code blocks) when it helps.";
      const contents = chat.messages.slice(-40).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.text || "") }],
      }));
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": window.getJaceKey(),
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
          }),
        }
      );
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
              body.innerHTML = renderMarkdown(reply);
              messagesEl.scrollTop = messagesEl.scrollHeight;
            }
          } catch {}
        }
      }
    } else {
      const res = await fetch((window.JACEGBT_API || "") + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chat.messages }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Error ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        body.innerHTML = renderMarkdown(reply);
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }
    if (!reply) throw new Error("No response received. Try again.");
    chat.messages.push({ role: "assistant", text: reply });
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
function updateSend() { sendBtn.disabled = busy || !input.value.trim(); }

// ---------- Events ----------
$("#composer").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
input.addEventListener("input", autosize);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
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

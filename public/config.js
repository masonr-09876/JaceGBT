// Where the chat API lives. Locally (npm start) the Node server handles /api/chat.
// On GitHub Pages, requests go to the Cloudflare Worker, which keeps the API key secret.
window.JACEGBT_API = location.hostname.endsWith("github.io")
  ? "WORKER_URL_PLACEHOLDER"
  : "";

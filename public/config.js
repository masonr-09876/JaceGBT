// Locally (npm start), the Node server proxies /api/chat.
// On GitHub Pages, call Gemini's streaming endpoint directly from the browser.
window.JACEGBT_API = location.hostname.endsWith("github.io") ? "DIRECT_GEMINI" : "";
window.JACEGBT_MODEL = "gemini-3.5-flash-lite";
window.getJaceKey = () =>
  localStorage.getItem("jacegbt.apiKey") ||
  atob("QVEuQWI4Uk42TGs4blpJMklZN1JwSnB3b3g=") + atob("RWlSbHl2d09RQ2RsT2ZYeTF4MWZ3dHFBN21B");

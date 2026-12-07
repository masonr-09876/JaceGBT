# JaceGBT

An AI chat website powered by Google Gemini. Streaming replies, Markdown + code rendering, and chat history saved in your browser.

## Run it

Requires Node.js 18+. No dependencies to install.

```bash
cp .env.example .env      # then put your Gemini API key in .env
npm start
```

Open http://localhost:3000.

## Configuration (`.env`)

| Variable         | Default                 | Description            |
| ---------------- | ----------------------- | ---------------------- |
| `GEMINI_API_KEY` | (required)              | Your Gemini API key    |
| `GEMINI_MODEL`   | `gemini-3.5-flash-lite` | Model to use           |
| `PORT`           | `3000`                  | Port the server runs on |

The API key stays on the server (`server.js` proxies requests), so it is never sent to the browser. `.env` is gitignored, so don't commit it.

## Deploying

Works on any Node host (Render, Railway, Fly.io, a VPS…). Set `GEMINI_API_KEY` as an environment variable and use `npm start` as the start command.

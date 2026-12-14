# chatbot-worker (optional Gemini mode)

Only needed if you want AI-written answers. The portfolio works without this (built-in search).

```bash
cd chatbot-worker
npx wrangler login
npx wrangler secret put GEMINI_API_KEY     # paste your free key from https://aistudio.google.com/apikey
npx wrangler deploy                        # prints https://portfolio-chat.<you>.workers.dev
```

Then in the project root create `.env.local` with:

```
VITE_CHAT_ENDPOINT=https://portfolio-chat.<you>.workers.dev
```

Restart `npm run dev`. The header then shows "Powered by Gemini".
Before deploying, open `../packages/folio-chat/worker/gemini-worker.js` and check `ALLOWED_ORIGINS` and `MODEL`.

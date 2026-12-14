# chatbot-worker (Gemini backend for this portfolio only)

A small Cloudflare Worker (free plan) that holds your Gemini key, builds the system prompt from `src/data.js`, and streams Gemini's answer to the chat widget. It is private to this portfolio and not part of the standalone `folio-chat` package.

Safeguards: origin allow-list, 500 chars per message, last 10 turns, 10 requests/min/IP, answers only from your profile data, falls back to local search in the widget on any error.

## Deploy (one time)

1. Get a free key: https://aistudio.google.com/apikey (never paste it in code, chat or git).
2. Create a free Cloudflare account.
3. Check `GEMINI_MODEL` in `wrangler.toml` against the models listed in AI Studio.
4. From the project root:

```bash
npm run chat:context          # regenerates context.generated.js from src/data.js
cd chatbot-worker
npx wrangler login
npx wrangler secret put GEMINI_API_KEY    # paste the key when asked
npx wrangler deploy                       # prints https://portfolio-chat.<you>.workers.dev
```

5. Put that URL in `profile.chatEndpoint` in `src/data.js` (or `VITE_CHAT_ENDPOINT` in `.env.local`), test with `npm run dev`, then deploy the site. The header shows "Powered by Gemini" only when an endpoint is set.

## Test locally

Copy `.dev.vars.example` to `.dev.vars` (git-ignored), add the key, run `npm run chat:dev`, and set `VITE_CHAT_ENDPOINT=http://localhost:8787` in `.env.local`.

## When data.js changes

Run `npm run chat:deploy` (regenerates the context and redeploys).

## Notes

- Allowed origins are in `gemini-worker.js` (`saranramani.github.io`, localhost:5173/4173). Add yours if different.
- Free-tier requests may be used by Google to improve products; do not send private data.
- Set a spending cap/alerts in Google Cloud if you ever enable billing.

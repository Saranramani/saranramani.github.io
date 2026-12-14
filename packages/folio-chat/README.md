# folio-chat

A drop-in chatbot widget that answers visitors' questions about **your** website. No framework, no dependencies (about 9 KB gzipped), styled in a Shadow DOM so it can't clash with your CSS.

- **Works with no API key.** Built-in search (BM25 with synonyms) answers from the details you give it.
- **Optional AI mode.** Point it at a tiny free proxy (included) and Google Gemini writes the answers, using only your content. If the proxy fails or the quota runs out, it silently falls back to the built-in search.
- **Feed it three ways:** a JS array, a Markdown string, or `'auto'` (it reads the sections of the page it's on).
- Light/dark aware, themeable, mobile full-screen sheet, keyboard accessible.

## 1. Use it on any page (no build step)

```html
<script src="folio-chat.iife.js"></script>
<script>
  FolioChat.create({
    name: 'My assistant',
    owner: 'Jane',
    knowledge: 'auto',                 // reads every <section id="..."> on the page
    suggestions: ['What do you do?', 'How can I contact you?'],
  })
</script>
```

See `example/index.html` for a complete page.

## 2. Use it in a React / Vite / any bundled app

```bash
npm install folio-chat     # once published, or: npm install ./packages/folio-chat
```

```js
import { createChatbot } from 'folio-chat'

const bot = createChatbot({ name: 'Assistant', knowledge: myEntries })
// React: call inside useEffect and return () => bot.destroy()
```

## Feeding it your details

**A. Array (best control).**

```js
knowledge: [
  {
    title: 'Opening hours',                       // shown in "related" chips and links
    answer: 'Mon–Fri **7am–6pm**, weekends 8am–3pm.', // **bold**, - lists and [links](https://…) work
    questions: ['When are you open?', 'Are you open on Sunday?'], // optional, boosts matching
    keywords: ['hours', 'schedule', 'weekend'],   // optional
    link: '#hours',                               // optional: adds a "Jump to…" link that scrolls
  },
]
```

**B. Markdown string.** Every `## Heading` starts an entry. Optional `Q:` lines add sample questions, and a `Keywords:` line adds keywords.

```md
## Opening hours
Q: When are you open?
Keywords: hours, schedule
Mon–Fri 7am–6pm, weekends 8am–3pm.
```

**C. `'auto'`.** Reads each `<section id>` of the current page. Add `data-chat-ignore` to any element to hide it from the bot. Call `bot.rescan()` if your content changes after load.

## Options

| Option | Default | Meaning |
|---|---|---|
| `name` | `'Assistant'` | Title in the chat header |
| `owner` | `''` | Whose site it is (used in default texts, e.g. "Saran") |
| `initials` | first 2 letters of `name` | Avatar text |
| `subtitle` | `'Answers from this site'` | Line under the name |
| `greeting` | auto | First message |
| `suggestions` | `[]` | Quick-question chips |
| `knowledge` | `'auto'` | Array, Markdown string, or `'auto'` |
| `contact` | `''` | Markdown appended when the bot can't answer (e.g. your email) |
| `fallback` | auto | Text when nothing matches |
| `endpoint` | `''` | Gemini proxy URL. Empty = local mode |
| `theme` | `{ mode:'auto', accent:'#22d3ee', accent2:'#a78bfa' }` | `mode`: `'auto'` (follows `data-theme` on `<html>` or the OS), `'light'`, `'dark'` |
| `position` | `'right'` | `'right'` or `'left'` |
| `tip` / `tipDelay` | `''` / `3500` | Small bubble above the button |
| `synonyms` | `{}` | Extra synonyms, e.g. `{ price: ['cost','fee'] }` |
| `minScore` | `1.1` | Raise it to make the bot stricter before answering |
| `smalltalk` | `{}` | Override `hello`, `thanks`, `bye`, `who` replies |

Returned object: `open()`, `close()`, `toggle()`, `ask(text)`, `setKnowledge(k)`, `rescan()`, `destroy()`.

## Turning on Gemini answers (free)

A static site can't hide an API key, so the key lives in a tiny Cloudflare Worker (free plan):

1. Create a free key at <https://aistudio.google.com/apikey>.
2. Open `worker/gemini-worker.js`, set `ALLOWED_ORIGINS` to your site address(es), and check `MODEL` against the models listed in AI Studio.
3. Deploy: `npm i -g wrangler`, `wrangler login`, `wrangler secret put GEMINI_API_KEY`, then `wrangler deploy`.
4. Pass the worker URL: `createChatbot({ …, endpoint: 'https://your-worker.workers.dev' })`.

The widget sends the question plus the best-matching entries from your knowledge; the worker tells Gemini to answer only from those, so it can't wander off-topic. Free-tier limits change, so check them in AI Studio. The worker also has a small per-IP limit, and the widget falls back to local answers when a request fails or hits a quota.

## Build, publish and share

```bash
npm install
npm run build          # -> dist/folio-chat.js (ESM) and dist/folio-chat.iife.js (script tag)
npm publish            # share on npm (name must be free; or use a scoped name like @you/folio-chat)
```

Without npm: attach `dist/folio-chat.iife.js` to a GitHub Release, or serve it through jsDelivr straight from your GitHub repo (`https://cdn.jsdelivr.net/gh/<user>/<repo>@<tag>/dist/folio-chat.iife.js`).

## Privacy

In local mode nothing leaves the visitor's browser. In Gemini mode the question and the matched knowledge entries are sent to your worker and on to Google. Say so in your privacy notice if you use it on a business site.

MIT licensed.

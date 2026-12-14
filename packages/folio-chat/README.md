# folio-chat

A drop-in chatbot widget that answers visitors' questions about **your** website. No framework, no dependencies (about 9 KB gzipped), styled in a Shadow DOM so it can't clash with your CSS.

- **Works with no API key.** Built-in search (BM25 with synonyms) answers from the details you give it.
- **Free and private.** Nothing leaves the visitor's browser. No keys, no servers, no cost.
- **Optional: bring your own AI backend.** Set `endpoint` to your own URL and the widget streams answers from it, falling back to the built-in search if it fails.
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
| `endpoint` | `''` | Your own AI backend URL (see below). Empty = local mode |
| `launcherLabel` / `disclaimer` | `''` | Text on the launcher pill / small note under the input |
| `theme` | `{ mode:'auto', accent:'#22d3ee', accent2:'#a78bfa' }` | `mode`: `'auto'` (follows `data-theme` on `<html>` or the OS), `'light'`, `'dark'` |
| `position` | `'right'` | `'right'` or `'left'` |
| `tip` / `tipDelay` | `''` / `3500` | Small bubble above the button |
| `synonyms` | `{}` | Extra synonyms, e.g. `{ price: ['cost','fee'] }` |
| `minScore` | `1.1` | Raise it to make the bot stricter before answering |
| `smalltalk` | `{}` | Override `hello`, `thanks`, `bye`, `who` replies |

Returned object: `open()`, `close()`, `toggle()`, `ask(text)`, `setKnowledge(k)`, `rescan()`, `destroy()`.

## Optional: bring your own AI backend

The package ships **no** AI backend (that would mean API keys and cost). If you want one, build it yourself and set `endpoint`. The widget sends:

```
POST <endpoint>   Content-Type: application/json
{ "question": "...", "history": [{ "role": "user"|"model", "text": "..." }], "context": "...", "site": "https://..." }
```

and accepts either a **streamed plain-text** body (shown progressively) or JSON `{ "answer": "markdown" }`. If the request fails or sends nothing within `endpointTimeout` (15 s), the widget answers from the local search instead. Never put API keys in the page; keep them on your server. Treat `context` as untrusted input.

## Build, publish and share

```bash
npm install
npm run build          # -> dist/folio-chat.js (ESM) and dist/folio-chat.iife.js (script tag)
npm publish            # share on npm (name must be free; or use a scoped name like @you/folio-chat)
```

Without npm: attach `dist/folio-chat.iife.js` to a GitHub Release, or serve it through jsDelivr straight from your GitHub repo (`https://cdn.jsdelivr.net/gh/<user>/<repo>@<tag>/dist/folio-chat.iife.js`).

## Privacy

In local mode nothing leaves the visitor's browser. If you set `endpoint`, questions go to that backend; mention it in your privacy notice.

MIT licensed.

import { Retriever } from './retriever.js'
import { fromPage, fromMarkdown } from './sources.js'
import { css } from './styles.js'

export { Retriever, fromPage, fromMarkdown }

const ICON = {
  chat: '<svg class="chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.6"/></svg>',
  x: '<svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  sparkle: '<svg class="sp" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5Zm6.5 11 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>',
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// Minimal, safe markdown: **bold**, `code`, [text](url), "- " lists, blank-line paragraphs.
function render(md) {
  const inline = (t) =>
    esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|#)[^)\s]*)\)/g, (_, t, u) => {
        const ext = /^https?:/.test(u)
        return `<a href="${u}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${t}</a>`
      })
  return String(md)
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n')
      if (lines.every((l) => /^\s*[-•]\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-•]\s+/, ''))}</li>`).join('')}</ul>`
      return `<p>${lines.map(inline).join('<br>')}</p>`
    })
    .join('')
}

const SMALLTALK = [
  { re: /^(hi|hello|hey|hola|yo|good (morning|afternoon|evening)|namaste|vanakkam)\b/i, key: 'hello' },
  { re: /\b(thanks|thank you|thx|cheers|appreciate)\b/i, key: 'thanks' },
  { re: /^(bye|goodbye|see you|cya)\b/i, key: 'bye' },
  { re: /\b(who are you|what are you|are you (a )?(bot|ai|real|human))\b/i, key: 'who' },
]

export function createChatbot(opts = {}) {
  const o = {
    name: 'Assistant',
    owner: '', // whose site this is, e.g. "Saran" (used in default texts)
    initials: '',
    subtitle: 'Answers from this site',
    greeting: '',
    suggestions: [],
    placeholder: 'Ask a question…',
    fallback: '',
    contact: '', // markdown shown when the bot doesn't know, e.g. "Email me at [a@b.com](mailto:a@b.com)"
    knowledge: 'auto', // array | 'auto' (scan the page) | markdown string
    endpoint: '', // optional: URL of YOUR own AI backend (see README). Empty = fully local, free, no key.
    endpointTimeout: 15000, // max silence while waiting for / receiving a reply
    synonyms: {},
    minScore: 1.1,
    position: 'right', // 'right' | 'left'
    theme: { mode: 'auto', accent: '#22d3ee', accent2: '#a78bfa' }, // mode: 'auto' | 'dark' | 'light'
    launcherLabel: '', // e.g. 'Ask AI about me' makes the button a pill with a sparkle icon
    disclaimer: '', // small print under the input, e.g. 'AI answers can be wrong.'
    tip: '', // small bubble above the launcher, '' to disable
    tipDelay: 3500,
    smalltalk: {},
    attribution: false,
    ...opts,
  }
  o.theme = { mode: 'auto', accent: '#22d3ee', accent2: '#a78bfa', ...(opts.theme || {}) }
  const who = o.owner || o.name
  const poss = o.owner ? (/s$/i.test(o.owner) ? `${o.owner}'` : `${o.owner}'s`) : 'this'
  const talk = {
    hello: o.greeting || `Hi! I'm ${o.name}. Ask me anything about ${poss} site.`,
    thanks: 'Happy to help! Anything else you want to know?',
    bye: 'Bye! Come back any time.',
    who: `I'm ${o.name}, an assistant that answers questions using only the information on this site.`,
    ...o.smalltalk,
  }

  /* ---------- knowledge ---------- */
  const loadKnowledge = () => {
    if (Array.isArray(o.knowledge)) return o.knowledge
    if (typeof o.knowledge === 'string' && o.knowledge !== 'auto') return fromMarkdown(o.knowledge)
    return fromPage(document)
  }
  let retriever = new Retriever(loadKnowledge(), { synonyms: o.synonyms })
  let scanned = o.knowledge === 'auto'

  /* ---------- DOM ---------- */
  const host = document.createElement('div')
  host.setAttribute('data-folio-chat', '')
  const shadow = host.attachShadow({ mode: 'open' })
  shadow.innerHTML = `<style>${css}</style>
  <div class="root ${o.position === 'left' ? 'left' : ''}">
    <section class="panel" role="dialog" aria-label="${esc(o.name)} chat" aria-modal="false">
      <header class="head">
        <div class="avatar">${esc(o.initials || o.name.slice(0, 2).toUpperCase())}<i></i></div>
        <div class="who"><b>${esc(o.name)}</b><small>${esc(o.subtitle)}</small></div>
        <button class="reset" aria-label="Start over" title="Start over">${ICON.reset}</button>
        <button class="close" aria-label="Close chat">${ICON.x}</button>
      </header>
      <div class="msgs" aria-live="polite"></div>
      <form class="form" autocomplete="off">
        <input type="text" maxlength="400" placeholder="${esc(o.placeholder)}" aria-label="Your question" />
        <button class="send" type="submit" aria-label="Send">${ICON.send}</button>
      </form>
      ${o.disclaimer || o.attribution ? `<div class="foot">${esc(o.disclaimer)}${o.disclaimer && o.attribution ? ' · ' : ''}${o.attribution ? 'Powered by folio-chat' : ''}</div>` : ''}
    </section>
    ${o.tip ? `<div class="tip" role="note">${esc(o.tip)}<button aria-label="Dismiss">✕</button></div>` : ''}
    <button class="launcher${o.launcherLabel ? ' pill' : ''}" aria-label="Open chat" aria-expanded="false">${o.launcherLabel ? ICON.sparkle + `<span class="lbl">${esc(o.launcherLabel)}</span>` : ICON.chat}${ICON.x}</button>
  </div>`

  const $ = (s) => shadow.querySelector(s)
  const root = $('.root'), msgs = $('.msgs'), input = $('input'), form = $('.form'), launcher = $('.launcher'), send = $('.send')
  root.style.setProperty('--fc-accent', o.theme.accent)
  root.style.setProperty('--fc-accent2', o.theme.accent2)

  /* ---------- theme ---------- */
  const applyTheme = () => {
    let m = o.theme.mode
    if (m === 'auto') {
      const attr = document.documentElement.dataset.theme
      m = attr === 'light' || attr === 'dark' ? attr : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    }
    root.classList.toggle('light', m === 'light')
    root.classList.toggle('dark', m !== 'light')
  }
  applyTheme()
  const mo = new MutationObserver(applyTheme)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })
  const mq = matchMedia('(prefers-color-scheme: light)')
  mq.addEventListener?.('change', applyTheme)

  /* ---------- messages ---------- */
  const history = []
  const scroll = () => { msgs.scrollTop = msgs.scrollHeight }
  const add = (who2, text) => {
    const d = document.createElement('div')
    d.className = `m ${who2}`
    d.innerHTML = who2 === 'bot' ? render(text) : `<p>${esc(text)}</p>`
    msgs.appendChild(d)
    scroll()
    return d
  }
  const showMore = (items) => {
    msgs.querySelectorAll('.more').forEach((n) => n.remove())
    if (!items.length) return
    const d = document.createElement('div')
    d.className = 'more'
    items.forEach((t) => {
      const b = document.createElement('button')
      b.textContent = t
      b.onclick = () => ask(t)
      d.appendChild(b)
    })
    msgs.appendChild(d)
    scroll()
  }
  const typing = () => {
    const d = document.createElement('div')
    d.className = 'm bot typing'
    d.innerHTML = '<span></span><span></span><span></span>'
    msgs.appendChild(d)
    scroll()
    return d
  }
  let chips = null
  const setChips = (list) => {
    chips?.remove()
    chips = null
    if (!list.length) return
    chips = document.createElement('div')
    chips.className = 'chips'
    list.forEach((t) => {
      const b = document.createElement('button')
      b.className = 'chip'
      b.textContent = t
      b.onclick = () => ask(t)
      chips.appendChild(b)
    })
    msgs.appendChild(chips)
    scroll()
  }

  // in-page links ("#experience") scroll smoothly and keep the chat open
  msgs.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const t = document.querySelector(a.getAttribute('href'))
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (innerWidth <= 520) close() }
  })

  /* ---------- answering ---------- */
  const localAnswer = (q) => {
    if (scanned && !retriever.docs.length) retriever.setEntries(loadKnowledge())
    const res = retriever.search(q, 6)
    if (!res.length || res[0].score < o.minScore) return null
    const top = res[0]
    // same-title chunks (page scanning) are merged so answers read as one piece
    const same = res.filter((r) => r.entry.title === top.entry.title && r.score >= top.score * 0.45).slice(0, 2)
    let text = same.map((r) => r.entry.answer).join('\n\n')
    if (top.entry.link) text += `\n\n[Jump to ${top.entry.title} →](${top.entry.link})`
    const seen = new Set([top.entry.title])
    const related = []
    for (const r of res.slice(1)) {
      if (r.score < top.score * 0.4 || seen.has(r.entry.title)) continue
      seen.add(r.entry.title)
      related.push(r.entry.title)
      if (related.length === 2) break
    }
    return { text, related, context: res.slice(0, 5).map((r) => ({ title: r.entry.title, text: r.entry.answer })) }
  }

  const notFound = () =>
    (o.fallback || `I couldn't find that on this site. Try asking about ${o.owner ? poss : 'the'} ${o.suggestions.length ? 'topics below' : 'main topics of this site'}.`) +
    (o.contact ? `\n\n${o.contact}` : '')

  // Calls your AI endpoint. Reads either a streamed plain-text reply (shown as it arrives) or a JSON {answer}.
  // Throws only when NOTHING was received, so the caller can fall back to local answers.
  const remote = async (q, context, onText) => {
    const ctl = new AbortController()
    let idle = setTimeout(() => ctl.abort(), o.endpointTimeout)
    const bump = () => { clearTimeout(idle); idle = setTimeout(() => ctl.abort(), o.endpointTimeout) }
    let acc = ''
    try {
      const r = await fetch(o.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, history: history.slice(-10), context, site: who }),
        signal: ctl.signal,
      })
      if (!r.ok) throw new Error(String(r.status))
      if ((r.headers.get('content-type') || '').includes('application/json')) {
        const j = await r.json()
        acc = String(j.answer || '')
        if (acc) onText(acc)
      } else {
        const reader = r.body.getReader()
        const dec = new TextDecoder()
        for (;;) {
          const { value, done } = await reader.read()
          if (done) break
          bump()
          acc += dec.decode(value, { stream: true })
          if (acc.trim()) onText(acc)
        }
        acc += dec.decode()
      }
    } catch (e) {
      if (!acc.trim()) throw e // nothing shown yet -> caller falls back
      // a stream that broke half-way keeps what already arrived
    } finally {
      clearTimeout(idle)
    }
    if (!acc.trim()) throw new Error('empty')
    return acc.trim()
  }

  let busy = false
  async function ask(q) {
    q = String(q || '').trim()
    if (!q || busy) return
    busy = true
    send.disabled = true
    setChips([])
    add('me', q)
    history.push({ role: 'user', text: q })
    const t = typing()
    const started = Date.now()
    let answer, more = [], streamed = null

    const talkHit = SMALLTALK.find((s) => s.re.test(q) && q.split(/\s+/).length <= 7)
    if (talkHit) {
      answer = talk[talkHit.key]
    } else {
      const local = localAnswer(q)
      if (o.endpoint) {
        try {
          const ctx = local ? local.context : retriever.search(q, 5).map((r) => ({ title: r.entry.title, text: r.entry.answer }))
          answer = await remote(q, ctx, (txt) => {
            if (!streamed) { t.remove(); streamed = add('bot', '') }
            streamed.innerHTML = render(txt)
            scroll()
          })
        } catch (e) {
          answer = null // network / quota problem -> silently use the local engine
        }
      }
      if (!answer) {
        answer = local ? local.text : notFound()
        more = local ? local.related : o.suggestions.slice(0, 3)
      }
    }
    // a short, natural pause even when the answer is instant
    const wait = Math.max(0, 450 - (Date.now() - started))
    await new Promise((r) => setTimeout(r, wait))
    t.remove()
    if (streamed) streamed.innerHTML = render(answer)
    else add('bot', answer)
    history.push({ role: 'assistant', text: answer })
    showMore(more)
    busy = false
    send.disabled = false
    input.focus({ preventScroll: true })
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const v = input.value
    input.value = ''
    ask(v)
  })

  /* ---------- open / close ---------- */
  let greeted = false
  const greet = () => {
    msgs.innerHTML = ''
    history.length = 0
    add('bot', talk.hello)
    setChips(o.suggestions)
    greeted = true
  }
  const open = () => {
    if (!greeted) greet()
    root.classList.add('open')
    launcher.setAttribute('aria-expanded', 'true')
    launcher.setAttribute('aria-label', 'Close chat')
    $('.tip')?.remove()
    setTimeout(() => input.focus({ preventScroll: true }), 250)
  }
  const close = () => {
    root.classList.remove('open')
    launcher.setAttribute('aria-expanded', 'false')
    launcher.setAttribute('aria-label', 'Open chat')
  }
  const toggle = () => (root.classList.contains('open') ? close() : open())
  launcher.addEventListener('click', toggle)
  $('.close').addEventListener('click', close)
  $('.reset').addEventListener('click', greet)
  shadow.addEventListener('keydown', (e) => { if (e.key === 'Escape') close() })
  $('.tip button')?.addEventListener('click', (e) => { e.stopPropagation(); $('.tip')?.remove() })
  $('.tip')?.addEventListener('click', open)
  let tipTimer
  if (o.tip) {
    const tip = $('.tip')
    tip.style.display = 'none'
    tipTimer = setTimeout(() => { if (tip.isConnected && !root.classList.contains('open')) tip.style.display = '' }, o.tipDelay)
  }

  document.body.appendChild(host)

  return {
    open, close, toggle, ask,
    /** Replace the knowledge (array or markdown). */
    setKnowledge(k) { scanned = false; retriever.setEntries(Array.isArray(k) ? k : fromMarkdown(k)) },
    /** Re-read the page (when o.knowledge === 'auto'). */
    rescan() { retriever.setEntries(fromPage(document)) },
    destroy() { clearTimeout(tipTimer); mo.disconnect(); mq.removeEventListener?.('change', applyTheme); host.remove() },
  }
}

// Plain <script> usage: the IIFE build exposes window.FolioChat.create({...})
export const create = createChatbot

// Helpers that turn "the details of your page" into knowledge entries.

const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim()

/** Split plain text into ~maxLen chunks on sentence boundaries. */
function chunkText(text, maxLen = 420) {
  const sentences = clean(text).match(/[^.!?]+[.!?]*/g) || []
  const out = []
  let cur = ''
  for (const s of sentences) {
    if ((cur + s).length > maxLen && cur) {
      out.push(cur.trim())
      cur = ''
    }
    cur += s + ' '
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

/**
 * Read the current page: every <section id="..."> (or <main> child with an id)
 * becomes one or more knowledge entries, linked back to "#id".
 */
export function fromPage(root = document, { selector = 'section[id], [data-chat-section]', skip = '[data-chat-ignore]' } = {}) {
  const entries = []
  root.querySelectorAll(selector).forEach((el) => {
    if (el.closest(skip)) return
    const id = el.id || el.dataset.chatSection
    const heading = el.querySelector('h1, h2, h3')
    const title = clean(heading ? heading.textContent : id)
    const clone = el.cloneNode(true)
    clone.querySelectorAll('script, style, svg, [data-chat-ignore], [aria-hidden="true"]').forEach((n) => n.remove())
    if (heading) clone.querySelectorAll('h1, h2, h3').forEach((h) => h.remove()) // the title is stored separately
    // mark block boundaries so sentences don't glue together, then make each block end in punctuation
    clone.querySelectorAll('p, li, h4, h5, div, br, dd, dt, td').forEach((n) => n.append('\u00b6'))
    const text = clone.textContent
      .split('\u00b6')
      .map(clean)
      .filter(Boolean)
      .map((t) => (/[.!?:]$/.test(t) ? t : t + '.'))
      .join(' ')
    chunkText(text).forEach((c, i) => entries.push({ id: `${id}-${i}`, title, answer: c, link: `#${id}` }))
  })
  return entries
}

/**
 * Markdown -> entries. Each "## Heading" starts an entry. A line "Q: ..." inside a section
 * adds a sample question; "Keywords: a, b" adds keywords. Everything else is the answer.
 */
export function fromMarkdown(md) {
  const entries = []
  let cur = null
  const push = () => {
    if (cur && cur.answer.trim()) entries.push({ ...cur, answer: cur.answer.trim() })
  }
  for (const line of String(md).split(/\r?\n/)) {
    const h = line.match(/^#{1,3}\s+(.*)/)
    if (h) {
      push()
      cur = { title: clean(h[1]), answer: '', questions: [], keywords: [] }
      continue
    }
    if (!cur) continue
    const q = line.match(/^Q:\s*(.*)/i)
    const k = line.match(/^Keywords:\s*(.*)/i)
    if (q) cur.questions.push(q[1])
    else if (k) cur.keywords.push(...k[1].split(',').map(clean).filter(Boolean))
    else cur.answer += line + '\n'
  }
  push()
  return entries
}

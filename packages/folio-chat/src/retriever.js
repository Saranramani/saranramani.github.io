// Tiny, dependency-free search engine (BM25) used to answer questions locally.
// No API key, no network: it ranks the "knowledge" entries you give it.

const STOP = new Set(
  ('a an the and or but if of to in on at by for with from as is are was were be been being do does did can could ' +
    'should would will shall may might i me my mine you your yours he she it its we our they their this that these ' +
    'those what which who whom whose how when where why about tell give show please any some there here so than then ' +
    'also just very more most want like know').split(' ')
)

// Generic synonyms so "job" finds "experience", "hire" finds "contact", etc.
// Pass your own through options.synonyms to extend or override.
export const DEFAULT_SYNONYMS = {
  job: ['experience', 'work', 'role', 'company', 'employment'],
  jobs: ['experience', 'work', 'role', 'company'],
  career: ['experience', 'work', 'role'],
  employer: ['company', 'experience'],
  company: ['experience', 'employer'],
  project: ['work', 'product', 'built'],
  projects: ['work', 'product', 'built'],
  portfolio: ['work', 'projects'],
  skill: ['skills', 'technology', 'tech', 'stack', 'tools'],
  tech: ['skills', 'stack', 'technology', 'tools'],
  stack: ['skills', 'tech', 'technology', 'tools'],
  technologies: ['skills', 'tech', 'stack'],
  language: ['skills', 'programming'],
  languages: ['skills', 'programming'],
  degree: ['education', 'college', 'university', 'study'],
  college: ['education', 'degree', 'university'],
  university: ['education', 'degree', 'college'],
  study: ['education', 'degree'],
  studied: ['education', 'degree'],
  cgpa: ['education', 'grade', 'marks'],
  certificate: ['certification', 'certifications', 'certified', 'course'],
  certificates: ['certification', 'certifications', 'certified', 'course'],
  certified: ['certification', 'certifications'],
  course: ['certification', 'certifications'],
  email: ['contact', 'mail', 'reach'],
  mail: ['contact', 'email', 'reach'],
  phone: ['contact', 'reach'],
  hire: ['contact', 'available', 'opportunities', 'reach'],
  hiring: ['contact', 'available', 'opportunities'],
  reach: ['contact', 'email'],
  linkedin: ['contact', 'social'],
  github: ['contact', 'social', 'code'],
  resume: ['cv', 'download'],
  cv: ['resume', 'download'],
  location: ['based', 'live', 'city', 'where'],
  based: ['location', 'live', 'city'],
  located: ['location', 'based', 'city', 'live'],
  city: ['location', 'based'],
  country: ['location', 'based'],
  where: [],
  live: ['location', 'based', 'city'],
  salary: ['contact'],
  available: ['availability', 'opportunities', 'hire'],
}

function stem(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y'
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3)
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2)
  if (w.length > 4 && /(ss|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2)
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1)
  return w
}

export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter((t) => t && !STOP.has(t))
    .map(stem)
}

export class Retriever {
  constructor(entries, { synonyms } = {}) {
    this.syn = {}
    const merged = { ...DEFAULT_SYNONYMS, ...(synonyms || {}) }
    for (const k of Object.keys(merged)) this.syn[stem(k)] = merged[k].map((s) => stem(s.toLowerCase()))
    this.setEntries(entries)
  }

  setEntries(entries) {
    this.docs = (entries || []).map((e, i) => {
      const fields = [
        [e.title, 4],
        [(e.questions || []).join(' '), 4],
        [(e.keywords || []).join(' '), 3],
        [e.answer, 1],
      ]
      const tf = new Map()
      let len = 0
      for (const [text, w] of fields) {
        for (const t of tokenize(text)) {
          tf.set(t, (tf.get(t) || 0) + w)
          len += w
        }
      }
      return { entry: { id: e.id ?? String(i), ...e }, tf, len }
    })
    const df = new Map()
    for (const d of this.docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1)
    this.df = df
    this.avgLen = this.docs.reduce((s, d) => s + d.len, 0) / (this.docs.length || 1)
  }

  search(query, limit = 3) {
    const base = tokenize(query)
    if (!base.length || !this.docs.length) return []
    // Original words count fully; synonym expansions count a little.
    const weights = new Map()
    for (const t of base) weights.set(t, Math.max(weights.get(t) || 0, 1))
    for (const t of base) for (const s of this.syn[t] || []) weights.set(s, Math.max(weights.get(s) || 0, 0.35))

    const N = this.docs.length
    const k1 = 1.4
    const b = 0.75
    const results = []
    for (const d of this.docs) {
      let score = 0
      for (const [t, w] of weights) {
        const f = d.tf.get(t)
        if (!f) continue
        const df = this.df.get(t) || 0
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5))
        score += w * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / this.avgLen)))
      }
      if (score > 0) results.push({ entry: d.entry, score })
    }
    results.sort((a, b2) => b2.score - a.score)
    return results.slice(0, limit)
  }
}

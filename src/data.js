// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Saranprabhakaran Ramani',
  shortName: 'Saran',
  designation: 'Programmer', // official designation (payslip). Shown only in Experience and when someone asks the chatbot about the designation
  role: 'Full-Stack Developer', // used everywhere else
  location: 'Chennai, India',
  native: 'Erode',
  timezone: 'Asia/Kolkata',
  email: 'saranramani46@gmail.com',
  linkedin: 'https://linkedin.com/in/saranprabhakaran',
  github: 'https://github.com/Saranramani',
  resume: 'resume.pdf',
  // URL of the deployed Gemini worker (chatbot-worker/README.md). Leave '' to use the built-in free search.
  chatEndpoint: '',
  // Short note shown on the landing page.
  intro:
    'Full-stack developer building reliable web products with React and Django: booking platforms, payments, third-party integrations and fast APIs.',
  summary:
    '3.5+ years of hands-on experience building and maintaining production web applications with React, Redux and Django REST Framework, from database design and third-party integrations to payments and tests.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: 3.5, decimals: 1, suffix: '+', label: 'Years building production apps' },
  { value: 2, suffix: '', label: 'PMS platforms integrated into one flow' },
  { value: 1, suffix: '', label: 'Day to fix an unfamiliar 3D Vista defect' },
  { value: 55, prefix: '29–', suffix: '%', label: 'Faster API responses after DB redesign' },
]

export const project = {
  name: 'Campsite360',
  tagline: 'Campground booking & management platform',
  description:
    'A production platform used by campground and tour operators to manage real-time site availability, guest reservations and payments, with a live, conflict-free reservation system serving many tenant campgrounds.',
  tags: ['React', 'Redux', 'Django', 'DRF', 'MySQL', 'MariaDB', 'Stripe Connect', 'SOAP/XML', 'AWS S3'],
  highlights: [
    { k: '2 PMS', v: 'Integrated into one flow' },
    { k: 'Real-time', v: 'Conflict-free bookings' },
    { k: '29–55%', v: 'Lower API latency' },
  ],
}

export const assistantProject = {
  name: 'Portfolio Assistant',
  tagline: 'Gemini-powered chatbot that answers questions about this portfolio',
  description:
    'The "Ask AI" assistant on this site. Google Gemini answers visitors\' questions, streamed live, using only the facts in my portfolio data. The system prompt is built on the server from the same data file that powers the site, so the answers stay accurate.',
  points: [
    'Streams Gemini replies word by word through a serverless proxy, so the API key never reaches the browser',
    'Grounded prompting: answers only from the portfolio data, declines off-topic requests, ignores prompt-injection attempts',
    'Safeguards: origin allow-list, message-length cap, limited chat history and per-IP rate limiting',
    'Falls back to a built-in search engine when the AI service is unavailable',
  ],
  tags: ['Google Gemini API', 'Prompt engineering', 'Streaming (SSE)', 'Cloudflare Workers', 'JavaScript', 'Shadow DOM'],
  link: 'https://github.com/Saranramani/saranramani.github.io/tree/main/packages/folio-chat',
}

export const job = {
  company: 'E2 Infosystems Pvt Ltd',
  role: 'Programmer',
  alt: 'Full-Stack Developer',
  period: 'Jun 2023 — Present',
  location: 'Chennai, India',
  project: 'Campsite360',
}

export const achievements = [
  {
    icon: 'shield',
    title: 'Two-tier admin system',
    text: 'Built on Django’s auth layer. Super admins onboard companies and manage every campground; company admins are scoped to their own campgrounds and configure PMS integration, bookings and camp settings that drive each live booking widget.',
  },
  {
    icon: 'card',
    title: 'Stripe Connect payments',
    text: 'Built the backend for Stripe Connect, enabling secure multi-merchant transactions.',
  },
  {
    icon: 'plug',
    title: 'Parallel PMS integrations',
    text: 'Two structurally different upstream systems, NewBook (SOAP/XML) and ResNexus (REST/JSON), behind a single booking flow serving every tenant campground.',
  },
  {
    icon: 'cpu',
    title: 'Image processing automation',
    metric: 'OCR',
    keywords: ['image', 'processing', 'ocr', 'opencv', 'tesseract', 'hotspot', 'hotspots', 's3', 'virtual', 'tour', 'sites', 'mapping', 'automation'],
    text: 'Downloads the virtual-tour hotspot images from AWS S3, reads the site name printed on each image with OpenCV + Tesseract OCR, and maps every hotspot to its campground site automatically.',
  },
  {
    icon: 'clock',
    title: 'Background jobs',
    keywords: ['background', 'jobs', 'scheduled', 'cron', 'mutex', 'newbook', 'drift', 'cleanup', 'delete', 'availability', 'stale', 'database'],
    text: 'Two mutex-guarded scheduled jobs: one detects NewBook configuration drift (categories, services, taxes); the other deletes stale availability records older than 15 days so the database stays lean.',
  },
  {
    icon: 'bug',
    title: 'Fast, independent debugging',
    metric: '1',
    text: 'Fixed a 3D Vista virtual-tour hotspot click defect in a single day with no prior exposure, by reverse-engineering its event handling.',
  },
  {
    icon: 'bolt',
    title: 'Database performance',
    metric: '29–55%',
    text: 'Redesigned the availability tables with partitioning, cutting API response latency by 29–55%.',
  },
  {
    icon: 'flask',
    title: 'Test-driven development',
    text: 'Unit and integration tests across the frontend (React Testing Library) and backend (PyTest, Coverage).',
  },
]

export const education = {
  degree: 'B.E. Electronics & Communication Engineering',
  school: 'Sri Shanmugha College of Engineering and Technology, Salem',
  period: '2019 — 2023',
  grade: 'CGPA 8.2',
}

// icon keys map to components in components/TechIcon.jsx
export const skills = [
  { name: 'React.js', cat: 'Frontend', icon: 'react' },
  { name: 'Redux', cat: 'Frontend', icon: 'redux' },
  { name: 'JavaScript', cat: 'Frontend', icon: 'js' },
  { name: 'HTML', cat: 'Frontend', icon: 'html' },
  { name: 'CSS', cat: 'Frontend', icon: 'css' },
  { name: 'Webpack', cat: 'Frontend', icon: 'webpack' },
  { name: 'Python', cat: 'Backend', icon: 'python' },
  { name: 'Django', cat: 'Backend', icon: 'django' },
  { name: 'Django REST Framework', cat: 'Backend', icon: 'drf' },
  { name: 'REST APIs', cat: 'Backend', icon: 'api' },
  { name: 'SOAP / XML', cat: 'Backend', icon: 'xml' },
  { name: 'WebSocket', cat: 'Backend', icon: 'ws' },
  { name: 'Node.js & Express (basics)', cat: 'Backend', icon: 'node' },
  { name: 'MySQL', cat: 'Database', icon: 'mysql' },
  { name: 'MariaDB', cat: 'Database', icon: 'mariadb' },
  { name: 'SQLite', cat: 'Database', icon: 'sqlite' },
  { name: 'Partitioning & indexing', cat: 'Database', icon: 'db' },
  { name: 'Stripe Connect', cat: 'Cloud & Payments', icon: 'stripe' },
  { name: 'AWS S3', cat: 'Cloud & Payments', icon: 'aws' },
  { name: 'AWS CloudFront', cat: 'Cloud & Payments', icon: 'aws' },
  { name: 'Nginx', cat: 'Cloud & Payments', icon: 'nginx' },
  { name: 'PyTest', cat: 'Testing & Tools', icon: 'pytest' },
  { name: 'Coverage', cat: 'Testing & Tools', icon: 'coverage' },
  { name: 'Jest', cat: 'Testing & Tools', icon: 'jest' },
  { name: 'React Testing Library', cat: 'Testing & Tools', icon: 'rtl' },
  { name: 'Git & GitHub', cat: 'Testing & Tools', icon: 'git' },
  { name: 'Tesseract OCR', cat: 'Testing & Tools', icon: 'ocr' },
  { name: '3D Vista', cat: 'Testing & Tools', icon: 'vista' },
  { name: 'Claude Code', cat: 'AI Tools', icon: 'claude' },
  { name: 'Claude Cowork', cat: 'AI Tools', icon: 'claude' },
  { name: 'ChatGPT', cat: 'AI Tools', icon: 'chatgpt' },
  { name: 'MCP', cat: 'AI Tools', icon: 'mcp' },
]

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud & Payments', 'Testing & Tools', 'AI Tools']

// ---------------------------------------------------------------------------
// Certifications (Anthropic Academy courses with hands-on practice).
// Entries with an EMPTY `title` are not shown, so the blank slots at the bottom are ready for you:
// fill in `title` (and optionally `url`, `topic`, `issuer`) and it appears on the site automatically.
// A card with a `url` gets a "Verify" button that opens the link in a new tab.
// ---------------------------------------------------------------------------
export const certIssuer = 'Anthropic Academy'

export const certifications = [
  { title: 'Claude 101', topic: 'Claude', url: '' },
  { title: 'Claude Code 101', topic: 'Claude Code', url: '' },
  { title: 'Introduction to Claude Cowork', topic: 'Claude Cowork', url: '' },
  { title: 'Claude Code in Action', topic: 'Claude Code', url: '' },
  { title: 'AI Fluency Framework: Foundations', topic: 'AI Fluency', url: '' },
  { title: 'Introduction to MCP', topic: 'Model Context Protocol', url: '' },
  // ---- blank slots: fill in to show ----
  { title: '', issuer: '', topic: '', url: '' },
  { title: '', issuer: '', topic: '', url: '' },
  { title: '', issuer: '', topic: '', url: '' },
]

// Links pasted without "https://" are fixed automatically.
const withProtocol = (u) => {
  const t = (u || '').trim()
  return t && !/^https?:\/\//i.test(t) ? `https://${t}` : t
}
export const certList = certifications.filter((c) => c.title.trim()).map((c) => ({ ...c, url: withProtocol(c.url) }))

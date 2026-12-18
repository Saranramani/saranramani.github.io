// Simple, consistent technology marks (not official logos).
const badges = {
  js: { bg: '#f7df1e', fg: '#111', t: 'JS' },
  html: { bg: '#e34f26', fg: '#fff', t: '5' },
  css: { bg: '#1572b6', fg: '#fff', t: '3' },
  webpack: { bg: '#1c78c0', fg: '#fff', t: 'wp' },
  drf: { bg: '#a30000', fg: '#fff', t: 'DRF' },
  api: { bg: '#0ea5e9', fg: '#fff', t: '{ }' },
  xml: { bg: '#f97316', fg: '#fff', t: '</>' },
  ws: { bg: '#6366f1', fg: '#fff', t: 'WS' },
  node: { bg: '#3c873a', fg: '#fff', t: 'N' },
  mysql: { bg: '#00758f', fg: '#fff', t: 'My' },
  mariadb: { bg: '#7a5230', fg: '#fff', t: 'Ma' },
  sqlite: { bg: '#003b57', fg: '#fff', t: 'SQ' },
  db: { bg: '#0f766e', fg: '#fff', t: '▦' },
  stripe: { bg: '#635bff', fg: '#fff', t: 'S' },
  nginx: { bg: '#009639', fg: '#fff', t: 'N' },
  pytest: { bg: '#0a9edc', fg: '#fff', t: 'pt' },
  coverage: { bg: '#16a34a', fg: '#fff', t: '%' },
  jest: { bg: '#c21325', fg: '#fff', t: 'J' },
  rtl: { bg: '#e33332', fg: '#fff', t: 'TL' },
  git: { bg: '#f05032', fg: '#fff', t: 'git' },
  ocr: { bg: '#334155', fg: '#fff', t: 'OCR' },
  ts: { bg: '#3178c6', fg: '#fff', t: 'TS' },
  sql: { bg: '#475569', fg: '#fff', t: 'SQL' },
  express: { bg: '#27272a', fg: '#fff', t: 'ex' },
  tdd: { bg: '#15803d', fg: '#fff', t: 'TDD' },
  opencv: { bg: '#0f766e', fg: '#fff', t: 'CV' },
  claude: { bg: '#d97757', fg: '#fff', t: '✺' },
  claudecode: { bg: '#c2410c', fg: '#fff', t: '>_' },
  chatgpt: { bg: '#10a37f', fg: '#fff', t: 'GPT' },
  ai: { bg: '#7c3aed', fg: '#fff', t: 'AI' },
  vista: { bg: '#0284c7', fg: '#fff', t: '3D' },
}

export default function TechIcon({ name, size = 28 }) {
  if (name === 'react')
    return (
      <svg width={size} height={size} viewBox="-11.5 -10.23 23 20.46" aria-hidden="true">
        <circle r="2.05" fill="#61dafb" />
        <g stroke="#61dafb" fill="none" strokeWidth="1">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  if (name === 'python')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4b8bbe" d="M11.9 2C7 2 7.3 4.1 7.3 4.1v2.2H12v.7H5.4S2 6.6 2 11.9s2.9 5.1 2.9 5.1h1.8v-2.5s-.1-2.9 2.9-2.9h4.9s2.8 0 2.8-2.7V4.6S17.7 2 11.9 2zM9.2 3.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" />
        <path fill="#ffd43b" d="M12.1 22c4.9 0 4.6-2.1 4.6-2.1v-2.2H12V17h6.6s3.4.4 3.4-4.9-2.9-5.1-2.9-5.1h-1.8v2.5s.1 2.9-2.9 2.9H9.5s-2.8 0-2.8 2.7v4.3S6.3 22 12.1 22zm2.7-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" />
      </svg>
    )
  if (name === 'redux')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="#764abc" strokeWidth="2.4" strokeDasharray="12 4" />
        <circle cx="12" cy="12" r="3" fill="#764abc" />
      </svg>
    )
  if (name === 'django')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#0c4b33" />
        <text x="12" y="16.5" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="13" fill="#fff">dj</text>
      </svg>
    )
  if (name === 'aws')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#232f3e" />
        <text x="12" y="13" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="8" fill="#fff">aws</text>
        <path d="M6 16c3.5 2 8.5 2 12 0" stroke="#ff9900" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    )
  const b = badges[name] || { bg: '#475569', fg: '#fff', t: '•' }
  const fs = b.t.length >= 3 ? 7.5 : b.t.length === 2 ? 9.5 : 12
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill={b.bg} />
      <text x="12" y="12" dy="0.35em" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize={fs} fill={b.fg}>
        {b.t}
      </text>
    </svg>
  )
}

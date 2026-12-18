// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Saranprabhakaran Ramani',
  shortName: 'Saran',
  designation: 'Programmer', // official designation (payslip). Shown only in the Experience section
  role: 'Full-Stack Developer', // used everywhere else
  location: 'Chennai, India',
  native: 'Erode',
  timezone: 'Asia/Kolkata',
  email: 'saranramani46@gmail.com',
  linkedin: 'https://linkedin.com/in/saranprabhakaran',
  github: 'https://github.com/Saranramani',
  resume: 'resume.pdf',
  // Short note shown on the landing page.
  intro:
    'Full-stack developer building reliable web products with React and Django: booking platforms, payments, third-party integrations and REST APIs.',
  summary:
    '3.5+ years of hands-on experience building and maintaining production web applications with React, Redux and Django REST Framework, from database design and third-party integrations to payments and tests.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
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
    'A production booking and management platform that enables campground and tour operators to manage site availability, guest reservations and payment workflows across multiple campgrounds.',
  tags: ['React.js', 'Redux', 'Python', 'Django', 'Django REST Framework', 'MySQL', 'MariaDB', 'Stripe Connect', 'AWS S3', 'SOAP/XML', 'REST APIs'],
  highlights: [
    { k: '2 PMS', v: 'Integrated into one flow' },
    { k: 'Real-time', v: 'Conflict-free bookings' },
    { k: '29–55%', v: 'Lower API latency' },
  ],
}

export const job = {
  company: 'E2 Infosystems Pvt Ltd',
  role: 'Programmer',
  alt: 'Full-Stack Developer',
  period: 'Jun 2023 — Present',
  location: 'Chennai, India',
  project: 'Campsite360',
}

// Role-level responsibilities (Experience section), taken from the résumé.
// export const experience = [
//   { title: 'Full-stack development', text: 'Develop and maintain production web applications, contributing to frontend development, backend services, REST APIs and relational database management.' },
//   { title: 'Features and architecture', text: 'Design and implement scalable application features, business logic and integrations while maintaining code quality, reliability and maintainability.' },
//   { title: 'Integrations and payments', text: 'Handle third-party system integrations, payment workflows and data synchronization, ensuring reliable communication between external services and internal applications.' },
//   { title: 'Testing', text: 'Write and maintain unit and integration tests across frontend and backend applications, following test-driven development practices and troubleshooting complex production issues.' },
//   { title: 'Client collaboration', text: 'Collaborate directly with US clients to understand requirements, investigate technical issues, communicate solutions and deliver enhancements through release.' },
// ]
export const experience = [
  {
    title: 'Application development',
    text: 'Build and enhance user-facing features and backend functionality, working across React-based interfaces, Django services and REST APIs.',
  },
  {
    title: 'System design and implementation',
    text: 'Translate business requirements into practical technical solutions, implementing application logic, data workflows and integrations while keeping maintainability in mind.',
  },
  {
    title: 'Integration and data workflows',
    text: 'Work with external platforms and services, handling data exchange, synchronization and payment-related workflows to support end-to-end business operations.',
  },
  {
    title: 'Quality and reliability',
    text: 'Write automated tests, investigate application issues and improve existing implementations to maintain stable and dependable production systems.',
  },
  {
    title: 'Client collaboration',
    text: 'Work directly with US-based clients, discussing requirements, investigating reported issues and coordinating technical improvements through delivery.',
  },
]

// What was built on the Campsite360 project (Projects section), taken from the résumé.
export const projectWork = [
  { icon: 'shield', title: 'Multi-tenant administration', text: 'Built on Django’s auth layer. Super admins onboard companies and manage every campground; company admins are scoped to their own campgrounds and configure PMS integration, bookings and camp settings that drive each live booking widget.'},
  { icon: 'plug', title: 'Third party PMS integrations', text: ' Two structurally different upstream systems, NewBook (SOAP/XML) and ResNexus (REST/JSON) PMS platforms into a unified booking workflow.' },
  { icon: 'card', title: 'Multi-merchant payment workflows', text: 'Implemented Stripe Connect backend workflows to support secure multi-merchant payment transactions.' },
  { icon: 'cpu', title: 'Automated image recognition and mapping', metric: 'OCR', text: 'Developed automated image-processing workflows using AWS S3, OpenCV and Tesseract OCR to identify and map virtual-tour hotspot images to campground sites.' },
  { icon: 'clock', title: 'Concurrent background job execution', text: 'Implemented mutex-protected background jobs for PMS configuration monitoring and stale availability data cleanup.' },
  { icon: 'bolt', title: 'Fast, independent debugging', text:'Fixed a 3D Vista virtual-tour hotspot click defect in a single day with no prior exposure, by reverse-engineering its event handling.'},
  { icon: 'bolt', title: 'Database optimization and partitioning', metric: '29–55%', text: 'Redesigned availability database tables using partitioning, achieving a 29–55% improvement in API response latency.' },
  { icon: 'bug', title: '3D Vista virtual-tour debugging', metric: '1', text: 'Independently investigated and resolved a 3D Vista virtual-tour hotspot interaction issue by reverse-engineering its event-handling behaviour.' },
  { icon: 'bolt', title: 'Test-driven development', text:'Unit and integration tests across the frontend (React Testing Library) and backend (PyTest, Coverage).'},
  { icon: 'bolt', title: 'Client work.', text:'Handles US clients directly, from requirements to release.'},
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
  { name: 'TypeScript', cat: 'Frontend', icon: 'ts' },
  { name: 'HTML', cat: 'Frontend', icon: 'html' },
  { name: 'CSS', cat: 'Frontend', icon: 'css' },
  { name: 'Webpack', cat: 'Frontend', icon: 'webpack' },
  { name: 'Python', cat: 'Backend', icon: 'python' },
  { name: 'Django', cat: 'Backend', icon: 'django' },
  { name: 'Django REST Framework', cat: 'Backend', icon: 'drf' },
  { name: 'REST APIs', cat: 'Backend', icon: 'api' },
  { name: 'SOAP / XML', cat: 'Backend', icon: 'xml' },
  { name: 'WebSocket', cat: 'Backend', icon: 'ws' },
  { name: 'Node.js', cat: 'Backend', icon: 'node' },
  { name: 'Express.js', cat: 'Backend', icon: 'express' },
  { name: 'SQL', cat: 'Database', icon: 'sql' },
  { name: 'MySQL', cat: 'Database', icon: 'mysql' },
  { name: 'MariaDB', cat: 'Database', icon: 'mariadb' },
  { name: 'SQLite', cat: 'Database', icon: 'sqlite' },
  { name: 'Schema design & query optimization', cat: 'Database', icon: 'db' },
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
  { name: 'Test-Driven Development', cat: 'Testing & Tools', icon: 'tdd' },
  { name: 'OpenCV', cat: 'Testing & Tools', icon: 'opencv' },
  { name: 'Tesseract OCR', cat: 'Testing & Tools', icon: 'ocr' },
  { name: '3D Vista', cat: 'Testing & Tools', icon: 'vista' },
  { name: 'Claude', cat: 'AI Tools', icon: 'claude' },
  { name: 'Claude Code', cat: 'AI Tools', icon: 'claudecode' },
  { name: 'ChatGPT', cat: 'AI Tools', icon: 'chatgpt' },
  { name: 'AI-assisted development', cat: 'AI Tools', icon: 'ai' },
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
  { title: 'Claude 101', topic: 'Claude', url: 'https://verify.skilljar.com/c/mv4no7vnikez' },
  { title: 'Claude Code 101', topic: 'Claude Code', url: 'https://verify.skilljar.com/c/i6939yjdq6xj' },
  { title: 'Introduction to Claude Cowork', topic: 'Claude Cowork', url: 'https://verify.skilljar.com/c/ojk6oohr4vsq' },
  { title: 'Claude Code in Action', topic: 'Claude Code', url: 'https://verify.skilljar.com/c/orvg2cqmbiwh' },
  { title: 'AI Fluency Framework: Foundations', topic: 'AI Fluency', url: 'https://verify.skilljar.com/c/zsix5dt2d99w' },
  { title: 'Introduction to MCP', topic: 'Model Context Protocol', url: 'https://verify.skilljar.com/c/3ett9vmmghb3' },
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

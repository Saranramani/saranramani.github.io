// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Saranprabhakaran Ramani',
  shortName: 'Saran',
  role: 'Full-Stack Developer',
  location: 'Chennai, India',
  timezone: 'Asia/Kolkata',
  email: 'saranramani46@gmail.com',
  linkedin: 'https://linkedin.com/in/saranprabhakaran',
  github: '', // add your GitHub profile URL here, e.g. 'https://github.com/your-username'
  resume: 'resume.pdf',
  rotatingWords: ['reliable', 'scalable', 'fast', 'well-tested'],
  summary:
    'Full-stack developer with 3+ years of hands-on experience building and maintaining production web applications with React, Redux and Django REST Framework, from database design and third-party integrations to payments and tests.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years building production apps' },
  { value: 55, prefix: '29–', suffix: '%', label: 'Faster API responses after DB redesign' },
  { value: 2, suffix: '', label: 'PMS platforms integrated into one flow' },
  { value: 1, suffix: ' day', label: 'To fix an unfamiliar 3D Vista defect' },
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

export const job = {
  company: 'E2 Infosystems Pvt Ltd',
  role: 'Full-Stack Developer',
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
    icon: 'plug',
    title: 'Parallel PMS integrations',
    text: 'Two structurally different upstream systems, NewBook (SOAP/XML) and ResNexus (REST/JSON), behind a single booking flow serving every tenant campground.',
  },
  {
    icon: 'card',
    title: 'Stripe Connect payments',
    text: 'Built the backend for Stripe Connect, enabling secure multi-merchant transactions.',
  },
  {
    icon: 'bolt',
    title: 'Database performance',
    metric: '29–55%',
    text: 'Redesigned the availability tables with partitioning, cutting API response latency by 29–55%.',
  },
  {
    icon: 'cpu',
    title: 'Background automation & OCR',
    text: 'Mutex-guarded scheduled jobs: one detects NewBook configuration drift (categories, services, taxes); another runs an OpenCV + Tesseract OCR pipeline that links S3-hosted virtual-tour images to campground sites.',
  },
  {
    icon: 'bug',
    title: 'Fast, independent debugging',
    metric: '1 day',
    text: 'Fixed a 3D Vista virtual-tour hotspot click defect in a single day with no prior exposure, by reverse-engineering its event handling.',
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
]

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud & Payments', 'Testing & Tools']

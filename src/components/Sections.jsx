import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile, stats, project, job, achievements, education, skills, skillCategories } from '../data'
import { Icon, LinkedInIcon } from './Icons'
import TechIcon from './TechIcon'
import { Reveal, SectionTitle, GlowCard, CountUp, MagneticLink } from './ui'

/* ---------------- Marquee ---------------- */
const marqueeItems = ['react', 'redux', 'js', 'python', 'django', 'drf', 'mysql', 'mariadb', 'aws', 'stripe', 'nginx', 'jest', 'pytest', 'git']
const names = { react: 'React', redux: 'Redux', js: 'JavaScript', python: 'Python', django: 'Django', drf: 'DRF', mysql: 'MySQL', mariadb: 'MariaDB', aws: 'AWS', stripe: 'Stripe', nginx: 'Nginx', jest: 'Jest', pytest: 'PyTest', git: 'Git' }

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((n, i) => (
          <span className="marquee-item" key={i}>
            <TechIcon name={n} size={22} /> {names[n]}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- About ---------------- */
function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: profile.timezone }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle eyebrow="About" title={<>Engineer who cares about <span className="grad-text">getting it right</span>.</>} />
        <div className="bento">
          <Reveal className="b-intro">
            <GlowCard className="card intro-card">
              <div className="avatar">
                <span>SR</span>
                <i className="avatar-ring" />
              </div>
              <p className="intro-big">
                I'm <b>Saran</b>, a full-stack developer from Chennai who enjoys the parts of software that have to be
                <span className="hl"> exactly right</span>.
              </p>
              <p>
                Real-time availability, conflict-free reservations, money moving between merchants, and integrations with
                systems that speak very different languages. I own features end-to-end, from React UI and Django REST APIs
                to database design, background jobs and tests.
              </p>
              <p>
                I dig into unfamiliar code, solve hard problems on my own, and work directly with US clients.
              </p>
            </GlowCard>
          </Reveal>

          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.08 * i} className="b-stat">
              <GlowCard className="card stat-card">
                <div className={`stat-num c${i}`}>
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <p>{s.label}</p>
              </GlowCard>
            </Reveal>
          ))}

          <Reveal className="b-now" delay={0.1}>
            <GlowCard className="card now-card">
              <div className="card-label"><span className="live-dot" /> Currently</div>
              <h3>Building <span className="grad-text">Campsite360</span></h3>
              <p>A multi-tenant campground booking platform at E2 Infosystems, used by campground and tour operators in the US.</p>
            </GlowCard>
          </Reveal>

          <Reveal className="b-time" delay={0.15}>
            <GlowCard className="card time-card">
              <div className="card-label"><Icon name="clock" size={14} /> Local time</div>
              <div className="time"><LocalTime /></div>
              <p>{profile.location} · IST</p>
              <div className="globe" aria-hidden="true"><i /><i /><i /></div>
            </GlowCard>
          </Reveal>

          <Reveal className="b-edu" delay={0.2}>
            <GlowCard className="card edu-card">
              <div className="card-label"><Icon name="cap" size={14} /> Education</div>
              <h3>B.E. ECE</h3>
              <p>{education.school.split(',')[0]}</p>
              <div className="edu-meta"><span>{education.grade}</span><span>{education.period}</span></div>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Work ---------------- */
const services = [
  { icon: 'mysql', t: 'MySQL / MariaDB', s: 'Partitioned tables' },
  { icon: 'xml', t: 'NewBook PMS', s: 'SOAP / XML' },
  { icon: 'api', t: 'ResNexus PMS', s: 'REST / JSON' },
  { icon: 'stripe', t: 'Stripe Connect', s: 'Payments' },
  { icon: 'aws', t: 'AWS S3 + OCR', s: 'OpenCV · Tesseract' },
]

function Architecture() {
  return (
    <div className="arch">
      <div className="arch-row two">
        <div className="arch-node fe"><TechIcon name="react" size={22} /><div><b>Admin dashboard</b><small>React + Redux</small></div></div>
        <div className="arch-node fe"><TechIcon name="react" size={22} /><div><b>Booking widget</b><small>Live, per campground</small></div></div>
      </div>
      <div className="beam"><span className="pulse-dot" /></div>
      <div className="arch-row">
        <div className="arch-node api">
          <TechIcon name="django" size={26} />
          <div><b>Django REST Framework API</b><small>Multi-tenant auth · reservations · scheduled jobs</small></div>
        </div>
      </div>
      <div className="beam b2"><span className="pulse-dot" /></div>
      <div className="arch-row services">
        {services.map((s) => (
          <div className="arch-node svc" key={s.t}><TechIcon name={s.icon} size={20} /><div><b>{s.t}</b><small>{s.s}</small></div></div>
        ))}
      </div>
    </div>
  )
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Featured work"
          title={<>Real products, <span className="grad-text">real users</span>.</>}
          sub="The production platform I build and maintain every day, from the interface down to the database."
        />
        <Reveal>
          <GlowCard className="card project-card">
            <div className="project-copy">
              <div className="project-badge"><Icon name="sparkle" size={14} /> Production · Multi-tenant SaaS</div>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-desc">{project.description}</p>
              <div className="project-highlights">
                {project.highlights.map((h) => (
                  <div key={h.k}><b className="grad-text">{h.k}</b><span>{h.v}</span></div>
                ))}
              </div>
              <div className="tags">
                {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
            <div className="project-visual">
              <Architecture />
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Experience ---------------- */
export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Experience"
          title={<>What I've <span className="grad-text">built &amp; shipped</span>.</>}
        />
        <div className="exp-grid">
          <Reveal className="exp-side">
            <GlowCard className="card company-card">
              <div className="company-logo">E2</div>
              <h3>{job.role}</h3>
              <p className="company-name">{job.company}</p>
              <ul className="company-meta">
                <li><Icon name="calendar" size={16} /> {job.period}</li>
                <li><Icon name="pin" size={16} /> {job.location}</li>
                <li><Icon name="layers" size={16} /> Project: {job.project}</li>
                <li><Icon name="users" size={16} /> US client interaction</li>
              </ul>
              <div className="stack-icons">
                {['react', 'redux', 'django', 'python', 'mysql', 'stripe', 'aws'].map((n) => (
                  <span key={n} title={names[n] || n}><TechIcon name={n} size={26} /></span>
                ))}
              </div>
            </GlowCard>
          </Reveal>

          <div className="ach-grid">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={(i % 2) * 0.08} className={a.metric ? 'ach-wrap metric' : 'ach-wrap'}>
                <GlowCard className="card ach-card">
                  <div className="ach-head">
                    <span className="ach-ico"><Icon name={a.icon} size={20} /></span>
                    {a.metric && <span className="ach-metric grad-text">{a.metric}</span>}
                  </div>
                  <h4>{a.title}</h4>
                  <p>{a.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Skills ---------------- */
export function Skills() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? skills : skills.filter((s) => s.cat === cat)
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Skills"
          title={<>The <span className="grad-text">toolbox</span>.</>}
          sub="What I use to design, build, test and ship."
        />
        <Reveal className="filter-bar">
          {skillCategories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cat === c ? 'active' : ''}>
              {cat === c && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span>{c}</span>
            </button>
          ))}
        </Reveal>
        <motion.div layout className="skill-grid">
          <AnimatePresence mode="popLayout">
            {list.map((s) => (
              <motion.div
                layout
                key={s.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard className="card skill-tile">
                  <TechIcon name={s.icon} size={32} />
                  <div>
                    <b>{s.name}</b>
                    <small>{s.cat}</small>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow"><span className="eyebrow-dot" />Contact</span>
            <h2 className="contact-title">
              Let's build something <span className="grad-text">remarkable</span> together.
            </h2>
            <p className="contact-sub">
              Hiring for a full-stack role or have an interesting problem in React or Django? My inbox is always open.
            </p>
            <div className="contact-actions">
              <MagneticLink className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                <Icon name="mail" size={18} /> Say hello
              </MagneticLink>
              <MagneticLink className="btn btn-ghost btn-lg" href={profile.linkedin} target="_blank" rel="noopener">
                <LinkedInIcon /> LinkedIn
              </MagneticLink>
            </div>
            <button className="copy-email" onClick={copy}>
              <span>{profile.email}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="copy-ico">
                  <Icon name={copied ? 'check' : 'copy'} size={16} />
                </motion.span>
              </AnimatePresence>
              <AnimatePresence>
                {copied && (
                  <motion.span className="copied-toast" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="footer-built">Designed &amp; built with React + Vite</span>
        <a href="#top" className="to-top">Back to top <Icon name="arrowUpRight" size={14} /></a>
      </div>
    </footer>
  )
}

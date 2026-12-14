import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile, stats, project, assistantProject, job, achievements, skills, skillCategories, certList, certIssuer } from '../data'
import { Icon, LinkedInIcon, GitHubIcon } from './Icons'
import TechIcon from './TechIcon'
import Orbit from './Orbit'
import { Reveal, SectionTitle, GlowCard, CountUp, MagneticLink } from './ui'

/* ---------------- Shared names (used by Experience) ---------------- */
const names = { react: 'React', redux: 'Redux', js: 'JavaScript', python: 'Python', django: 'Django', drf: 'DRF', mysql: 'MySQL', mariadb: 'MariaDB', aws: 'AWS', stripe: 'Stripe', nginx: 'Nginx', jest: 'Jest', pytest: 'PyTest', git: 'Git' }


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
        <SectionTitle title="About me" />
        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I'm a <b>Full-Stack Developer</b> with <b>3.5+ years</b> of experience at E2 Infosystems in Chennai.
              I hold a B.E. in Electronics and Communication Engineering and moved into software development, where I now work across the
              whole stack: React interfaces, Django REST APIs and the databases behind them.
            </p>
            <p>
              Most of my work is on a production booking platform where speed and reliability matter. I pick up new technologies quickly,
              solve hard problems on my own, and am comfortable diving into unfamiliar code (I fixed a 3D Vista defect in a day with no
              prior exposure). I handle US clients directly and have trained junior developers.
            </p>
            <p>
              I'm also expanding my skills with AI: I use tools like Claude Code and ChatGPT hands-on to build and ship faster, have completed
              Anthropic Academy courses on Claude, Claude Code and MCP, and I'm now moving into generative AI work, starting with the
              assistant on this site.
            </p>
            <ul className="about-facts">
              <li><Icon name="pin" size={16} /> <span>Based in {profile.location}, native of {profile.native}</span></li>
              <li><Icon name="clock" size={16} /> <span>Local time <b><LocalTime /></b> (IST)</span></li>
            </ul>
          </Reveal>
          <div className="about-orbit"><Orbit /></div>
        </div>

        <div className="stat-row">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.06 * i}>
              <GlowCard className="card stat-card">
                <div className={`stat-num c${i}`}>
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <p>{s.label}</p>
              </GlowCard>
            </Reveal>
          ))}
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
          title={'Projects'}
          sub="A production platform I build every day, and a personal project that applies generative AI."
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

        <Reveal delay={0.05}>
          <GlowCard className="card ai-project">
            <div className="ai-top">
              <div>
                <h3>{assistantProject.name}</h3>
                <p className="ai-tagline">{assistantProject.tagline}</p>
              </div>
              <span className="project-badge"><Icon name="sparkle" size={14} /> Personal project</span>
            </div>
            <p className="project-desc">{assistantProject.description}</p>
            <ul className="ai-points">
              {assistantProject.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="ai-foot">
              <div className="tags">{assistantProject.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <a className="ai-link" href={assistantProject.link} target="_blank" rel="noopener">View source <Icon name="arrowUpRight" size={14} /></a>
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
        <SectionTitle title={'Experience'} />
        <div className="exp-grid">
          <Reveal className="exp-side">
            <GlowCard className="card company-card">
              <div className="company-logo">E2</div>
              <h3 className="grad-text">{job.role}</h3>
              <p className="company-alt">{job.alt}</p>
              <p className="company-name">{job.company}</p>
              <ul className="company-meta">
                <li><Icon name="calendar" size={16} /> {job.period}</li>
                <li><Icon name="pin" size={16} /> {job.location}</li>
                <li><Icon name="layers" size={16} /> Project: {job.project}</li>
                <li><Icon name="users" size={16} /> Handles US clients directly</li>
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
        <SectionTitle title="Skills" sub="What I use to design, build, test and ship." />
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

/* ---------------- Certifications ---------------- */
export function Certifications() {
  if (!certList.length) return null
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle title="Certifications" sub="Courses I've completed and applied hands-on." />
        <div className="cert-grid">
          {certList.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.06}>
              <GlowCard className="card cert-card">
                <span className="cert-ico"><Icon name="award" size={20} /></span>
                <div className="cert-body">
                  <h4>{c.title}</h4>
                  <p className="cert-issuer">{c.issuer || certIssuer}</p>
                  {c.topic && <span className="tag">{c.topic}</span>}
                  {c.url ? (
                    <a className="cert-verify" href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title} (opens in a new tab)`}>
                      <Icon name="shield" size={15} /> Verify <Icon name="arrowUpRight" size={13} />
                    </a>
                  ) : (
                    import.meta.env.DEV && <span className="cert-verify is-off" title="Add a url for this certificate in src/data.js">Verify · add link in data.js</span>
                  )}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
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
              {profile.github && (
                <MagneticLink className="btn btn-ghost btn-lg" href={profile.github} target="_blank" rel="noopener">
                  <GitHubIcon /> GitHub
                </MagneticLink>
              )}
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

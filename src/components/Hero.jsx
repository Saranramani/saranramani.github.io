import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profile } from '../data'
import { Icon, LinkedInIcon } from './Icons'
import TechIcon from './TechIcon'
import { MagneticLink } from './ui'

const inner = ['react', 'django', 'python', 'redux']
const outer = ['js', 'drf', 'mysql', 'aws', 'stripe', 'nginx', 'git', 'jest']

const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay: d, ease },
})

function RotatingWord() {
  const words = profile.rotatingWords
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="grad-text rotator-word"
          initial={{ y: '0.6em', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-0.6em', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Orbit() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 80, damping: 15 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 15 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <motion.div
      className="orbit-wrap"
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease }}
    >
      <motion.div className="orbit" style={{ rotateX: rx, rotateY: ry }}>
        <div className="orbit-glow" />
        <div className="ring ring-outer">
          {outer.map((n, i) => (
            <span key={n} className="orbit-item" style={{ '--a': `${(360 / outer.length) * i}deg`, '--r': 'calc(var(--size) * 0.47)' }}>
              <span className="orbit-ico counter-outer"><TechIcon name={n} size={26} /></span>
            </span>
          ))}
        </div>
        <div className="ring ring-inner">
          {inner.map((n, i) => (
            <span key={n} className="orbit-item" style={{ '--a': `${(360 / inner.length) * i + 45}deg`, '--r': 'calc(var(--size) * 0.29)' }}>
              <span className="orbit-ico big counter-inner"><TechIcon name={n} size={34} /></span>
            </span>
          ))}
        </div>
        <div className="core">
          <div className="core-inner">
            <span className="core-text">&lt;/&gt;</span>
          </div>
        </div>
      </motion.div>

      <motion.div className="float-card fc-1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }}>
        <span className="fc-ico green"><Icon name="bolt" size={16} /></span>
        <div><b>29–55%</b><small>faster API responses</small></div>
      </motion.div>
      <motion.div className="float-card fc-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.8, ease }}>
        <span className="fc-ico violet"><Icon name="card" size={16} /></span>
        <div><b>Stripe Connect</b><small>multi-merchant payments</small></div>
      </motion.div>
      <motion.div className="float-card fc-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8, ease }}>
        <span className="fc-ico cyan"><Icon name="shield" size={16} /></span>
        <div><b>Test-driven</b><small>PyTest · RTL · Jest</small></div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.a href="#contact" className="status-pill" {...up(0.05)}>
            <span className="status-dot" />
            Open to new opportunities
            <Icon name="arrow" size={14} />
          </motion.a>

          <motion.p className="hero-hello" {...up(0.15)}>
            Hi, I'm <strong>{profile.name}</strong> 👋
          </motion.p>

          <motion.h1 {...up(0.25)}>
            I build <RotatingWord />
            <br />
            web products with <span className="tech react">React</span> &amp; <span className="tech django">Django</span>.
          </motion.h1>

          <motion.p className="hero-lead" {...up(0.4)}>
            {profile.role} with 3+ years shipping production platforms: multi-tenant booking systems, third-party
            integrations, payments, and APIs that stay fast under real traffic.
          </motion.p>

          <motion.div className="hero-cta" {...up(0.55)}>
            <MagneticLink className="btn btn-primary btn-lg" href="#work">
              View my work <Icon name="arrow" size={18} />
            </MagneticLink>
            <MagneticLink className="btn btn-ghost btn-lg" href={profile.resume} target="_blank" rel="noopener">
              <Icon name="download" size={18} /> Résumé
            </MagneticLink>
          </motion.div>

          <motion.div className="hero-meta" {...up(0.7)}>
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="social"><LinkedInIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="social"><Icon name="mail" size={18} /></a>
            <span className="meta-sep" />
            <span className="meta-item"><Icon name="pin" size={16} /> {profile.location}</span>
          </motion.div>
        </div>

        <Orbit />
      </div>

      <motion.a href="#about" className="scroll-cue" aria-label="Scroll down" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <span className="mouse"><span className="wheel" /></span>
      </motion.a>
    </section>
  )
}

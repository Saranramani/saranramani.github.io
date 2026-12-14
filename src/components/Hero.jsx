import { motion } from 'framer-motion'
import { profile } from '../data'
import { Icon, LinkedInIcon, GitHubIcon } from './Icons'
import { MagneticLink } from './ui'

const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay: d, ease },
})

// Landing page: just the name, a short note and the contact details.
export default function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  const contacts = [
    { icon: <Icon name="mail" size={20} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <LinkedInIcon size={20} />, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, ''), href: profile.linkedin, ext: true },
    profile.github && { icon: <GitHubIcon size={20} />, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github, ext: true },
    { icon: <Icon name="pin" size={20} />, label: 'Based in', value: profile.location },
  ].filter(Boolean)

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <motion.a href="#contact" className="status-pill" {...up(0.05)}>
          <span className="status-dot" />
          Open to new opportunities
          <Icon name="arrow" size={14} />
        </motion.a>

        <motion.div className="hero-role" {...up(0.15)}>
          <span className="designation">{profile.role}</span>
        </motion.div>

        <motion.h1 {...up(0.25)}>
          <span className="name-first">{first}</span>{' '}
          <span className="name-last grad-text">{rest.join(' ')}</span>
        </motion.h1>

        <motion.p className="hero-lead" {...up(0.4)}>{profile.intro}</motion.p>

        <motion.div className="contact-grid" {...up(0.55)}>
          {contacts.map((c) => {
            const Tag = c.href ? 'a' : 'div'
            return (
              <Tag key={c.label} className="contact-chip" {...(c.href ? { href: c.href } : {})} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="cc-ico">{c.icon}</span>
                <span className="cc-text"><small>{c.label}</small><b>{c.value}</b></span>
              </Tag>
            )
          })}
        </motion.div>

        <motion.div className="hero-cta" {...up(0.7)}>
          <MagneticLink className="btn btn-primary btn-lg" href="#work">
            View my work <Icon name="arrow" size={18} />
          </MagneticLink>
          <MagneticLink className="btn btn-ghost btn-lg" href={profile.resume} target="_blank" rel="noopener">
            <Icon name="download" size={18} /> Résumé
          </MagneticLink>
        </motion.div>
      </div>

      <motion.a href="#about" className="scroll-cue" aria-label="Scroll down" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        <span className="mouse"><span className="wheel" /></span>
      </motion.a>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { nav as allNav, profile, certList } from '../data'
import { Icon } from './Icons'

const nav = allNav.filter((n) => n.id !== 'certifications' || certList.length)

function useTheme() {
  const get = () =>
    document.documentElement.dataset.theme ||
    (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  const [theme, setTheme] = useState(get)
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch (e) {}
    setTheme(next)
  }
  return [theme, toggle]
}

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, toggle] = useTheme()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  const [showName, setShowName] = useState(false)

  useEffect(() => {
    // 1) Which section is "current": the last one whose top passed a reading line; none while on the landing page.
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 20)
      const line = innerHeight * 0.35
      let cur = ''
      for (const n of nav) {
        const el = document.getElementById(n.id)
        if (el && el.getBoundingClientRect().top <= line) cur = n.id
      }
      if (innerHeight + y >= document.documentElement.scrollHeight - 4) cur = nav[nav.length - 1].id // bottom of page
      setActive(cur)
      // back on the landing page: drop any leftover #section from the address bar
      if (!cur && window.location.hash) {
        try { history.replaceState(null, '', window.location.pathname + window.location.search) } catch (e) {}
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    // 2) Show the name in the nav only once the big name in the hero has scrolled out of view.
    const h1 = document.querySelector('.hero h1')
    const io = h1 ? new IntersectionObserver(([e]) => setShowName(!e.isIntersecting), { rootMargin: '-72px 0px 0px 0px' }) : null
    if (h1) io.observe(h1)

    // 3) In-page links scroll smoothly without writing "#section" into the URL.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest && e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      if (!id || id === 'top') { e.preventDefault(); window.scrollTo({ top: 0, behavior }); return }
      const el = document.getElementById(id)
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior, block: 'start' }) }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('click', onClick)
      io && io.disconnect()
    }
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${showName ? 'show-name' : ''}`}>
        <div className="nav-inner">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">SR</span>
            <span className="brand-name">{profile.name.split(' ')[0]}<span className="grad-text">.</span></span>
          </a>

          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
                {active === n.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="nav-label">{n.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: 'grid' }}
                >
                  <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
                </motion.span>
              </AnimatePresence>
            </button>
            <button className="icon-btn show-mobile" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
              <Icon name={open ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav>
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className={active === n.id ? 'active' : ''}
                >
                  <span className="mm-num">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              className="btn btn-primary"
              href={`mailto:${profile.email}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Icon name="mail" size={18} /> {profile.email}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

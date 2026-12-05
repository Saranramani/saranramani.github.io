import { useEffect, useRef } from 'react'

// Animated aurora, star field, grain and a cursor spotlight.
export default function Background() {
  const spot = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const el = spot.current
    const onMove = (e) => {
      el.style.setProperty('--x', `${e.clientX}px`)
      el.style.setProperty('--y', `${e.clientY}px`)
      el.style.opacity = 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Slow drifting particles that link up when close — a subtle "network" feel.
  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, dpr, pts, raf
    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || '148,163,184'
    let rgb = color()
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = c.width = innerWidth * dpr
      h = c.height = innerHeight * dpr
      c.style.width = innerWidth + 'px'
      c.style.height = innerHeight + 'px'
      const n = Math.min(70, Math.floor((innerWidth * innerHeight) / 22000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * dpr,
        vy: (Math.random() - 0.5) * 0.25 * dpr,
        r: (Math.random() * 1.2 + 0.4) * dpr,
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const link = 130 * dpr
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        if (!reduce) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb},0.55)`
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < link) {
            ctx.strokeStyle = `rgba(${rgb},${0.14 * (1 - d / link)})`
            ctx.lineWidth = dpr * 0.8
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    resize(); draw()
    const onResize = () => { resize(); if (reduce) draw() }
    const mo = new MutationObserver(() => { rgb = color(); if (reduce) draw() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); mo.disconnect() }
  }, [])

  return (
    <div className="bg" aria-hidden="true">
      <div className="aurora">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <canvas ref={canvas} className="particles" />
      <div className="grid-fade" />
      <div className="grain" />
      <div ref={spot} className="spotlight" />
    </div>
  )
}

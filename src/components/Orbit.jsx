import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import TechIcon from './TechIcon'

const inner = ['react', 'django', 'python', 'redux']
const outer = ['js', 'drf', 'mysql', 'aws', 'stripe', 'nginx', 'git', 'jest']
const ease = [0.22, 1, 0.36, 1]

export default function Orbit() {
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
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease }}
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
    </motion.div>
  )
}


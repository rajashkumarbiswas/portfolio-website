import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { Webhook } from 'lucide-react'

const SIZE = 520 // design size; the whole stage scales down proportionally on small screens
const INNER_R = 150
const OUTER_R = 225
const BADGE = 52
const dev = (n, v = 'original') => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-${v}.svg`

const inner = [
  { name: 'MongoDB', icon: dev('mongodb') },
  { name: 'Express.js', icon: dev('express') },
  { name: 'Node.js', icon: dev('nodejs') },
  { name: 'REST API', Icon: Webhook },
]
const outer = [
  { name: 'React', icon: dev('react') },
  { name: 'HTML5', icon: dev('html5') },
  { name: 'CSS3', icon: dev('css3') },
  { name: 'JavaScript', icon: dev('javascript') },
  { name: 'Next.js', icon: dev('nextjs') },
  { name: 'Tailwind CSS', icon: dev('tailwindcss') },
]

function OrbitItem({ item, angle, offset, radius, onHover }) {
  const [active, setActive] = useState(false)
  const [broken, setBroken] = useState(false)
  // x = r cos(theta), y = r sin(theta): the item is locked to its ring. It is positioned,
  // never rotated, so it stays upright (equivalent to counter-rotating by -angle).
  const x = useTransform(angle, (a) => radius * Math.cos(a + offset))
  const y = useTransform(angle, (a) => radius * Math.sin(a + offset))
  const set = (v) => { setActive(v); onHover(v) }
  return (
    <motion.div className="absolute" style={{ left: SIZE / 2 - BADGE / 2, top: SIZE / 2 - BADGE / 2, x, y, zIndex: active ? 30 : 10 }}>
      <button
        type="button"
        className="grid place-items-center rounded-full border border-slate-200 bg-white shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
        style={{ width: BADGE, height: BADGE }}
        aria-label={item.name}
        onMouseEnter={() => set(true)}
        onMouseLeave={() => set(false)}
        onFocus={() => set(true)}
        onBlur={() => set(false)}
      >
        {item.Icon ? (
          <item.Icon size={26} className="text-slate-800" />
        ) : broken ? (
          <span className="text-[10px] font-bold text-slate-800">{item.name.slice(0, 3)}</span>
        ) : (
          <img src={item.icon} alt="" width="28" height="28" loading="lazy" onError={() => setBroken(true)} />
        )}
      </button>
      <span
        className={`pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white shadow transition-opacity duration-150 ${active ? 'opacity-100' : 'opacity-0'}`}
      >
        {item.name}
      </span>
    </motion.div>
  )
}

function Ring({ r }) {
  return <div className="absolute rounded-full border border-dashed border-line" style={{ width: r * 2, height: r * 2, left: SIZE / 2 - r, top: SIZE / 2 - r }} />
}

export default function HeroOrbit() {
  const reduce = useReducedMotion()
  const innerAngle = useMotionValue(0)
  const outerAngle = useMotionValue(Math.PI / 6)
  const hover = useRef({ inner: false, outer: false })
  const speed = useRef({ inner: 1, outer: 1 })
  const wrap = useRef(null)
  const [scale, setScale] = useState(1)
  const [photoOk, setPhotoOk] = useState(true)

  useLayoutEffect(() => {
    const el = wrap.current
    const measure = () => setScale(Math.min(1, el.clientWidth / SIZE))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Inner and outer rings turn in opposite directions at different speeds, and each eases to a
  // near-stop while one of its own items is hovered.
  useAnimationFrame((_, delta) => {
    const d = Math.min(delta, 50)
    const ease = Math.min(1, d / 160)
    for (const k of ['inner', 'outer']) {
      const target = reduce ? 0 : hover.current[k] ? 0.06 : 1
      speed.current[k] += (target - speed.current[k]) * ease
    }
    innerAngle.set(innerAngle.get() + speed.current.inner * d * 0.00026)
    outerAngle.set(outerAngle.get() - speed.current.outer * d * 0.00017)
  })

  return (
    <div ref={wrap} className="mx-auto w-full max-w-[520px]" style={{ height: SIZE * scale }}>
      <div className="relative" style={{ width: SIZE, height: SIZE, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <Ring r={INNER_R} />
        <Ring r={OUTER_R} />
        <div className="absolute grid h-[190px] w-[190px] place-items-center overflow-hidden rounded-full border-4 border-surface bg-surface shadow-2xl ring-2 ring-accent/60" style={{ left: SIZE / 2 - 95, top: SIZE / 2 - 95 }}>
          {photoOk ? (
            <img src="/profile.jpg" alt="Portrait of Rajesh Kumar Biswas Rupom" className="h-full w-full object-cover" onError={() => setPhotoOk(false)} />
          ) : (
            <span className="grid h-full w-full place-items-center bg-gradient-to-br from-accent/30 to-accent/5 font-display text-5xl font-extrabold text-accent">RKB</span>
          )}
        </div>
        {inner.map((it, i) => (
          <OrbitItem key={it.name} item={it} angle={innerAngle} offset={(i * 2 * Math.PI) / inner.length} radius={INNER_R} onHover={(v) => (hover.current.inner = v)} />
        ))}
        {outer.map((it, i) => (
          <OrbitItem key={it.name} item={it} angle={outerAngle} offset={(i * 2 * Math.PI) / outer.length} radius={OUTER_R} onHover={(v) => (hover.current.outer = v)} />
        ))}
      </div>
    </div>
  )
}

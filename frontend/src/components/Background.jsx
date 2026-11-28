import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

export default function Background() {
  const mx = useMotionValue(-600)
  const my = useMotionValue(-600)
  const x = useSpring(mx, { stiffness: 110, damping: 24 })
  const y = useSpring(my, { stiffness: 110, damping: 24 })

  useEffect(() => {
    // শুধু মাউসযুক্ত ডিভাইসে স্পটলাইট চলবে
    if (!window.matchMedia('(hover: hover)').matches) return
    const move = (e) => { mx.set(e.clientX); my.set(e.clientY) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  const spotlight = useMotionTemplate`radial-gradient(440px circle at ${x}px ${y}px, rgb(var(--accent) / 0.14), transparent 70%)`

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* ভেসে বেড়ানো গোলক */}
      <div className="bg-blob animate-float-a left-[-8%] top-[-10%] h-[420px] w-[420px] bg-accent/20 dark:bg-accent/15" />
      <div className="bg-blob animate-float-b right-[-6%] top-[30%] h-[380px] w-[380px] bg-indigo-500/15 dark:bg-indigo-500/20" />
      <div className="bg-blob animate-float-c bottom-[-12%] left-[25%] h-[400px] w-[400px] bg-teal-500/15 dark:bg-teal-400/10" />

      {/* ডট গ্রিড */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--text) / 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage: 'radial-gradient(ellipse at center, #000 25%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse at center, #000 25%, transparent 75%)',
        }}
      />

      {/* মাউস স্পটলাইট */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
    </div>
  )
}
import { animate, motion, useAnimationControls, useMotionValue, useTransform } from 'framer-motion'

const CORD = 74 // resting cord length (px)
const wobble = { rotate: [0, 8, -6, 4, -2.5, 1.2, 0], transition: { duration: 1.8, ease: 'easeOut' } }

export default function PullCordLamp({ dark, onToggle }) {
  const pull = useMotionValue(0)
  const controls = useAnimationControls()
  const cordHeight = useTransform(pull, (v) => CORD + v + 6)

  // Snap back with a damped spring and let the whole cord swing like a pendulum.
  const release = () => {
    animate(pull, 0, { type: 'spring', stiffness: 420, damping: 8, mass: 0.8 })
    controls.start(wobble)
  }
  const onDragEnd = () => {
    if (pull.get() > 26) onToggle()
    release()
  }
  const onTap = () => {
    animate(pull, 26, { duration: 0.12, ease: 'easeOut' }).then(() => {
      onToggle()
      release()
    })
  }

  return (
    <div className="pointer-events-none fixed right-3 top-0 z-50 w-[72px] sm:right-8" aria-live="polite">
      {/* Warm glow: on in light mode, off in dark mode */}
      <div
        className={`absolute left-1/2 top-[70px] h-56 w-56 -translate-x-1/2 rounded-full transition-opacity duration-500 ${dark ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,.55) 0%, rgba(251,191,36,.18) 40%, transparent 70%)' }}
      />
      <svg viewBox="0 0 72 96" width="72" height="96" className="relative block" aria-hidden="true">
        <line x1="36" y1="0" x2="36" y2="34" strokeWidth="2" className="stroke-slate-700 dark:stroke-slate-300" />
        <rect x="31" y="30" width="10" height="8" rx="2" className="fill-slate-700 dark:fill-slate-400" />
        <path d="M24 38 H48 L68 80 H4 Z" className="fill-slate-800 stroke-slate-900 dark:fill-slate-600 dark:stroke-slate-400" strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="36" cy="82" rx="11" ry="9" className={`transition-all duration-500 ${dark ? 'fill-slate-700 stroke-slate-500' : 'fill-amber-300 stroke-amber-500'}`} strokeWidth="1.5" />
      </svg>

      {/* Idle pendulum sway */}
      <motion.div
        className="absolute left-[59px] top-[78px] w-0"
        style={{ transformOrigin: '50% 0' }}
        animate={{ rotate: [-2.5, 2.5] }}
        transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        {/* Release wobble */}
        <motion.div animate={controls} style={{ transformOrigin: '50% 0' }}>
          <motion.div className="absolute left-0 top-0 w-[2px] -translate-x-1/2 rounded bg-slate-700 dark:bg-slate-300" style={{ height: cordHeight }} />
          <motion.button
            type="button"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="pointer-events-auto absolute left-0 grid h-6 w-6 cursor-grab place-items-center rounded-full border-2 border-amber-600 bg-amber-400 shadow-md active:cursor-grabbing"
            style={{ top: CORD, x: '-50%', y: pull }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 70 }}
            dragElastic={0.15}
            dragMomentum={false}
            onDragEnd={onDragEnd}
            onTap={onTap}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-700" />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

// Slide in from the side, de-blur on enter; reverse on exit
const motionVariants = {
  enter: (d) => ({ x: d > 0 ? 140 : -140, opacity: 0, scale: 0.94, filter: 'blur(8px)' }),
  center: { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
  exit: (d) => ({ x: d > 0 ? -140 : 140, opacity: 0, scale: 0.94, filter: 'blur(8px)' }),
}
// Used when the visitor prefers reduced motion
const fadeVariants = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }

/**
 * slides: [{ key, label, content }]
 * label: accessible name of the whole slideshow
 * interval: milliseconds each slide stays on screen
 * minHeight: Tailwind min-height classes so the page does not jump between slides
 */
export default function Slideshow({ slides, label, interval = 3000, minHeight = 'min-h-[320px]' }) {
  const reduce = useReducedMotion()
  const n = slides.length
  const [[page, dir], setPage] = useState([0, 1])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)

  // "page" grows without bound; the visible slide is page modulo n
  const index = n ? ((page % n) + n) % n : 0
  const canPlay = !reduce && n > 1
  const paused = !canPlay || userPaused || hovered || focused || dragging || tabHidden

  const paginate = (d) => setPage(([p]) => [p + d, d])
  const goTo = (i) => {
    if (i !== index) setPage([page + (i - index), i > index ? 1 : -1])
  }

  // Pause while the browser tab is in the background
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Auto-advance; the timer restarts after every slide change or un-pause
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setPage(([p]) => [p + 1, 1]), interval)
    return () => clearTimeout(timer)
  }, [paused, page, interval])

  if (!n) return null

  const variants = reduce ? fadeVariants : motionVariants
  const timed = canPlay && !paused

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') paginate(1)
        if (e.key === 'ArrowLeft') paginate(-1)
      }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <div className="relative overflow-x-clip" aria-live={paused ? 'polite' : 'off'}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={page}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0.2 : 0.45, ease }}
            drag={n > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragStart={() => setDragging(true)}
            onDragEnd={(_, info) => {
              setDragging(false)
              if (info.offset.x < -70 || info.velocity.x < -500) paginate(1)
              else if (info.offset.x > 70 || info.velocity.x > 500) paginate(-1)
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${n}`}
            className={`slide-card relative flex flex-col justify-center overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent/10 via-surface to-surface p-7 sm:p-12 ${minHeight} ${n > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {/* Decorative corner glow */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">{slides[index].content}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {n > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="font-display text-sm font-bold tabular-nums text-muted">
            {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </p>

          {/* Dots; the active one fills up as the countdown to the next slide */}
          <div className="flex items-center gap-1" role="group" aria-label="Choose slide">
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${s.label}`}
                aria-current={i === index}
                className="grid h-8 place-items-center px-1"
              >
                <span className={`relative block h-2 overflow-hidden rounded-full bg-line transition-all duration-300 ${i === index ? 'w-10' : 'w-2 hover:bg-accent/60'}`}>
                  {i === index && (
                    <motion.span
                      key={`${page}-${timed}`}
                      className="absolute inset-0 origin-left rounded-full bg-accent"
                      initial={{ scaleX: timed ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: timed ? interval / 1000 : 0.2, ease: 'linear' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => paginate(-1)} aria-label="Previous slide" className="hover-btn grid h-10 w-10 place-items-center rounded-full border border-line bg-surface hover:border-accent hover:text-accent">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => paginate(1)} aria-label="Next slide" className="hover-btn grid h-10 w-10 place-items-center rounded-full border border-line bg-surface hover:border-accent hover:text-accent">
              <ChevronRight size={20} />
            </button>
            {canPlay && (
              <button type="button" onClick={() => setUserPaused((v) => !v)} aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'} className="hover-btn grid h-10 w-10 place-items-center rounded-full border border-line bg-surface hover:border-accent hover:text-accent">
                {userPaused ? <Play size={18} /> : <Pause size={18} />}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
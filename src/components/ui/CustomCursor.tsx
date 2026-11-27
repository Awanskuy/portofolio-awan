import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

type Sparkle = {
  id: number
  x: number
  y: number
  size: number
  color: string
  drift: number
}

const SPARKLE_COLORS = [
  'bg-glow shadow-[0_0_10px_rgb(34_211_238_/_1),0_0_20px_rgb(34_211_238_/_0.5)]',
  'bg-violet shadow-[0_0_10px_rgb(139_92_246_/_1),0_0_20px_rgb(139_92_246_/_0.5)]',
  'bg-electric shadow-[0_0_10px_rgb(37_99_235_/_1),0_0_20px_rgb(37_99_235_/_0.5)]',
  'bg-white shadow-[0_0_10px_rgb(255_255_255_/_0.9),0_0_20px_rgb(34_211_238_/_0.5)]',
]
const SPARKLE_LIFE_MS = 900
const SPARKLE_GAP_PX = 26

/**
 * Signature cursor for the dark-futuristic theme: a cyan dot pinned to the
 * pointer plus a spring-lagged gradient ring. Everything renders with
 * screen blending and low opacity so hovered elements stay fully visible
 * underneath. Fast pointer movement sheds a trail of sparkle particles.
 * Only mounts for fine pointers (mouse) with motion allowed.
 */
export function CustomCursor() {
  const reduced = useReducedMotion()
  const [finePointer] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches,
  )
  const enabled = finePointer && !reduced
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [textTarget, setTextTarget] = useState(false)
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  const sparkleId = useRef(0)
  const lastSparkle = useRef<{ x: number; y: number } | null>(null)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target as HTMLElement | null
      setTextTarget(!!target?.closest('input, textarea'))
      setHovering(
        !!target?.closest('a, button, [role="button"], .tilt-card'),
      )

      // Bling-bling trail: shed a sparkle every few pixels of travel
      const last = lastSparkle.current
      if (
        !last ||
        Math.hypot(e.clientX - last.x, e.clientY - last.y) >= SPARKLE_GAP_PX
      ) {
        lastSparkle.current = { x: e.clientX, y: e.clientY }
        const id = ++sparkleId.current
        const sparkle: Sparkle = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 18,
          y: e.clientY + (Math.random() - 0.5) * 18,
          size: 6 + Math.random() * 6,
          color: SPARKLE_COLORS[id % SPARKLE_COLORS.length],
          drift: (Math.random() - 0.5) * 24,
        }
        setSparkles((prev) => [...prev.slice(-14), sparkle])
        window.setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id))
        }, SPARKLE_LIFE_MS)
      }
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const ringScale = pressed ? 0.75 : hovering ? 1.6 : 1
  const fadedOut = !visible || textTarget

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      {/* Bling-bling sparkle trail */}
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.span
            key={s.id}
            className="absolute top-0 left-0"
            style={{ x: s.x, y: s.y }}
          >
            <motion.span
              initial={{ opacity: 0.95, scale: 1, rotate: 0 }}
              animate={{
                opacity: 0,
                scale: 0.15,
                y: -16,
                x: s.drift,
                rotate: 90,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: SPARKLE_LIFE_MS / 1000, ease: 'easeOut' }}
              className={`block ${s.color}`}
              style={{
                width: s.size,
                height: s.size,
                // Diamond silhouette that reads as a glint
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
              }}
            />
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Trailing gradient ring — screen-blended so content stays visible */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute top-0 left-0 mix-blend-screen"
      >
        <motion.div
          animate={{
            scale: ringScale,
            opacity: fadedOut ? 0 : hovering ? 0.85 : 0.4,
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[border-color,box-shadow] duration-300 ${
            hovering
              ? 'border-glow/80 shadow-[0_0_16px_rgb(34_211_238_/_0.5),inset_0_0_10px_rgb(139_92_246_/_0.3)]'
              : 'border-glow/50'
          }`}
        />
      </motion.div>

      {/* Pinned glow dot */}
      <motion.div style={{ x, y }} className="absolute top-0 left-0 mix-blend-screen">
        <motion.div
          animate={{ opacity: fadedOut ? 0 : 0.9, scale: pressed ? 0.6 : 1 }}
          transition={{ duration: 0.15 }}
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow shadow-[0_0_10px_rgb(34_211_238_/_0.8)]"
        />
      </motion.div>
    </div>
  )
}

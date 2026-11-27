import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { Aperture, Sparkles } from 'lucide-react'

/**
 * Auto-detects a personal photo dropped into `src/assets/` — e.g.
 * `photo.png`, `photo.jpg`, `photo.webp`. Until one exists, a monogram
 * placeholder is shown instead. No code change needed to swap it in.
 */
const photoModules = import.meta.glob<string>(
  '../../assets/photo.{png,jpg,jpeg,webp,avif}',
  { eager: true, import: 'default' },
)
const photoSrc = Object.values(photoModules)[0]

/**
 * Portrait card with a pointer-driven 3D tilt, a color aura + white glare
 * that follow the cursor, a shine sweep on hover, and a slow floating
 * loop. Degrades to a static card when prefers-reduced-motion is set.
 */
export function TiltPhotoCard() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18 })

  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const sGx = useSpring(gx, { stiffness: 120, damping: 20 })
  const sGy = useSpring(gy, { stiffness: 120, damping: 20 })

  // White sheen right under the cursor
  const glare = useMotionTemplate`radial-gradient(300px circle at ${sGx}% ${sGy}%, rgb(255 255 255 / 0.16), transparent 45%)`
  // Colored aura that trails the cursor across the whole card
  const aura = useMotionTemplate`radial-gradient(260px circle at ${sGx}% ${sGy}%, rgb(34 211 238 / 0.22), rgb(139 92 246 / 0.12) 45%, transparent 70%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    ry.set((px - 0.5) * 24)
    rx.set((py - 0.5) * -24)
    gx.set(px * 100)
    gy.set(py * 100)
  }

  const handleLeave = () => {
    rx.set(0)
    ry.set(0)
    gx.set(50)
    gy.set(50)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={reduced ? undefined : { scale: 1.04 }}
      animate={reduced ? undefined : { y: [0, -10, 0] }}
      transition={
        reduced ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
      }
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className="tilt-card group relative w-72 sm:w-80"
    >
      {/* Glow bed behind the card */}
      <div
        className="absolute -inset-6 rounded-[2.25rem] bg-gradient-to-tr from-electric/40 via-glow/20 to-violet/40 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-95"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-3.5 shadow-[0_30px_80px_-30px_rgb(37_99_235_/_0.55)] backdrop-blur-xl [transform-style:preserve-3d]">
        {/* Photo / placeholder */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-midnight">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt="Portrait of Muhammad Nasywan Amin"
              className="h-full w-full object-cover"
              loading="eager"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-electric/45 via-surface to-violet/45">
              <span
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
                aria-hidden="true"
              />
              {/* Floating sparkles */}
              {!reduced && (
                <>
                  <motion.span
                    className="absolute left-[18%] top-[22%] text-glow/80"
                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >
                    <Sparkles size={14} />
                  </motion.span>
                  <motion.span
                    className="absolute right-[20%] top-[38%] text-violet/80"
                    animate={{ y: [0, 7, 0], opacity: [0.9, 0.35, 0.9] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                    aria-hidden="true"
                  >
                    <Sparkles size={11} />
                  </motion.span>
                  <motion.span
                    className="absolute bottom-[26%] left-[26%] text-electric/80"
                    animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
                    aria-hidden="true"
                  >
                    <Sparkles size={12} />
                  </motion.span>
                </>
              )}
              <span
                className="font-display text-7xl font-bold tracking-tight text-white/90"
                style={reduced ? undefined : { transform: 'translateZ(46px)' }}
              >
                AA
              </span>
              <span
                className="label-mono"
                style={reduced ? undefined : { transform: 'translateZ(30px)' }}
              >
                NASYWAN.AMIN
              </span>
              <span className="absolute inset-x-6 bottom-7 text-center font-mono text-[10px] leading-relaxed tracking-[0.2em] text-white/30 uppercase">
                // drop photo.png
                <br />
                // in src/assets
              </span>
            </div>
          )}

          {/* Viewfinder corner brackets */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-2 border-l-2 border-glow/60" aria-hidden="true" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-2 border-r-2 border-glow/60" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-glow/60" aria-hidden="true" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 h-4 w-4 border-r-2 border-b-2 border-glow/60" aria-hidden="true" />
        </div>

        {/* Caption — lifted off the card surface for parallax depth */}
        <div
          className="flex items-center justify-between px-1.5 pt-3.5 pb-1"
          style={reduced ? undefined : { transform: 'translateZ(30px)' }}
        >
          <div>
            <p className="font-display text-sm font-semibold sm:text-base">
              Muhammad Nasywan Amin
            </p>
            <p className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">
              Software Developer
            </p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-midnight/70 text-glow">
            <Aperture size={15} aria-hidden="true" />
          </span>
        </div>

        {/* Cursor-following color aura + white glare */}
        {!reduced && (
          <>
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ backgroundImage: aura }}
              aria-hidden="true"
            />
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ backgroundImage: glare }}
              aria-hidden="true"
            />
          </>
        )}

        {/* Diagonal shine sweep on hover */}
        {!reduced && (
          <div
            className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-12 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[120%] group-hover:duration-700"
            aria-hidden="true"
          />
        )}
      </div>
    </motion.div>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { TiltPhotoCard } from '../ui/TiltPhotoCard'
import { TechMarquee } from '../ui/TechMarquee'
import { useLanguage } from '../../lib/i18n'

function scrollToId(id: string, e: React.MouseEvent) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Immersive hero: content on the left, 3D composition on the right. */
export function Hero() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  }
  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -top-1/3 left-1/4 h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgb(37 99 235 / 0.55) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute right-1/4 bottom-0 h-[440px] w-[440px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgb(139 92 246 / 0.55) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(rgb(255 255 255 / 0.025) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.025) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage:
              'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent 80%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 pt-28 pb-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-20">
        {/* ── Left: content ── */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glow opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-glow" />
            </span>
            <span className="label-mono">{t('hero.eyebrow')}</span>
          </motion.div>

          <motion.p variants={item} className="mb-3 text-sm font-medium tracking-wide text-glow/80">
            {t('hero.specialties')}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="font-display text-balance text-5xl leading-[1.04] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {t('hero.title').replace(t('hero.titleAccent'), '')}
            <span className="bg-gradient-to-r from-electric via-glow to-violet bg-clip-text text-transparent">
              {t('hero.titleAccent')}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" onClick={(e) => scrollToId('projects', e)} className="btn-primary">
              <MousePointer2 size={16} aria-hidden="true" />
              {t('hero.ctaProjects')}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" onClick={(e) => scrollToId('contact', e)} className="btn-ghost">
              {t('hero.ctaConnect')}
            </a>
          </motion.div>
        </motion.div>

        {/* ── Right: floating portrait card ── */}
        <motion.div
          initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-first flex justify-center lg:order-none lg:justify-end lg:pr-10"
        >
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 24, rotate: reduced ? 0 : -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltPhotoCard />
          </motion.div>
        </motion.div>
      </div>

      {/* ── Full-width sliding tech stack strip ── */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-6">
        <TechMarquee />
      </div>
    </section>
  )
}

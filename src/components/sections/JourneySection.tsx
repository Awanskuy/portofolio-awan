import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { useRef } from 'react'
import {
  journeyMilestones,
  type JourneyMilestone,
} from '../../data/journey'
import { accentStyles, langValue } from '../../data/projects'
import { useLanguage } from '../../lib/i18n'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Developer Journey — a vertical editorial timeline.
 * Date-free by design: milestones are narrative, not a résumé with
 * fabricated dates or employment entries.
 */
export function JourneySection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion() ?? false
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-44"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgb(139 92 246 / 0.08), transparent 70%), radial-gradient(45% 80% at 20% 0%, rgb(34 211 238 / 0.06), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            index={t('journey.index').split(' / ')[0]}
            eyebrow={t('journey.eyebrow')}
            title={t('journey.title')}
          >
            {t('journey.description')}
          </SectionHeading>
        </motion.div>

        <ol className="relative space-y-10 sm:space-y-14">
          {/* timeline spine */}
          <div
            className="absolute top-3 bottom-3 left-6 w-px sm:left-7"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgb(37 99 235 / 0.35) 15%, rgb(139 92 246 / 0.35) 50%, rgb(34 211 238 / 0.35) 85%, transparent)',
            }}
            aria-hidden="true"
          />

          {journeyMilestones.map((milestone, i) => (
            <JourneyMarker
              key={milestone.number}
              milestone={milestone}
              inView={Boolean(inView)}
              reduced={reduced}
              isLast={i === journeyMilestones.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}

interface JourneyMarkerProps {
  milestone: JourneyMilestone
  inView: boolean
  reduced: boolean
  isLast: boolean
}

function JourneyMarker({
  milestone,
  inView,
  reduced,
  isLast,
}: JourneyMarkerProps) {
  const { lang, t } = useLanguage()
  const ref = useRef<HTMLLIElement>(null)
  const markerInView = useInView(ref, { once: true, margin: '-80px' })
  const accent = accentStyles(milestone.accent)
  const Icon = milestone.icon
  const show = inView && markerInView

  return (
    <li
      ref={ref}
      className="relative pl-20 sm:pl-24"
      aria-label={langValue(milestone.title, lang)}
    >
      {/* node on the spine */}
      <div
        className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-xl bg-midnight sm:h-14 sm:w-14"
        style={{
          boxShadow: `0 0 24px -4px ${accent.glow}, inset 0 0 0 1px ${accent.glow}`,
        }}
        aria-hidden="true"
      >
        <Icon size={20} strokeWidth={1.5} className={accent.text} />
      </div>

      <motion.div
        initial={{ opacity: 0, x: reduced ? 0 : 28 }}
        animate={show ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: reduced ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`relative rounded-xl border border-white/[0.06] bg-surface/30 p-6 transition-colors duration-300 hover:border-white/[0.12] sm:p-8 ${
          isLast ? 'mb-0' : ''
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 hover:opacity-100"
          style={{ background: accent.cardBg }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className={`font-mono text-xs tracking-[0.25em] ${accent.text}`}>
              {milestone.number}
            </span>
            <h3 className="font-display text-xl font-semibold tracking-tight text-white/90 sm:text-2xl">
              {langValue(milestone.title, lang)}
            </h3>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-white/50 sm:text-[15px]">
            {langValue(milestone.description, lang)}
          </p>

          <div className="mt-5">
            <p className="label-mono mb-2.5 text-white/30">{t('journey.tech')}</p>
            <ul className="flex flex-wrap gap-2">
              {milestone.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-white/55 transition-colors duration-200 hover:border-white/20 hover:text-white/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </li>
  )
}
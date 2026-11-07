import { motion, useInView } from 'framer-motion'
import { MapPin, UserRound } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../../lib/i18n'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * About preview: name, title, short bio, location, and a clean
 * photo placeholder to be replaced with a real portrait later.
 */
export function About() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const facts = [
    { label: t('about.fact.location'), value: t('about.location'), Icon: MapPin },
    { label: t('about.fact.field'), value: 'Web & AI', Icon: UserRound },
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: inView ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            index={t('about.index').split(' / ')[0]}
            eyebrow={t('about.index').split(' / ')[1]}
            title={t('about.title')}
          >
            {t('about.bio')}
          </SectionHeading>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-[300px_1fr] md:gap-14">
            {/* Photo placeholder */}
            <figure className="relative mx-auto w-full max-w-[300px] md:mx-0">
              <div
                className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/60"
                style={{
                  background:
                    'radial-gradient(120% 80% at 30% 20%, rgb(37 99 235 / 0.18), transparent 60%), radial-gradient(100% 80% at 80% 90%, rgb(139 92 246 / 0.16), transparent 60%), #111827',
                }}
              >
                <div className="flex flex-col items-center gap-3 text-white/25">
                  <UserRound size={64} strokeWidth={1} aria-hidden="true" />
                  <span className="px-6 text-center font-mono text-[10px] tracking-[0.25em] uppercase">
                    {t('about.photoNote')}
                  </span>
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="sr-only">
                {t('about.photoNote')}
              </figcaption>
            </figure>

            {/* Identity + facts */}
            <div>
              <p className="label-mono mb-4">{t('about.role')}</p>
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Awan Amin
              </h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55">
                {t('about.bio')}
              </p>

              <dl className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {facts.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/[0.06] bg-surface/40 p-5"
                  >
                    <dt className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase">
                      <Icon size={13} aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className="text-sm font-semibold text-white/85">{value}</dd>
                  </div>
                ))}
                <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] p-5">
                  <dt className="mb-2 font-mono text-[10px] tracking-[0.25em] text-emerald-300/60 uppercase">
                    {t('about.fact.status')}
                  </dt>
                  <dd className="text-sm font-semibold text-emerald-200/90">
                    {t('about.status')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

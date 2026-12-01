import { motion, useInView } from 'framer-motion'
import { Award, GraduationCap, MapPin, UserRound, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../../lib/i18n'
import { profile } from '../../data/profile'
import { aboutSrc } from '../../data/photo'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * About preview: name, title, short bio, location, and a clean
 * photo placeholder to be replaced with a real portrait later.
 */
export function About() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const aboutPhoto = profile.photo || aboutSrc

  const facts: { label: string; value: string; hint?: string; Icon: LucideIcon }[] = [
    { label: t('about.fact.location'), value: profile.location, Icon: MapPin },
    { label: t('about.fact.field'), value: t('about.field'), Icon: UserRound },
    {
      label: t('about.fact.education'),
      value: t('about.education'),
      hint: t('about.educationSchool'),
      Icon: GraduationCap,
    },
    { label: t('about.fact.gpa'), value: t('about.gpa'), Icon: Award },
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
                <img
                  src={aboutPhoto}
                  alt={`Portrait of ${profile.name}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-midnight/70 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="sr-only">
                {profile.name}
              </figcaption>
            </figure>

            {/* Identity + facts */}
            <div>
              <p className="label-mono mb-4">{t('about.role')}</p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                {profile.name}
              </h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55">
                {t('about.bio')}
              </p>

              <dl className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] p-5 sm:col-span-2">
                  <dt className="mb-2 font-mono text-[10px] tracking-[0.25em] text-emerald-300/60 uppercase">
                    {t('about.fact.status')}
                  </dt>
                  <dd className="flex items-center gap-2.5 text-sm font-semibold text-emerald-200/90">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {t('about.status')}
                  </dd>
                </div>
                {facts.map(({ label, value, hint, Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/[0.06] bg-surface/40 p-5"
                  >
                    <dt className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-white/35 uppercase">
                      <Icon size={13} aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className="text-sm font-semibold text-white/85">{value}</dd>
                    {hint && (
                      <dd className="mt-1 text-xs leading-relaxed text-white/40">
                        {hint}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

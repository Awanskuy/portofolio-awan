import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '../../lib/i18n'
import { isPlaceholderEmail, profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'

/** Contact section with placeholder contact details (no invented info). */
export function Contact() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = useReducedMotion()

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div
          className="absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse, rgb(37 99 235 / 0.5) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <div ref={ref} className="text-center">
          <div className="flex justify-center">
            <SectionHeading
              index={t('contact.index').split(' / ')[0]}
              eyebrow={t('contact.index').split(' / ')[1]}
              title={t('contact.title')}
            >
              {t('contact.body')}
            </SectionHeading>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 24 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-col items-center gap-8"
          >
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-full border border-white/10 bg-surface/50 px-7 py-4 text-base font-medium text-white/80 transition-all duration-300 hover:border-glow/40 hover:text-white"
            >
              <Mail size={18} aria-hidden="true" className="text-glow" />
              {profile.email}
              {isPlaceholderEmail && (
                <span className="font-mono text-[10px] tracking-widest text-white/30 uppercase">
                  (placeholder)
                </span>
              )}
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/45">
              <span className="flex items-center gap-2">
                <MapPin size={15} aria-hidden="true" className="text-glow/70" />
                {profile.location}
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span className="flex items-center gap-2">
                <span
                  className="relative flex h-2 w-2"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {t('about.status')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

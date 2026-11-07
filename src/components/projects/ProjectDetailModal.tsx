import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, Clock, Github, ImageOff, Sparkles, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { accentStyles, langValue, type Project } from '../../data/projects'
import { useLanguage } from '../../lib/i18n'

interface ProjectDetailModalProps {
  project: Project | null
  onClose: () => void
}

function ModalBody({ project }: { project: Project }) {
  const { lang, t } = useLanguage()
  const accent = accentStyles(project.accent)

  return (
    <>
      <div
        className="relative aspect-[16/7] overflow-hidden rounded-xl border border-white/[0.06]"
        role="img"
        aria-label={`${project.title} — abstract visual placeholder (screenshot coming soon)`}
      >
        <div className="absolute inset-0" style={{ background: accent.cardBg }} />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgb(255 255 255 / 0.03) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.03) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: accent.dot,
            boxShadow: `0 0 24px 6px ${accent.glow}`,
          }}
        />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-midnight/70 px-3 py-1 font-mono text-[9px] tracking-[0.2em] text-white/35 uppercase">
          <ImageOff size={12} aria-hidden="true" />
          Screenshot placeholder
        </div>
      </div>

      <section>
        <h3 className="section-index mb-3">{t('projects.detail.overview')}</h3>
        <p className="text-base leading-relaxed text-white/65">
          {langValue(project.description, lang)}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.06] bg-midnight/50 p-5">
          <h3 className="section-index mb-2">{t('projects.detail.problem')}</h3>
          <p className="text-sm leading-relaxed text-white/55">
            {langValue(project.problem, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-midnight/50 p-5">
          <h3 className="section-index mb-2">{t('projects.detail.solution')}</h3>
          <p className="text-sm leading-relaxed text-white/55">
            {langValue(project.solution, lang)}
          </p>
        </div>
      </div>

      <section>
        <h3 className="section-index mb-4">{t('projects.detail.features')}</h3>
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li
              key={feature.en}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-white/65"
            >
              <CheckCircle
                size={15}
                aria-hidden="true"
                className={`mt-0.5 shrink-0 ${accent.text}`}
              />
              {langValue(feature, lang)}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="section-index mb-3">
          {t('projects.detail.contribution')}
        </h3>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
          <Sparkles
            size={18}
            aria-hidden="true"
            className={`${accent.text} shrink-0`}
          />
          <p className="text-sm leading-relaxed text-white/70">
            {langValue(project.myRole, lang)}
          </p>
        </div>
      </section>

      <section>
        <h3 className="section-index mb-3">{t('projects.detail.tech')}</h3>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white/60"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-6">
        {project.repository ? (
          <a
            href={project.repository}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-midnight/60 px-5 py-3 text-sm font-semibold text-white/80 transition-all duration-200 hover:border-white/25 hover:text-white"
          >
            <Github size={16} aria-hidden="true" />
            {t('projects.openRepo')}
          </a>
        ) : (
          <span
            className="flex items-center gap-2.5 rounded-lg border border-dashed border-white/15 px-5 py-3 font-mono text-xs text-white/35"
            title={t('projects.repoPending')}
          >
            <Github size={15} aria-hidden="true" />
            {t('projects.repoPending')}
          </span>
        )}
      </div>
    </>
  )
}

/**
 * Accessible project detail experience.
 * - Focus moves to the close button on open; restored on close.
 * - Esc key and backdrop click both close.
 * - Body scroll is locked while open.
 */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { lang, t } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  const prevFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (project) {
      prevFocus.current = document.activeElement as HTMLElement | null
      closeRef.current?.focus()
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
      prevFocus.current?.focus()
    }
  }, [project])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  const accent = project ? accentStyles(project.accent) : accentStyles('electric')

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <div
            className="absolute inset-0 bg-midnight/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-white/[0.08] bg-surface sm:max-w-3xl sm:rounded-2xl"
          >
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{
                background: `linear-gradient(90deg, ${accent.glow}, transparent 70%)`,
              }}
              aria-hidden="true"
            />

            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.06] bg-surface/95 p-6 backdrop-blur-md sm:p-8">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-[10px] tracking-[0.2em] uppercase ${accent.text}`}
                  >
                    {langValue(project.category, lang)}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-midnight/50 px-2.5 py-1 text-[10px] font-medium text-white/55">
                    <Clock size={11} aria-hidden="true" />
                    {t(`projects.status.${project.status}`)}
                  </span>
                </div>
                <h2
                  id="project-detail-title"
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-white/25 hover:text-white"
                aria-label={t('projects.detail.close')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-9 p-6 sm:p-8">
              <ModalBody project={project} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { useRef, type MouseEvent } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUpRight, Clock, Github, ImageOff } from 'lucide-react'
import {
  accentStyles,
  langValue,
  type Project,
} from '../../data/projects'
import { useLanguage } from '../../lib/i18n'

interface ProjectCardProps {
  project: Project
  /** Featured cards get a larger, more prominent treatment */
  featured?: boolean
  onSelect: (project: Project) => void
}

/** Abstract CSS-based visual for each project — never a real screenshot. */
function ProjectVisual({ project }: { project: Project }) {
  const accent = accentStyles(project.accent)
  const satellites: { top: string; left: string }[] = [
    { top: '20%', left: '72%' },
    { top: '70%', left: '24%' },
    { top: '42%', left: '82%' },
  ]
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      role="img"
      aria-label={`${project.title} — abstract visual placeholder (screenshot coming soon)`}
    >
      <div
        className="absolute inset-0"
        style={{ background: accent.cardBg }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgb(255 255 255 / 0.03) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.03) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />
      <div
        className="project-visual-ring absolute rounded-full border"
        style={{
          inset: '12% 8%',
          opacity: 0.28,
          borderStyle: 'dashed',
          borderColor: 'rgb(255 255 255 / 0.25)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute rounded-full border border-white/10"
        style={{ inset: '24% 18%', opacity: 0.5 }}
        aria-hidden="true"
      />
      <div
        className={`absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${accent.dot}`}
        style={{ boxShadow: `0 0 18px 4px ${accent.glow}` }}
        aria-hidden="true"
      />
      {satellites.map((pos, i) => (
        <span
          key={i}
          className={`absolute h-1.5 w-1.5 rounded-full ${accent.dot} opacity-70`}
          style={pos}
          aria-hidden="true"
        />
      ))}
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-midnight/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase">
        <ImageOff size={11} aria-hidden="true" />
        {project.title} · visual placeholder
      </div>
    </div>
  )
}

/**
 * Editorial project card with subtle 3D tilt on pointer move,
 * hover glow, and full keyboard accessibility.
 */
export function ProjectCard({ project, featured, onSelect }: ProjectCardProps) {
  const { lang, t } = useLanguage()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 120, damping: 18 })
  const sy = useSpring(y, { stiffness: 120, damping: 18 })

  const accent = accentStyles(project.accent)
  const statusLabel = t(`projects.status.${project.status}`)

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 6)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * -6)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`tilt-perspective ${featured ? 'lg:col-span-2' : ''}`}
    >
      <motion.button
        ref={ref}
        type="button"
        onClick={() => onSelect(project)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={reduced ? undefined : { x: sx, y: sy, transformPerspective: 1200 }}
        className={`group tilt-card relative block w-full overflow-hidden rounded-2xl
          border border-white/[0.07] bg-surface/40 text-left
          transition-[border-color,box-shadow] duration-300 ${accent.border}
          hover:shadow-[0_24px_80px_-24px_${accent.glow}]
          ${featured ? 'flex flex-col' : ''}`}
        aria-label={`${project.title} — ${t('projects.viewDetails')}`}
      >
        <div
          className={`relative overflow-hidden ${
            featured
              ? 'aspect-[16/9] w-full lg:h-full lg:min-h-[320px] lg:aspect-auto'
              : 'aspect-[16/10] w-full'
          }`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <ProjectVisual project={project} />
          </div>

          {featured && (
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-midnight/80 px-3 py-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] tracking-[0.25em] text-white/70 uppercase">
                {t('projects.featured')}
              </span>
            </div>
          )}

          <div
            className="absolute top-4 right-4 z-10 font-display text-4xl font-bold text-white/10 transition-colors duration-300 group-hover:text-white/25 sm:text-5xl"
            aria-hidden="true"
          >
            {project.number}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-[10px] tracking-[0.2em] uppercase ${accent.text}`}
            >
              {langValue(project.category, lang)}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-midnight/50 px-2.5 py-1 text-[10px] font-medium text-white/55">
              <Clock size={11} aria-hidden="true" />
              {statusLabel}
            </span>
          </div>

          <h3
            className={`font-display leading-tight tracking-tight ${
              featured
                ? 'text-3xl font-bold sm:text-4xl'
                : 'text-xl font-bold sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`text-sm leading-relaxed text-white/55 ${
              featured ? 'max-w-2xl text-base' : ''
            }`}
          >
            {langValue(project.description, lang)}
          </p>

          <div className="mt-1 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] tracking-wide text-white/50 transition-colors duration-200 group-hover:border-white/20 group-hover:text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
            <span className="font-mono text-[10px] tracking-[0.15em] text-white/35 uppercase">
              {langValue(project.myRole, lang)}
            </span>
            <div className="flex items-center gap-3">
              {project.repository ? (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-200 hover:border-white/25 hover:text-white"
                  aria-label={`${t('projects.openRepo')}: ${project.title}`}
                >
                  <Github size={15} aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="flex h-9 items-center rounded-full border border-dashed border-white/15 px-3 font-mono text-[9px] tracking-[0.15em] text-white/30 uppercase"
                  title={t('projects.repoPending')}
                >
                  {t('projects.repoPending').split(' ')[0]}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-colors duration-200 group-hover:text-white">
                {t('projects.viewCase')}
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${accent.text} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                />
              </span>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  )
}

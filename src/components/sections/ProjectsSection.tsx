import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { useRef } from 'react'
import { projects, type Project } from '../../data/projects'
import { useLanguage } from '../../lib/i18n'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectDetailModal } from '../projects/ProjectDetailModal'

/**
 * Featured Projects section — editorial grid with a large featured card,
 * two standard cards, and an accessible detail modal.
 */
export function ProjectsSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState<Project | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const inView = useInView(gridRef, { once: true, margin: '-60px' })

  const [featured, ...rest] = projects

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      {/* subtle top glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgb(37 99 235 / 0.08), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            index={t('projects.index').split(' / ')[0]}
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
          >
            {t('projects.placeholderNote')}
          </SectionHeading>

          {/* Editorial grid: featured spans 2 cols, others fill remaining space */}
          <div ref={gridRef} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {featured && (
              <ProjectCard
                project={featured}
                featured
                onSelect={setSelected}
              />
            )}
            {rest.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

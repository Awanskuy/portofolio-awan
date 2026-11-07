import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { useRef } from 'react'
import {
  skillCategories,
  type Skill,
  type SkillCategory,
} from '../../data/skills'
import { accentStyles, langValue } from '../../data/projects'
import { useLanguage } from '../../lib/i18n'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Technology Stack section — an asymmetric, editorial card grid.
 * No proficiency percentages, no logo wall, no generic dashboard:
 * every chip carries a factual status ("used" / "exploring") only.
 */
export function SkillsSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion() ?? false
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-44"
        style={{
          background:
            'radial-gradient(55% 100% at 30% 0%, rgb(37 99 235 / 0.09), transparent 70%), radial-gradient(45% 90% at 80% 0%, rgb(139 92 246 / 0.07), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            index={t('skills.index').split(' / ')[0]}
            eyebrow={t('skills.eyebrow')}
            title={t('skills.title')}
          >
            {t('skills.description')}
          </SectionHeading>
        </motion.div>

        {/* Status legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <span className="flex items-center gap-2.5 text-xs font-medium text-white/50">
            <span
              className="h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_8px_2px_rgb(34_211_238_/_0.5)]"
              aria-hidden="true"
            />
            {t('skills.status.used')}
          </span>
          <span className="flex items-center gap-2.5 text-xs font-medium text-white/40">
            <span
              className="h-1.5 w-1.5 rounded-full border border-white/40"
              aria-hidden="true"
            />
            {t('skills.status.exploring')}
          </span>
        </motion.div>

        {/* Asymmetric editorial grid: featured AI card + last card span 2 cols */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {skillCategories.map((category, i) => {
            const featured = category.id === 'ai-ml'
            const isLast = i === skillCategories.length - 1
            const spanClass = featured
              ? 'md:col-span-3 lg:col-span-3'
              : isLast
                ? 'md:col-span-3 lg:col-span-2'
                : category.id === 'database'
                  ? 'md:col-span-3 lg:col-span-1'
                  : 'md:col-span-3 lg:col-span-2'
            return (
              <SkillCategoryCard
                key={category.id}
                category={category}
                index={i}
                inView={inView}
                reduced={reduced}
                className={spanClass}
                featured={featured}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

interface SkillCategoryCardProps {
  category: SkillCategory
  index: number
  inView: boolean
  reduced: boolean
  className?: string
  featured?: boolean
}

function SkillCategoryCard({
  category,
  index,
  inView,
  reduced,
  className,
  featured,
}: SkillCategoryCardProps) {
  const { lang, t } = useLanguage()
  const accent = accentStyles(category.accent)
  const Icon = category.icon
  const count = category.skills.length

  return (
    <motion.article
      initial={{ opacity: 0, y: reduced ? 0 : 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: 0.08 * (index + 1),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-surface/40 p-6 transition-colors duration-300 hover:border-white/[0.14] sm:p-7 ${className ?? ''}`}
      aria-label={langValue(category.label, lang)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: accent.cardBg }}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] ${accent.text} transition-colors duration-300`}
          >
            <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <h3 className="font-display text-lg font-semibold tracking-tight text-white/90">
          {langValue(category.label, lang)}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-white/40">
          {langValue(category.blurb, lang)}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <SkillChip key={skill.name} skill={skill} accent={category.accent} />
          ))}
        </ul>

        {featured && (
          <p className="label-mono mt-5 text-white/30">
            {t('skills.status.exploring')} —{' '}
            {category.skills
              .filter((s) => s.status === 'exploring')
              .map((s) => s.name)
              .join(' · ')}
          </p>
        )}
      </div>
    </motion.article>
  )
}

function SkillChip({
  skill,
  accent,
}: {
  skill: Skill
  accent: SkillCategory['accent']
}) {
  const { t } = useLanguage()
  const styles = accentStyles(accent)
  const exploring = skill.status === 'exploring'
  return (
    <li>
      <span
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-all duration-300 ${
          exploring
            ? 'border-dashed border-white/20 bg-white/[0.02] text-white/40'
            : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:bg-white/[0.06]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            exploring ? 'border border-white/40' : `${styles.dot} shadow-[0_0_8px_2px_rgba(0,0,0,0.35)]`
          }`}
          aria-hidden="true"
        />
        {skill.name}
        {exploring && (
          <span className="font-mono text-[9px] tracking-[0.15em] text-white/30 uppercase">
            {t('skills.status.exploring')}
          </span>
        )}
      </span>
    </li>
  )
}
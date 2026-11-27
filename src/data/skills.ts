import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  Boxes,
  BrainCircuit,
  Braces,
  ChartScatter,
  Cloud,
  Code,
  Database,
  FileCode,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  GitCommit,
  Github,
  Languages,
  Monitor,
  Package,
  Server,
  Table2,
  TerminalSquare,
  Zap,
} from 'lucide-react'
import type { ProjectAccent } from './projects'

/**
 * Centralized skill data for the Technology Stack section.
 * Two statuses only — no proficiency percentages, no invented ratings:
 * - `used`      → project experience (used in completed / ongoing projects)
 * - `exploring` → currently exploring
 */

export type SkillStatus = 'used' | 'exploring'

export interface Skill {
  /** Proper noun — identical in both languages */
  name: string
  icon?: LucideIcon
  status: SkillStatus
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'ai-ml'
  | 'database'
  | 'tools'

export interface SkillCategory {
  id: SkillCategoryId
  /** Category name — localized inline (like project categories) */
  label: { en: string; id: string }
  /** Icon shown on the category card */
  icon: LucideIcon
  /** Accent used on card details — mirrors the accent system in projects.ts */
  accent: ProjectAccent
  /** Short, factual description — localized */
  blurb: { en: string; id: string }
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend Development', id: 'Pengembangan Frontend' },
    icon: Globe,
    accent: 'electric',
    blurb: {
      en: 'Interfaces built from fundamentals — markup, styling, and modern component frameworks.',
      id: 'Antarmuka yang dibangun dari dasar — markup, styling, dan kerangka komponen modern.',
    },
    skills: [
      { name: 'HTML', icon: Code, status: 'used' },
      { name: 'CSS', icon: Braces, status: 'used' },
      { name: 'JavaScript', icon: Zap, status: 'used' },
      { name: 'React', icon: Atom, status: 'used' },
      { name: 'TypeScript', icon: Package, status: 'used' },
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend Development', id: 'Pengembangan Backend' },
    icon: Server,
    accent: 'violet',
    blurb: {
      en: 'Server-side application development with PHP and the Laravel framework.',
      id: 'Pengembangan aplikasi sisi server dengan PHP dan kerangka kerja Laravel.',
    },
    skills: [
      { name: 'PHP', icon: FileCode, status: 'used' },
      { name: 'Laravel', icon: Package, status: 'used' },
    ],
  },
  {
    id: 'ai-ml',
    label: { en: 'AI & Machine Learning', id: 'AI & Machine Learning' },
    icon: BrainCircuit,
    accent: 'cyan',
    blurb: {
      en: 'Data workflows and model experiments with the Python scientific ecosystem.',
      id: 'Alur data dan eksperimen model dengan ekosistem sains Python.',
    },
    skills: [
      { name: 'Python', icon: Languages, status: 'used' },
      { name: 'Pandas', icon: ChartScatter, status: 'used' },
      { name: 'NumPy', icon: Boxes, status: 'used' },
      { name: 'Scikit-learn', icon: FlaskConical, status: 'used' },
      { name: 'XGBoost', icon: BrainCircuit, status: 'used' },
      { name: 'Optuna', icon: TerminalSquare, status: 'exploring' },
    ],
  },
  {
    id: 'database',
    label: { en: 'Database', id: 'Basis Data' },
    icon: Database,
    accent: 'electric',
    blurb: {
      en: 'Relational data modeling and query work behind the application projects.',
      id: 'Pemodelan data relasional dan pekerjaan query di balik proyek aplikasi.',
    },
    skills: [
      { name: 'MySQL', icon: Database, status: 'used' },
      { name: 'SQL', icon: Table2, status: 'used' },
      { name: 'Supabase', icon: Cloud, status: 'used' },
    ],
  },
  {
    id: 'tools',
    label: { en: 'Development Tools', id: 'Alat Pengembangan' },
    icon: TerminalSquare,
    accent: 'violet',
    blurb: {
      en: 'Version control and tooling that keep the workflow moving.',
      id: 'Kontrol versi dan alat yang menjaga alur kerja tetap berjalan.',
    },
    skills: [
      { name: 'Git', icon: GitCommit, status: 'used' },
      { name: 'GitHub', icon: Github, status: 'used' },
      { name: 'Visual Studio Code', icon: Monitor, status: 'used' },
      { name: 'Streamlit', icon: FlaskConical, status: 'used' },
      { name: 'Microsoft Office', icon: FileSpreadsheet, status: 'used' },
    ],
  },
]

/** Skill status display labels live in i18n; keep the mapping here. */
export const SKILL_STATUS_LABELS: Record<SkillStatus, 'skills.status.used' | 'skills.status.exploring'> = {
  used: 'skills.status.used',
  exploring: 'skills.status.exploring',
}

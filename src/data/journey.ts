import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  BrainCircuit,
  GraduationCap,
  Rocket,
  Server,
} from 'lucide-react'
import type { ProjectAccent } from './projects'

/**
 * Centralized developer-journey milestones.
 * Date-free by design — the narrative is chronological but intentionally
 * without fabricated dates, employment, or credentials.
 */

export type JourneyAccent = ProjectAccent

export interface JourneyMilestone {
  /** "01" … — stable, language-independent */
  number: string
  /** Milestone title — localized */
  title: { en: string; id: string }
  /** Milestone description — localized */
  description: { en: string; id: string }
  /** Related technologies — proper nouns, not localized */
  tech: string[]
  /** Icon for the timeline marker */
  icon: LucideIcon
  accent: JourneyAccent
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    number: '01',
    title: { en: 'Academic Foundation', id: 'Landasan Akademik' },
    description: {
      en: 'Building a foundation in Information Systems, programming, databases, and software development through academic learning.',
      id: 'Membangun landasan dalam Sistem Informasi, pemrograman, basis data, dan pengembangan perangkat lunak melalui pembelajaran akademik.',
    },
    tech: ['Information Systems', 'Programming Fundamentals', 'SQL'],
    icon: GraduationCap,
    accent: 'electric',
  },
  {
    number: '02',
    title: { en: 'Web Development', id: 'Pengembangan Web' },
    description: {
      en: 'Exploring backend and frontend development through PHP, MySQL, Laravel, and web application projects.',
      id: 'Menjelajahi pengembangan backend dan frontend melalui PHP, MySQL, Laravel, dan proyek aplikasi web.',
    },
    tech: ['PHP', 'MySQL', 'Laravel', 'JavaScript'],
    icon: Server,
    accent: 'violet',
  },
  {
    number: '03',
    title: { en: 'Building Applications', id: 'Membangun Aplikasi' },
    description: {
      en: 'Developing practical applications, including SiRekJur and the Event Ticketing System, while learning application architecture, authentication, database management, and UI/UX.',
      id: 'Mengembangkan aplikasi praktis, termasuk SiRekJur dan Event Ticketing System, sambil mempelajari arsitektur aplikasi, autentikasi, manajemen basis data, dan UI/UX.',
    },
    tech: ['Laravel', 'MySQL', 'Authentication', 'UI/UX'],
    icon: Rocket,
    accent: 'electric',
  },
  {
    number: '04',
    title: { en: 'Exploring Artificial Intelligence', id: 'Menjelajahi Kecerdasan Buatan' },
    description: {
      en: 'Exploring machine learning through Python, data preprocessing, model comparison, Random Forest, XGBoost, and hyperparameter optimization using Optuna.',
      id: 'Menjelajahi machine learning melalui Python, pra-pemrosesan data, perbandingan model, Random Forest, XGBoost, dan optimasi hyperparameter menggunakan Optuna.',
    },
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Optuna', 'Streamlit'],
    icon: BrainCircuit,
    accent: 'cyan',
  },
  {
    number: '05',
    title: { en: 'Creative Development', id: 'Pengembangan Kreatif' },
    description: {
      en: 'Expanding frontend development skills through React, TypeScript, modern UI engineering, interactive animations, and Three.js.',
      id: 'Meluaskan keterampilan pengembangan frontend melalui React, TypeScript, rekayasa UI modern, animasi interaktif, dan Three.js.',
    },
    tech: ['React', 'TypeScript', 'Three.js', 'Framer Motion'],
    icon: Atom,
    accent: 'violet',
  },
]

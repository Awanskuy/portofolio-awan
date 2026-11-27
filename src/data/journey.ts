import type { LucideIcon } from 'lucide-react'
import {
  BrainCircuit,
  GraduationCap,
  Landmark,
  Server,
  Store,
  Ticket,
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
      en: 'Studying Informatics Engineering at UIN Sultan Maulana Hasanuddin Banten (2024–present) with a current GPA of 3.92, building foundations in programming, databases, and software development.',
      id: 'Menempuh S1 Teknik Informatika di UIN Sultan Maulana Hasanuddin Banten (2024–sekarang) dengan IPK saat ini 3,92, membangun landasan dalam pemrograman, basis data, dan pengembangan perangkat lunak.',
    },
    tech: ['Python', 'SQL', 'Algorithms'],
    icon: GraduationCap,
    accent: 'electric',
  },
  {
    number: '02',
    title: { en: 'Web Development', id: 'Pengembangan Web' },
    description: {
      en: 'Building full-stack web applications with Laravel, PHP, MySQL, React, and TypeScript — including SiRekJur and KARCIS, an event ticketing system.',
      id: 'Membangun aplikasi web full-stack dengan Laravel, PHP, MySQL, React, dan TypeScript — termasuk SiRekJur dan KARCIS, sistem ticketing event.',
    },
    tech: ['Laravel', 'PHP', 'MySQL', 'React', 'TypeScript'],
    icon: Server,
    accent: 'violet',
  },
  {
    number: '03',
    title: {
      en: 'Hackathon Koperasi Desa (SIMKOPDES)',
      id: 'Hackathon Koperasi Desa (SIMKOPDES)',
    },
    description: {
      en: 'Finalist in the top 100 teams. Designed and built a digital system concept to support village cooperative operations across Indonesia, including the UI and pitch deck.',
      id: 'Finalis 100 tim terbaik. Merancang dan membangun konsep sistem digital untuk mendukung operasional koperasi desa di seluruh Indonesia, termasuk UI dan pitch deck.',
    },
    tech: ['Laravel', 'PostgreSQL'],
    icon: Store,
    accent: 'cyan',
  },
  {
    number: '04',
    title: {
      en: 'Hackathon Bank Indonesia',
      id: 'Hackathon Bank Indonesia',
    },
    description: {
      en: 'Finalist in the top 80 from thousands of participants. With the team, developed Ronda QRIS — an automated system to block merchants frequently used for online gambling transactions — and designed the UI and pitch deck.',
      id: 'Finalis 80 besar dari ribuan peserta. Bersama tim mengembangkan Ronda QRIS — sistem otomatis untuk memblokir merchant yang sering digunakan dalam transaksi judi online — serta merancang UI dan pitch deck.',
    },
    tech: ['Python', 'Next.js', 'Neo4j', 'PostgreSQL', 'Redis'],
    icon: Landmark,
    accent: 'electric',
  },
  {
    number: '05',
    title: { en: 'Hackathon ITB', id: 'Hackathon ITB' },
    description: {
      en: 'Led the team in designing and building a war ticket booking system plus an event information app for upcoming concerts in Indonesia; handled full-stack development and the pitch deck.',
      id: 'Memimpin tim dalam merancang dan membangun sistem booking tiket war serta aplikasi informasi event/konser yang akan datang di Indonesia; berperan sebagai full-stack developer dan penyusun pitch deck.',
    },
    tech: ['Laravel', 'MySQL'],
    icon: Ticket,
    accent: 'violet',
  },
  {
    number: '06',
    title: {
      en: 'AI & Creative Development',
      id: 'AI & Pengembangan Kreatif',
    },
    description: {
      en: 'Exploring machine learning with Python, Random Forest, XGBoost, and Optuna, while expanding frontend skills with React, TypeScript, and Three.js.',
      id: 'Menjelajahi machine learning dengan Python, Random Forest, XGBoost, dan Optuna, sekaligus memperluas keterampilan frontend dengan React, TypeScript, dan Three.js.',
    },
    tech: [
      'Python',
      'Scikit-learn',
      'XGBoost',
      'Optuna',
      'React',
      'TypeScript',
      'Three.js',
    ],
    icon: BrainCircuit,
    accent: 'cyan',
  },
]

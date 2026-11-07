import { createContext, useContext } from 'react'

export type Language = 'en' | 'id'

/* ── Translated copy (placeholders only — no invented facts) ───── */
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.journey': 'Journey',
    'nav.contact': 'Contact',
    'hero.eyebrow': "Hello, I'm Awan Amin",
    'hero.title': 'Building Ideas Into Digital Experiences.',
    'hero.titleAccent': 'Digital Experiences.',
    'hero.description':
      "I'm a Software Developer passionate about Web Development and Artificial Intelligence. I enjoy transforming ideas into practical digital solutions.",
    'hero.specialties':
      'Web Development / Artificial Intelligence / Software Engineering',
    'hero.ctaProjects': "Explore My Projects",
    'hero.ctaConnect': "Let's Connect",
    'hero.available': 'Available for opportunities',
    'hero.scroll': 'Scroll',
    'about.index': '01 / About',
    'about.title': 'About Me',
    'about.role': 'Software Developer',
    'about.location': 'Indonesia',
    'about.bio': "I'm Awan Amin — a software developer based in Indonesia, focused on web development and artificial intelligence. I care about clean code, thoughtful interfaces, and products that people actually enjoy using. This space is where I share my work and connect with people who want to build meaningful digital things.",
    'about.photoNote': 'Portrait placeholder — replace with your photo',
    'about.facts': 'Facts',
    'about.fact.location': 'Location',
    'about.fact.field': 'Field',
    'about.fact.status': 'Status',
    'about.status': 'Open to new opportunities',
    'projects.index': '02 / Projects',
    'projects.title': 'Projects that turn ideas into reality.',
    'projects.eyebrow': 'Selected Works',
    'projects.empty': 'Project showcase coming soon.',
    'projects.cardPlaceholder': 'Project placeholder',
    'projects.placeholderNote':
      'A collection of applications, experiments, and digital solutions I\'ve built while exploring web development and artificial intelligence.',
    'projects.viewDetails': 'View details',
    'projects.openRepo': 'View repository',
    'projects.viewCase': 'View case study',
    'projects.repoPending': 'Repository link to be confirmed',
    'projects.tech': 'Technologies',
    'projects.status': 'Status',
    'projects.status.inDevelopment': 'In development',
    'projects.status.developmentProject': 'Development project',
    'projects.status.academicProject': 'Academic project',
    'projects.featured': 'Featured',
    'projects.detail.overview': 'Overview',
    'projects.detail.problem': 'Problem',
    'projects.detail.solution': 'Solution',
    'projects.detail.features': 'Features',
    'projects.detail.contribution': 'My Contribution',
    'projects.detail.close': 'Close',
    'projects.detail.tech': 'Technologies Used',
    'skills.index': '03 / Technology Stack',
    'skills.title': 'Tools I use to bring ideas to life.',
    'skills.eyebrow': 'Technology Stack',
    'skills.description':
      "Technologies and tools I've explored through academic projects, personal experiments, and application development.",
    'skills.status.used': 'Project experience',
    'skills.status.exploring': 'Currently exploring',
    'journey.index': '04 / My Journey',
    'journey.title': 'Every project is part of the journey.',
    'journey.eyebrow': 'My Journey',
    'journey.description':
      'An ongoing journey of learning, experimenting, building, and improving as a software developer.',
    'journey.tech': 'Related technologies',
    'contact.index': '05 / Contact',
    'contact.title': "Let's Work Together",
    'contact.body':
      'Have a project in mind, or just want to say hello? My inbox is always open.',
    'contact.emailPlaceholder': 'email@placeholder.com',
    'footer.tagline': 'Building Ideas Into Digital Experiences.',
    'footer.rights': '© 2026 Awan Amin. All rights reserved.',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.projects': 'Proyek',
    'nav.skills': 'Keahlian',
    'nav.journey': 'Perjalanan',
    'nav.contact': 'Kontak',
    'hero.eyebrow': 'Halo, saya Awan Amin',
    'hero.title': 'Mengubah Ide Menjadi Pengalaman Digital.',
    'hero.titleAccent': 'Pengalaman Digital.',
    'hero.description':
      'Saya adalah Software Developer yang berminat pada pengembangan web dan kecerdasan buatan. Saya menikmati proses mengubah ide menjadi solusi digital yang nyata.',
    'hero.specialties':
      'Pengembangan Web / Kecerdasan Buatan / Rekayasa Perangkat Lunak',
    'hero.ctaProjects': 'Lihat Proyek Saya',
    'hero.ctaConnect': 'Mari Terhubung',
    'hero.available': 'Terbuka untuk peluang baru',
    'hero.scroll': 'Gulir',
    'about.index': '01 / Tentang',
    'about.title': 'Tentang Saya',
    'about.role': 'Pengembang Perangkat Lunak',
    'about.location': 'Indonesia',
    'about.bio': 'Saya Awan Amin — seorang pengembang perangkat lunak yang berbasis di Indonesia, berfokus pada pengembangan web dan kecerdasan buatan. Saya memperhatikan kode yang bersih, antarmuka yang matang, dan produk yang menyenangkan digunakan. Ruang ini adalah tempat saya berbagi karya dan terhubung dengan orang-orang yang ingin membangun sesuatu bermakna.',
    'about.photoNote': 'Placeholder foto — ganti dengan foto Anda',
    'about.facts': 'Fakta',
    'about.fact.location': 'Lokasi',
    'about.fact.field': 'Bidang',
    'about.fact.status': 'Status',
    'about.status': 'Terbuka untuk peluang baru',
    'projects.index': '02 / Proyek',
    'projects.title': 'Proyek yang mengubah ide menjadi nyata.',
    'projects.eyebrow': 'Karya Terpilih',
    'projects.empty': 'Pameran proyek segera hadir.',
    'projects.cardPlaceholder': 'Placeholder proyek',
    'projects.placeholderNote':
      'Kumpulan aplikasi, eksperimen, dan solusi digital yang saya bangun sambil menjelajahi pengembangan web dan kecerdasan buatan.',
    'projects.viewDetails': 'Lihat detail',
    'projects.openRepo': 'Lihat repositori',
    'projects.viewCase': 'Lihat studi kasus',
    'projects.repoPending': 'Tautan repositori akan dikonfirmasi',
    'projects.tech': 'Teknologi',
    'projects.status': 'Status',
    'projects.status.inDevelopment': 'Sedang dikembangkan',
    'projects.status.developmentProject': 'Proyek pengembangan',
    'projects.status.academicProject': 'Proyek akademik',
    'projects.featured': 'Utama',
    'projects.detail.overview': 'Ringkasan',
    'projects.detail.problem': 'Masalah',
    'projects.detail.solution': 'Solusi',
    'projects.detail.features': 'Fitur',
    'projects.detail.contribution': 'Kontribusi Saya',
    'projects.detail.close': 'Tutup',
    'projects.detail.tech': 'Teknologi yang Digunakan',
    'skills.index': '03 / Teknologi',
    'skills.title': 'Keahlian & Fokus',
    'skills.eyebrow': 'Stack Teknologi',
    'skills.description':
      'Teknologi dan alat yang telah saya jelajahi melalui proyek akademik, eksperimen pribadi, dan pengembangan aplikasi.',
    'skills.status.used': 'Pengalaman proyek',
    'skills.status.exploring': 'Sedang dijelajahi',
    'journey.index': '04 / Perjalanan',
    'journey.title': 'Perjalanan Pengembang',
    'journey.eyebrow': 'Perjalanan Saya',
    'journey.description':
      'Perjalanan yang terus berkembang dalam belajar, bereksperimen, membangun, dan meningkatkan diri sebagai pengembang perangkat lunak.',
    'journey.tech': 'Teknologi terkait',
    'contact.index': '05 / Kontak',
    'contact.title': 'Mari Bekerja Sama',
    'contact.body': 'Punya proyek di pikiran, atau sekadar ingin menyapa? Kotak masuk saya selalu terbuka.',
    'contact.emailPlaceholder': 'email@placeholder.com',
    'footer.tagline': 'Mengubah Ide Menjadi Pengalaman Digital.',
    'footer.rights': '© 2026 Awan Amin. Hak cipta dilindungi.',
  },
} as const

export type TranslationKey = keyof (typeof translations)['en']

export interface T {
  (key: TranslationKey): string
}

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: T
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

export function makeT(lang: Language): T {
  const table = translations[lang] as Record<TranslationKey, string>
  return (key) => table[key]
}

export function languageLabel(lang: Language): string {
  return lang === 'en' ? 'EN' : 'ID'
}

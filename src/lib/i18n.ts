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
    'hero.eyebrow': "Hello, I'm Muhammad Nasywan Amin",
    'hero.title': 'Building Ideas Into Digital Experiences.',
    'hero.titleAccent': 'Digital Experiences.',
    'hero.description':
      "I'm an Informatics Engineering student and software developer focused on web development and artificial intelligence. I enjoy turning ideas into practical digital solutions — from full-stack web apps to machine-learning experiments.",
    'hero.specialties':
      'Web Development / Artificial Intelligence / Software Engineering',
    'hero.ctaProjects': "Explore My Projects",
    'hero.ctaConnect': "Let's Connect",
    'hero.available': 'Available for opportunities',
    'hero.scroll': 'Scroll',
    'about.index': '01 / About',
    'about.title': 'About Me',
    'about.role': 'Software Developer & Informatics Student',
    'about.bio': "I'm Muhammad Nasywan Amin — an Informatics Engineering student at UIN Sultan Maulana Hasanuddin Banten, focused on web development and artificial intelligence. I build full-stack applications with JavaScript, React, TypeScript, Laravel, PHP, and MySQL, and I was a finalist in the top 100 teams at Hackathon Koperasi Desa and the top 80 at Hackathon Bank Indonesia.",
    'about.facts': 'Facts',
    'about.fact.location': 'Location',
    'about.fact.field': 'Field',
    'about.field': 'Web, AI & Digital Business',
    'about.fact.education': 'Education',
    'about.education': 'Bachelor of Informatics Engineering',
    'about.educationSchool': 'UIN Sultan Maulana Hasanuddin Banten',
    'about.fact.gpa': 'GPA',
    'about.gpa': '3.92 / 4.00',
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
    'footer.tagline': 'Building Ideas Into Digital Experiences.',
    'footer.rights': '© 2026 Muhammad Nasywan Amin. All rights reserved.',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.projects': 'Proyek',
    'nav.skills': 'Keahlian',
    'nav.journey': 'Perjalanan',
    'nav.contact': 'Kontak',
    'hero.eyebrow': 'Halo, saya Muhammad Nasywan Amin',
    'hero.title': 'Mengubah Ide Menjadi Pengalaman Digital.',
    'hero.titleAccent': 'Pengalaman Digital.',
    'hero.description':
      'Saya mahasiswa Teknik Informatika dan software developer yang berfokus pada pengembangan web dan kecerdasan buatan. Saya menikmati proses mengubah ide menjadi solusi digital yang nyata — dari aplikasi web full-stack hingga eksperimen machine learning.',
    'hero.specialties':
      'Pengembangan Web / Kecerdasan Buatan / Rekayasa Perangkat Lunak',
    'hero.ctaProjects': 'Lihat Proyek Saya',
    'hero.ctaConnect': 'Mari Terhubung',
    'hero.available': 'Terbuka untuk peluang baru',
    'hero.scroll': 'Gulir',
    'about.index': '01 / Tentang',
    'about.title': 'Tentang Saya',
    'about.role': 'Software Developer & Mahasiswa Informatika',
    'about.bio': 'Saya Muhammad Nasywan Amin — mahasiswa S1 Teknik Informatika di UIN Sultan Maulana Hasanuddin Banten yang berfokus pada pengembangan web dan kecerdasan buatan. Saya membangun aplikasi full-stack dengan JavaScript, React, TypeScript, Laravel, PHP, dan MySQL, serta menjadi finalis 100 tim terbaik Hackathon Koperasi Desa dan 80 besar Hackathon Bank Indonesia.',
    'about.facts': 'Fakta',
    'about.fact.location': 'Lokasi',
    'about.fact.field': 'Bidang',
    'about.field': 'Web, AI & Bisnis Digital',
    'about.fact.education': 'Pendidikan',
    'about.education': 'S1 Teknik Informatika',
    'about.educationSchool': 'UIN Sultan Maulana Hasanuddin Banten',
    'about.fact.gpa': 'IPK',
    'about.gpa': '3,92 / 4,00',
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
    'footer.tagline': 'Mengubah Ide Menjadi Pengalaman Digital.',
    'footer.rights': '© 2026 Muhammad Nasywan Amin. Hak cipta dilindungi.',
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

export type ProjectStatusKey =
  | 'inDevelopment'
  | 'developmentProject'
  | 'academicProject'

export type ProjectAccent = 'electric' | 'violet' | 'cyan'

export interface ProjectFeature {
  en: string
  id: string
}

export interface Project {
  id: string
  number: string
  /** Stable label, identical in both languages */
  title: string
  category: { en: string; id: string }
  description: { en: string; id: string }
  /** Tech names — proper nouns, not localized */
  tech: string[]
  features: ProjectFeature[]
  myRole: { en: string; id: string }
  problem: { en: string; id: string }
  solution: { en: string; id: string }
  repository?: string
  status: ProjectStatusKey
  accent: ProjectAccent
}

/* ── Accent color system: project-specific treatments ─────────── */
const ACCENTS: Record<
  ProjectAccent,
  {
    text: string
    border: string
    dot: string
    glow: string
    ring: string
    cardBg: string
  }
> = {
  electric: {
    text: 'text-electric',
    border: 'group-hover:border-electric/40',
    dot: 'bg-electric',
    glow: 'rgb(37 99 235 / 0.22)',
    ring: 'shadow-[0_0_0_1px_rgb(37_99_235_/_0.15)]',
    cardBg:
      'radial-gradient(85% 70% at 25% 12%, rgb(37 99 235 / 0.16), transparent 65%)',
  },
  violet: {
    text: 'text-violet',
    border: 'group-hover:border-violet/40',
    dot: 'bg-violet',
    glow: 'rgb(139 92 246 / 0.22)',
    ring: 'shadow-[0_0_0_1px_rgb(139_92_246_/_0.15)]',
    cardBg:
      'radial-gradient(85% 70% at 75% 12%, rgb(139 92 246 / 0.16), transparent 65%)',
  },
  cyan: {
    text: 'text-glow',
    border: 'group-hover:border-glow/40',
    dot: 'bg-glow',
    glow: 'rgb(34 211 238 / 0.2)',
    ring: 'shadow-[0_0_0_1px_rgb(34_211_238_/_0.15)]',
    cardBg:
      'radial-gradient(85% 70% at 25% 88%, rgb(34 211 238 / 0.15), transparent 65%)',
  },
}

export function accentStyles(accent: ProjectAccent) {
  return ACCENTS[accent]
}

export function langValue<T extends { en: string; id: string }>(
  item: T,
  lang: 'en' | 'id',
): string {
  return item[lang]
}

/* ── Project data (real projects — no fabricated metrics) ────── */
export const projects: Project[] = [
  {
    id: 'sirekjur',
    number: '01',
    title: 'SiRekJur',
    category: {
      en: 'Web Development / Artificial Intelligence',
      id: 'Pengembangan Web / Kecerdasan Buatan',
    },
    description: {
      en: 'A web-based recommendation system that helps high school students explore suitable university majors based on academic performance, interests, and talents.',
      id: 'Sistem rekomendasi berbasis web yang membantu siswa SMA menjelajahi jurusan perguruan tinggi yang sesuai berdasarkan prestasi akademik, minat, dan bakat.',
    },
    tech: ['Laravel 12', 'PHP', 'MySQL', 'JavaScript', 'Blade', 'C4.5'],
    features: [
      { en: 'Role-based authentication', id: 'Autentikasi berbasis peran' },
      {
        en: 'Student academic & non-academic data management',
        id: 'Manajemen data akademik & non-akademik siswa',
      },
      {
        en: 'Interest & talent assessment wizard',
        id: 'Wizard asesmen minat & bakat',
      },
      { en: 'C4.5-based classification', id: 'Klasifikasi berbasis C4.5' },
      {
        en: 'University major recommendations',
        id: 'Rekomendasi jurusan perguruan tinggi',
      },
      {
        en: 'What-if recommendation simulation',
        id: 'Simulasi rekomendasi what-if',
      },
    ],
    myRole: {
      en: 'Full-Stack Web Developer & algorithm implementation',
      id: 'Pengembang Web Full-Stack & implementasi algoritma',
    },
    problem: {
      en: 'High school students often struggle to map their grades, interests, and talents onto university majors — choosing a major is a high-stakes decision with limited guidance.',
      id: 'Siswa SMA sering kesulitan memetakan nilai, minat, dan bakat mereka ke jurusan perguruan tinggi — memilih jurusan adalah keputusan penting dengan panduan yang terbatas.',
    },
    solution: {
      en: 'SiRekJur combines structured student data with a C4.5 decision tree classifier to produce personalized major recommendations, plus a what-if simulator to explore alternative scenarios.',
      id: 'SiRekJur menggabungkan data siswa yang terstruktur dengan pengklasifikasi decision tree C4.5 untuk menghasilkan rekomendasi jurusan yang personal, dilengkapi simulator what-if untuk menjajaki skenario alternatif.',
    },
    repository: 'https://github.com/Awanskuy/SirekJur',
    status: 'inDevelopment',
    accent: 'electric',
  },
  {
    id: 'event-ticketing',
    number: '02',
    title: 'KARCIS',
    category: {
      en: 'Full-Stack Web Development',
      id: 'Pengembangan Web Full-Stack',
    },
    description: {
      en: 'A Laravel-based event ticketing system for managing events, bookings, and attendance across organizers, administrators, and users.',
      id: 'Sistem ticketing event berbasis Laravel untuk mengelola acara, pemesanan tiket, dan kehadiran bagi penyelenggara, admin, dan pengguna.',
    },
    tech: [
      'Laravel',
      'PHP',
      'MySQL',
      'Bootstrap 5',
      'JavaScript',
      'Chart.js',
      'QR Code',
    ],
    features: [
      { en: 'Multi-role authentication', id: 'Autentikasi multi-peran' },
      { en: 'Event management', id: 'Manajemen acara' },
      { en: 'Ticket booking', id: 'Pemesanan tiket' },
      { en: 'QR Code generation & validation', id: 'Generasi & validasi QR Code' },
      { en: 'Dashboard statistics', id: 'Statistik dashboard' },
      { en: 'Role-based access control', id: 'Kendali akses berbasis peran' },
    ],
    myRole: {
      en: 'Full-Stack Web Developer',
      id: 'Pengembang Web Full-Stack',
    },
    problem: {
      en: 'Event organizers need reliable tooling to manage events, sell tickets, and validate attendance — without a custom, maintainable system, that workflow is fragile and manual.',
      id: 'Penyelenggara acara membutuhkan alat yang andal untuk mengelola acara, menjual tiket, dan memvalidasi kehadiran — tanpa sistem khusus yang mudah dirawat, alur kerja menjadi rapuh dan manual.',
    },
    solution: {
      en: 'A complete Laravel application with multi-role access, end-to-end ticket booking, QR code check-in, and dashboard statistics with Chart.js visualizations.',
      id: 'Aplikasi Laravel lengkap dengan akses multi-peran, pemesanan tiket end-to-end, check-in QR code, dan statistik dashboard dengan visualisasi Chart.js.',
    },
    repository: 'https://github.com/Awanskuy/event-laravel',
    status: 'developmentProject',
    accent: 'violet',
  },
  {
    id: 'heart-disease',
    number: '03',
    title: 'Heart Disease Prediction',
    category: {
      en: 'Artificial Intelligence / Data Science',
      id: 'Kecerdasan Buatan / Data Science',
    },
    description: {
      en: 'A machine learning project focused on heart disease classification using a merged Kaggle dataset.',
      id: 'Proyek machine learning yang berfokus pada klasifikasi penyakit jantung menggunakan dataset Kaggle gabungan.',
    },
    tech: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'Optuna',
      'Streamlit',
    ],
    features: [
      { en: 'Data preprocessing', id: 'Pra-pemrosesan data' },
      {
        en: 'Duplicate vs. deduplicated dataset experiments',
        id: 'Eksperimen dataset duplikat vs. terdeduplikasi',
      },
      {
        en: 'Random Forest vs. XGBoost comparison',
        id: 'Perbandingan Random Forest vs. XGBoost',
      },
      {
        en: 'Hyperparameter optimization (Optuna, 100 trials)',
        id: 'Optimasi hyperparameter (Optuna, 100 trial)',
      },
      { en: 'Cross-validation evaluation', id: 'Evaluasi validasi silang' },
      { en: 'Streamlit application', id: 'Aplikasi Streamlit' },
    ],
    myRole: {
      en: 'Machine Learning Developer & Data Analyst',
      id: 'Pengembang Machine Learning & Analis Data',
    },
    problem: {
      en: 'Cardiovascular disease is a leading cause of mortality, and early detection matters. This project explores how well tree-based models can classify heart disease risk from clinical data.',
      id: 'Penyakit kardiovaskular adalah penyebab utama kematian, dan deteksi dini sangat penting. Proyek ini menjajaki seberapa baik model berbasis pohon dalam mengklasifikasikan risiko penyakit jantung dari data klinis.',
    },
    solution: {
      en: 'An experimental pipeline comparing Random Forest and XGBoost across duplicate and deduplicated dataset variants, with Optuna-driven hyperparameter tuning (100 trials) and cross-validation evaluation, packaged as a Streamlit app.',
      id: 'Pipeline eksperimen yang membandingkan Random Forest dan XGBoost pada varian dataset duplikat dan terdeduplikasi, dengan penyetelan hyperparameter berbasis Optuna (100 trial) dan evaluasi validasi silang, dikemas sebagai aplikasi Streamlit.',
    },
    repository: undefined,
    status: 'academicProject',
    accent: 'cyan',
  },
]

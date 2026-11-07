import { Github, Linkedin } from 'lucide-react'
import { useLanguage } from '../../lib/i18n'

/** Footer: wordmark, tagline, socials, and copyright. */
export function Footer() {
  const { t } = useLanguage()

  return (
    <footer
      aria-label="Footer"
      className="border-t border-white/[0.06] bg-midnight py-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 sm:flex-row sm:justify-between lg:px-8">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <span className="font-display text-lg font-bold tracking-tight">
            AWAN<span className="text-glow">.AMIN</span>
          </span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase">
            {t('footer.tagline')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Awanskuy"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (link coming soon)"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-200 hover:border-glow/40 hover:text-white"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn (link coming soon)"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-200 hover:border-glow/40 hover:text-white"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs text-white/30">{t('footer.rights')}</p>
      </div>
    </footer>
  )
}

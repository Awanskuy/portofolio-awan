import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { languageLabel, useLanguage } from '../../lib/i18n'

const NAV_ITEMS = [
  { id: 'home', labelKey: 'nav.home' as const },
  { id: 'about', labelKey: 'nav.about' as const },
  { id: 'projects', labelKey: 'nav.projects' as const },
  { id: 'skills', labelKey: 'nav.skills' as const },
  { id: 'journey', labelKey: 'nav.journey' as const },
  { id: 'contact', labelKey: 'nav.contact' as const },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Sticky, glass-blur navigation with active section indication. */
export function Navbar({ activeSection }: { activeSection: string }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const go = (id: string) => {
    setOpen(false)
    scrollTo(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="glass border-x-0 border-t-0"
        style={{ height: '4.5rem' }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="font-display text-lg font-bold tracking-tight"
            aria-label="NASYWAN.AMIN — Home"
          >
            NASYWAN<span className="text-glow">.AMIN</span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`group relative rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                      active
                        ? 'text-white'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {t(item.labelKey)}
                    <span
                      className={`absolute inset-x-3 -bottom-px h-px origin-left bg-gradient-to-r from-electric via-glow to-violet transition-transform duration-300 ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <LanguageSwitcher />
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="rounded-md p-2 text-white/80 transition-colors hover:text-white lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass mx-4 mt-2 rounded-xl border-t border-white/10 lg:hidden"
          >
            <ul className="flex flex-col px-3 py-3">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base transition-colors ${
                        active
                          ? 'bg-electric/15 text-glow'
                          : 'text-white/70 active:bg-white/5'
                      }`}
                    >
                      {t(item.labelKey)}
                      <ChevronDown
                        size={14}
                        className={active ? 'opacity-70' : 'opacity-25'}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3">
              <span className="max-w-[50%] truncate font-mono text-[10px] tracking-[0.3em] text-white/35 uppercase">
                {t('footer.tagline')}
              </span>
              <LanguageSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  return (
    <div
      className="flex items-center rounded-full border border-white/10 bg-surface/60 p-0.5"
      role="group"
      aria-label="Language"
    >
      {(['en', 'id'] as const).map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-widest transition-colors duration-200 ${
              active
                ? 'bg-electric text-white shadow-[0_0_12px_rgb(37_99_235_/_0.5)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {languageLabel(code)}
          </button>
        )
      })}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { LanguageContext, makeT, type Language } from './lib/i18n'
import { Navbar } from './components/nav/Navbar'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { JourneySection } from './components/sections/JourneySection'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'
import { CustomCursor } from './components/ui/CustomCursor'

const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "skills",
  "journey",
  "contact",
];

const LANG_STORAGE_KEY = "portfolio.lang";

/** Stored choice first, then the browser locale, then English. */
function getInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "en" || stored === "id") return stored;
  } catch {
    // Storage can be unavailable (private mode); fall back to the locale.
  }
  return window.navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const activeSection = useActiveSection(SECTION_IDS);
  const t = makeT(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Persisting the preference is best-effort.
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen overflow-x-clip bg-midnight text-white">
        <CustomCursor />
        <Navbar activeSection={activeSection} />

        <main>
          <Hero />
          <About />
          <ProjectsSection />
          <SkillsSection />
          <JourneySection />
          <Contact />
        </main>

        <Footer />
      </div>
    </LanguageContext.Provider>
  );
}

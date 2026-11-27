import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'

/**
 * Continuous sliding strip of technology logos (marquee). The list is
 * rendered twice so the -50% translate loops seamlessly; the duplicate is
 * hidden from assistive tech. Pauses on hover for inspectability.
 */
const TECH_ITEMS = [
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', Icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Tailwind', Icon: SiTailwindcss, color: '#22D3EE' },
  { name: 'PHP', Icon: SiPhp, color: '#8A93C4' },
  { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
  { name: 'Python', Icon: SiPython, color: '#3776AB' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'GitHub', Icon: SiGithub, color: '#B4BAC4' },
]

export function TechMarquee() {
  return (
    <div
      className="group/marquee relative overflow-hidden py-1"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
      aria-label="Technologies I work with"
    >
      <div className="flex w-max animate-marquee items-center gap-x-9 group-hover/marquee:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex items-center gap-x-9"
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {TECH_ITEMS.map(({ name, Icon, color }) => (
              <li
                key={`${copy}-${name}`}
                className="flex items-center gap-2.5 text-white/45 transition-colors duration-300 hover:text-white/90"
              >
                <Icon
                  size={19}
                  style={{ color }}
                  className="opacity-80 transition-opacity duration-300 hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/**
 * ── Single source of truth for personal details ──────────────────
 * Edit this file to replace the remaining placeholders.
 * Nothing here is invented — empty values are simply hidden in the UI.
 */
export const profile = {
  name: 'Muhammad Nasywan Amin',

  /** Contact email shown in the Contact section. */
  email: 'mnasywan7@gmail.com',

  /** Social profiles. An empty string hides the link from the UI. */
  github: 'https://github.com/Awanskuy',
  linkedin: 'https://www.linkedin.com/in/muhammad-nasywan-amin-b79377373',

  /** Short location label (city is fine, e.g. "Bandung, Indonesia"). */
  location: 'Serang, Banten, Indonesia',

  /**
   * Portrait for the About section.
   * Put the file in `public/` and reference it as '/photo.jpg'.
   * Leave empty to keep the styled placeholder.
   */
  photo: '',
} as const

/** True while the email still points at the template placeholder. */
export const isPlaceholderEmail = profile.email.includes('placeholder')

export interface SocialLink {
  id: 'github' | 'linkedin'
  label: string
  href: string
}

/** Social links that have a real URL, in display order. */
const socialCandidates: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: profile.github },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
]

export const socialLinks = socialCandidates.filter(
  (link) => link.href.trim().length > 0,
)

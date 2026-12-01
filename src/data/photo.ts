/**
 * ── Portrait assets (single source) ──────────────────────────────
 * Each image lives in `src/assets/` so Vite can fingerprint it:
 * - `photo.webp` → formal portrait for the hero card (~73 KB)
 * - `about.webp` → outdoor photo for the About section (~179 KB)
 *
 * To swap either photo, replace the file with the same name — no code
 * changes needed. Keep both under ~200 KB (WebP, ~640–1000 px wide).
 */
import portraitUrl from '../assets/photo.webp'
import aboutUrl from '../assets/about.webp'

/** Formal portrait used by the hero card. */
export const portraitSrc: string = portraitUrl

/** Outdoor / lifestyle photo used by the About section. */
export const aboutSrc: string = aboutUrl

/**
 * Static fallback used on mobile or when prefers-reduced-motion is set:
 * a CSS radial "orb" that echoes the 3D composition without WebGL.
 */
export function SceneFallback() {
  return (
    <div
      className="scene-viewport mx-auto"
      role="img"
      aria-label="Abstract 3D chrome sphere with blue and violet studio lighting"
    >
      <div
        className="absolute inset-0 m-auto aspect-square w-[62%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.9) 0%, rgba(139,92,246,0.55) 18%, rgba(37,99,235,0.45) 42%, rgba(8,11,20,0.95) 78%)',
          boxShadow:
            '0 0 80px 8px rgb(37 99 235 / 0.35), 0 0 140px 30px rgb(139 92 246 / 0.25), inset -18px -24px 60px rgb(8 11 20 / 0.9)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 m-auto h-[78%] w-[78%] rounded-full border border-glow/20"
        aria-hidden="true"
      />
    </div>
  )
}

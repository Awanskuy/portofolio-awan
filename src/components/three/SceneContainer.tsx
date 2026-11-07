import { Suspense, lazy, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { SceneFallback } from './SceneFallback'
import { useReducedMotion } from '../../lib/useReducedMotion'

const Scene = lazy(() =>
  import('./Scene').then((mod) => ({ default: mod.Scene })),
)

/**
 * Lazy-loads the 3D scene. Falls back to a static CSS composition on
 * small screens or when the user prefers reduced motion.
 */
export function SceneContainer() {
  const reducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches,
  )

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)')
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const use3d = !reducedMotion && !isMobile

  if (!use3d) return <SceneFallback />

  return (
    <div className="scene-viewport mx-auto">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Points } from 'three'

interface ParticleFieldProps {
  count?: number
}

/**
 * Deterministic, seeded PRNG (mulberry32). Using a seeded generator keeps
 * particle placement stable across re-renders, satisfying React's purity
 * rules (no impure Math.random during render).
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    t ^= t >>> 14
    return ((t ^ (t >>> 15)) >>> 0) / 4294967296
  }
}

/** Subtle drifting starfield that adds depth without visual noise. */
export function ParticleField({ count = 300 }: ParticleFieldProps) {
  const points = useRef<Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const rand = mulberry32(20260929)
    for (let i = 0; i < count; i += 1) {
      // Distribute in a large sphere shell around the origin
      const r = 3.5 + rand() * 6
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state) => {
    const p = points.current
    if (!p) return
    p.rotation.y = state.clock.elapsedTime * 0.02
    p.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8b9bd0"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

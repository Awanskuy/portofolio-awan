import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh, Group } from 'three'
import type { Vector2 } from 'three'

interface ChromeSphereProps {
  mouse: Vector2
}

/**
 * The hero object: a highly reflective chrome sphere with an inner violet
 * light core and a thin orbital ring, continuously rotating and
 * gently following the pointer.
 */
export function ChromeSphere({ mouse }: ChromeSphereProps) {
  const group = useRef<Group>(null)
  const core = useRef<Mesh>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return

    // Continuous slow rotation
    const t = state.clock.elapsedTime
    g.rotation.y = t * 0.12
    g.rotation.x = Math.sin(t * 0.35) * 0.14

    // Gentle mouse-follow (damped)
    g.position.x += (mouse.x * 0.35 - g.position.x) * 0.04
    g.position.y += (mouse.y * 0.25 - g.position.y) * 0.04

    // Inner core breathing
    if (core.current) {
      const s = 0.62 + Math.sin(t * 1.4) * 0.035
      core.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={group}>
      {/* Chrome shell */}
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <meshStandardMaterial
          metalness={1}
          roughness={0.08}
          color="#e8ecf5"
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Inner light core */}
      <mesh ref={core}>
        <sphereGeometry args={[0.62, 48, 48]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#2563eb"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>

      {/* Thin orbital ring */}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.45, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.7}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, 0.4, 0]}>
        <torusGeometry args={[1.7, 0.006, 16, 128]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.5}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

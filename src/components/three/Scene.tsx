import { Suspense } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import * as THREE from 'three'
import { ChromeSphere } from './ChromeSphere'
import { ParticleField } from './ParticleField'

/**
 * A stable holder for the pointer position (normalized device coordinates).
 * It is mutated only inside useFrame callbacks — never read during render —
 * so the composition can gently follow the cursor without ref-in-render.
 */
function useMouse() {
  const holder = { value: new THREE.Vector2() }
  useFrame((state) => {
    holder.value.set(state.pointer.x, state.pointer.y)
  })
  return holder
}

/**
 * The full 3D composition: chrome sphere, studio lighting rig,
 * particle field, and gentle orbital camera controls.
 */
export function Scene() {
  const mouse = useMouse()
  const gl = useThree((s) => s.gl)

  useFrame(() => {
    // Ensure the canvas stays transparent over the CSS gradient
    gl.setClearColor(0x000000, 0)
  })

  return (
    <Suspense fallback={null}>
      {/* Studio-style lighting rig */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-6, -2, -4]} intensity={2.2} color="#2563eb" />
      <pointLight position={[6, 2, -6]} intensity={1.8} color="#8b5cf6" />
      <pointLight position={[0, -5, 3]} intensity={1.2} color="#22d3ee" />

      {/* Metallic chrome sphere with light core */}
      <ChromeSphere mouse={mouse.value} />

      {/* Subtle in-scene sparkles */}
      <Sparkles
        count={40}
        scale={5}
        size={1.6}
        speed={0.25}
        opacity={0.45}
        color="#22d3ee"
      />

      {/* Background depth particles */}
      <ParticleField count={280} />

      {/* Reflections for the metallic surface */}
      <Environment resolution={128}>
        <Lightformer
          intensity={3.5}
          color="#8b5cf6"
          position={[0, 3, -3]}
          scale={[9, 3.5, 1]}
        />
        <Lightformer
          intensity={2.5}
          color="#2563eb"
          position={[-4, 1, 3]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          intensity={2}
          color="#22d3ee"
          position={[4, -2, 2]}
          scale={[4, 3, 1]}
        />
      </Environment>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.45}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </Suspense>
  )
}

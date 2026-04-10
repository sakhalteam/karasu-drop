import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'

export function Crow({ angle }: { angle: number }) {
  const ref = useRef<Group>(null)

  // Subtle idle bob
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.position.y = 12 + Math.sin(clock.elapsedTime * 2) * 0.05
    ref.current.rotation.y = (angle * Math.PI) / 180
  })

  return (
    <group ref={ref} position={[0, 12, 2]}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.25, 8, 8]} />
        <meshStandardMaterial color="#111118" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.2, -0.2]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#111118" />
      </mesh>
      {/* Beak */}
      <mesh position={[0, 0.18, -0.38]} rotation={[0.3, 0, 0]}>
        <coneGeometry args={[0.04, 0.15, 4]} />
        <meshStandardMaterial color="#ff8800" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.08, 0.24, -0.3]}>
        <sphereGeometry args={[0.03, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.08, 0.24, -0.3]}>
        <sphereGeometry args={[0.03, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      {/* Left wing */}
      <mesh position={[-0.25, 0.05, 0.05]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.3, 0.05, 0.2]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
      {/* Right wing */}
      <mesh position={[0.25, 0.05, 0.05]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.3, 0.05, 0.2]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
    </group>
  )
}

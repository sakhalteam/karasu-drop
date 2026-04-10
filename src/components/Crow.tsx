import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'

interface CrowProps {
  posRef: React.RefObject<[number, number, number]>
  angle: number
  isMoving: () => boolean
}

export function Crow({ posRef, angle, isMoving }: CrowProps) {
  const ref = useRef<Group>(null)
  const leftWingRef = useRef<Mesh>(null)
  const rightWingRef = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current || !posRef.current) return

    const [x, y, z] = posRef.current

    // Smooth position tracking
    ref.current.position.x += (x - ref.current.position.x) * 0.3
    ref.current.position.z += (z - ref.current.position.z) * 0.3

    // Idle bob
    ref.current.position.y = y + Math.sin(clock.elapsedTime * 2) * 0.05

    // Face the angle direction
    ref.current.rotation.y = (angle * Math.PI) / 180

    // Wing flap — faster when moving
    const moving = isMoving()
    const flapSpeed = moving ? 12 : 2
    const flapAmount = moving ? 0.4 : 0.1
    const flap = Math.sin(clock.elapsedTime * flapSpeed) * flapAmount

    if (leftWingRef.current) leftWingRef.current.rotation.z = -0.4 + flap
    if (rightWingRef.current) rightWingRef.current.rotation.z = 0.4 - flap
  })

  return (
    <group ref={ref} position={[0, 12, 2]}>
      {/* Body */}
      <mesh>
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
      <mesh ref={leftWingRef} position={[-0.25, 0.05, 0.05]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.3, 0.05, 0.2]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
      {/* Right wing */}
      <mesh ref={rightWingRef} position={[0.25, 0.05, 0.05]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.3, 0.05, 0.2]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
    </group>
  )
}

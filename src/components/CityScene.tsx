import { useRef } from 'react'
import type { Mesh } from 'three'
import type { Target } from '../game/types'

function Building({ position, size, color }: {
  position: [number, number, number]
  size: [number, number, number]
  color: string
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

function TargetMarker({ target }: { target: Target }) {
  return (
    <group position={target.position}>
      {/* Target ring on ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[target.radius * 0.6, target.radius, 32]} />
        <meshStandardMaterial color="#ff4444" transparent opacity={0.5} />
      </mesh>
      {/* Center dot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[target.radius * 0.2, 16]} />
        <meshStandardMaterial color="#ffaa00" />
      </mesh>
    </group>
  )
}

function Road() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -4]}>
      <planeGeometry args={[12, 3]} />
      <meshStandardMaterial color="#333340" />
    </mesh>
  )
}

function Sidewalk() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -2.2]}>
        <planeGeometry args={[12, 0.8]} />
        <meshStandardMaterial color="#555566" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -5.8]}>
        <planeGeometry args={[12, 0.8]} />
        <meshStandardMaterial color="#555566" />
      </mesh>
    </>
  )
}

export function CityScene({ targets }: { targets: Target[] }) {
  const groundRef = useRef<Mesh>(null)

  return (
    <group>
      {/* Ground plane */}
      <mesh ref={groundRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      <Road />
      <Sidewalk />

      {/* Buildings — left side */}
      <Building position={[-4, 1.5, -7.5]} size={[2.5, 3, 2]} color="#2a2a4a" />
      <Building position={[-1, 2, -8]} size={[2, 4, 2.5]} color="#3a2a4a" />
      <Building position={[2.5, 1, -7]} size={[3, 2, 2]} color="#2a3a4a" />

      {/* Buildings — right side */}
      <Building position={[-3, 1.2, 0.5]} size={[2, 2.4, 1.5]} color="#2a2a3e" />
      <Building position={[3.5, 1.8, 0]} size={[2.5, 3.6, 2]} color="#3a2a3e" />

      {/* Power line / crow perch */}
      <mesh position={[0, 12, 2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 10, 8]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      {/* Poles */}
      <mesh position={[-5, 6, 2]}>
        <cylinderGeometry args={[0.06, 0.06, 12, 8]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      <mesh position={[5, 6, 2]}>
        <cylinderGeometry args={[0.06, 0.06, 12, 8]} />
        <meshStandardMaterial color="#555" />
      </mesh>

      {/* Target markers */}
      {targets.map(t => (
        <TargetMarker key={t.id} target={t} />
      ))}
    </group>
  )
}

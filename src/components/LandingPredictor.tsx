import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import type { Wind } from '../game/types'
import { simulateDrop } from '../game/physics'

interface LandingPredictorProps {
  crowPosRef: React.RefObject<[number, number, number]>
  power: number
  angle: number
  wind: Wind
  visible: boolean
}

export function LandingPredictor({ crowPosRef, power, angle, wind, visible }: LandingPredictorProps) {
  const groupRef = useRef<Group>(null)
  const frameCount = useRef(0)
  const landingPos = useRef<[number, number, number]>([0, 0, 0])

  // Recompute predicted landing every 5 frames
  useFrame(({ clock }) => {
    if (!groupRef.current || !visible || !crowPosRef.current) {
      if (groupRef.current) groupRef.current.visible = false
      return
    }

    groupRef.current.visible = true
    frameCount.current++

    if (frameCount.current % 5 === 0) {
      const traj = simulateDrop(crowPosRef.current, power, angle, wind)
      if (traj.length > 0) {
        landingPos.current = traj[traj.length - 1].position
      }
    }

    // Position + pulse animation
    const [lx, , lz] = landingPos.current
    groupRef.current.position.set(lx, 0.03, lz)

    const pulse = Math.sin(clock.elapsedTime * 3) * 0.1 + 1.0
    groupRef.current.scale.setScalar(pulse)
  })

  // Uncertainty grows with wind strength
  const uncertaintyRadius = useMemo(
    () => 0.3 + wind.strength * 0.15,
    [wind.strength],
  )

  return (
    <group ref={groupRef}>
      {/* Outer ring — uncertainty */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[uncertaintyRadius * 0.8, uncertaintyRadius, 32]} />
        <meshStandardMaterial color="#ffdd44" transparent opacity={0.2} />
      </mesh>
      {/* Inner ring — target */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.2, 0.35, 32]} />
        <meshStandardMaterial color="#ffaa22" transparent opacity={0.45} />
      </mesh>
      {/* Center dot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#ffcc00" emissive="#ffaa00" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

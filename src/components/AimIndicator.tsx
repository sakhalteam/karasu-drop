import { useMemo } from 'react'
import { Line } from '@react-three/drei'
import type { Wind } from '../game/types'

interface AimIndicatorProps {
  angle: number
  power: number
  wind: Wind
  visible: boolean
}

export function AimIndicator({ angle, power, wind, visible }: AimIndicatorProps) {
  const linePoints = useMemo(() => {
    if (!visible) return null
    const angleRad = (angle * Math.PI) / 180
    const len = power * 0.15 + 0.5
    const dx = Math.sin(angleRad) * len
    const dz = -Math.cos(angleRad) * len
    const windDx = dx + wind.x * 0.1
    const windDz = dz + wind.z * 0.1
    return [
      [0, 12, 2] as [number, number, number],
      [dx, 11.5, 2 + dz] as [number, number, number],
      [windDx, 11, 2 + windDz] as [number, number, number],
    ]
  }, [angle, power, wind, visible])

  if (!visible || !linePoints) return null

  return (
    <group>
      <Line
        points={linePoints}
        color="#ff4444"
        lineWidth={2}
        transparent
        opacity={0.6}
      />
      <mesh position={linePoints[linePoints.length - 1]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff2200" emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

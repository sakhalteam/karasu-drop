import { useRef, useEffect, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'
import type { TrajectoryPoint } from '../game/physics'

interface WalnutProps {
  trajectory: TrajectoryPoint[]
  dropping: boolean
  onLanded: () => void
}

export function Walnut({ trajectory, dropping, onLanded }: WalnutProps) {
  const ref = useRef<Mesh>(null)
  const timeRef = useRef(0)
  const landedRef = useRef(false)

  useEffect(() => {
    timeRef.current = 0
    landedRef.current = false
  }, [dropping])

  const handleLanded = useCallback(() => {
    onLanded()
  }, [onLanded])

  useFrame((_, delta) => {
    if (!ref.current || !dropping || trajectory.length === 0) {
      if (ref.current && !dropping) {
        ref.current.visible = false
      }
      return
    }

    ref.current.visible = true
    timeRef.current += delta

    // Find the right trajectory segment
    const totalTime = trajectory[trajectory.length - 1].time
    const t = Math.min(timeRef.current, totalTime)

    // Find surrounding points
    let i = 0
    while (i < trajectory.length - 1 && trajectory[i + 1].time < t) i++

    if (i >= trajectory.length - 2) {
      // Landed
      const final = trajectory[trajectory.length - 1]
      ref.current.position.set(final.position[0], final.position[1], final.position[2])
      if (!landedRef.current) {
        landedRef.current = true
        handleLanded()
      }
      return
    }

    // Interpolate between points
    const p0 = trajectory[i]
    const p1 = trajectory[i + 1]
    const frac = (t - p0.time) / (p1.time - p0.time)

    ref.current.position.set(
      p0.position[0] + (p1.position[0] - p0.position[0]) * frac,
      p0.position[1] + (p1.position[1] - p0.position[1]) * frac,
      p0.position[2] + (p1.position[2] - p0.position[2]) * frac,
    )

    // Spin the walnut
    ref.current.rotation.x += delta * 8
    ref.current.rotation.z += delta * 5
  })

  return (
    <mesh ref={ref} visible={false}>
      <sphereGeometry args={[0.12, 8, 6]} />
      <meshStandardMaterial color="#8B6914" roughness={0.8} />
    </mesh>
  )
}

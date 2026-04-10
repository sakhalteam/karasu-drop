import type { Wind } from './types'
import type { Vector3Tuple } from 'three'

const GRAVITY = -9.8
const DROP_HEIGHT = 12
const TIME_STEP = 1 / 60

export interface TrajectoryPoint {
  position: Vector3Tuple
  time: number
}

export function simulateDrop(
  crowPosition: Vector3Tuple,
  power: number,
  angle: number,
  wind: Wind,
): TrajectoryPoint[] {
  const angleRad = (angle * Math.PI) / 180

  // Initial velocity from the power (forward toss)
  const vx0 = Math.sin(angleRad) * power * 0.3
  const vz0 = -Math.cos(angleRad) * power * 0.3
  const vy0 = 0

  const points: TrajectoryPoint[] = []
  let x = crowPosition[0]
  let y = DROP_HEIGHT
  let z = crowPosition[2]
  let vx = vx0
  let vy = vy0
  let vz = vz0
  let t = 0

  while (y > 0) {
    points.push({ position: [x, y, z], time: t })

    // Apply wind as acceleration
    vx += wind.x * TIME_STEP * 0.5
    vz += wind.z * TIME_STEP * 0.5
    vy += GRAVITY * TIME_STEP

    x += vx * TIME_STEP
    y += vy * TIME_STEP
    z += vz * TIME_STEP
    t += TIME_STEP
  }

  // Final ground point
  points.push({ position: [x, 0, z], time: t })
  return points
}

export function checkTargetHit(
  landingPos: Vector3Tuple,
  targets: { id: string; position: Vector3Tuple; radius: number; label: string; points: number }[],
): { target: typeof targets[number]; distance: number } | null {
  let closest: { target: typeof targets[number]; distance: number } | null = null

  for (const target of targets) {
    const dx = landingPos[0] - target.position[0]
    const dz = landingPos[2] - target.position[2]
    const dist = Math.sqrt(dx * dx + dz * dz)

    if (dist <= target.radius) {
      if (!closest || dist < closest.distance) {
        closest = { target, distance: dist }
      }
    }
  }

  return closest
}

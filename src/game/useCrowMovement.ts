import { useEffect, useRef, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Vector3Tuple } from 'three'

const ACCEL = 15
const MAX_SPEED = 6
const FRICTION = 0.92
const BOUNDS = 8
const CROW_Y = 12

interface Keys {
  w: boolean
  a: boolean
  s: boolean
  d: boolean
}

export function useCrowMovement(
  active: boolean,
  onPositionChange?: (pos: Vector3Tuple) => void,
) {
  const posRef = useRef<[number, number, number]>([0, CROW_Y, 2])
  const velRef = useRef<[number, number]>([0, 0])
  const keysRef = useRef<Keys>({ w: false, a: false, s: false, d: false })

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (!active) return
      const k = e.key.toLowerCase()
      if (k === 'w' || k === 'arrowup') keysRef.current.w = true
      if (k === 'a' || k === 'arrowleft') keysRef.current.a = true
      if (k === 's' || k === 'arrowdown') keysRef.current.s = true
      if (k === 'd' || k === 'arrowright') keysRef.current.d = true
    }
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k === 'w' || k === 'arrowup') keysRef.current.w = false
      if (k === 'a' || k === 'arrowleft') keysRef.current.a = false
      if (k === 's' || k === 'arrowdown') keysRef.current.s = false
      if (k === 'd' || k === 'arrowright') keysRef.current.d = false
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [active])

  useFrame((_, delta) => {
    if (!active) return

    const keys = keysRef.current
    const vel = velRef.current
    const dt = Math.min(delta, 0.05) // cap for tab-away spikes

    // Acceleration from input
    let ax = 0
    let az = 0
    if (keys.a) ax -= ACCEL
    if (keys.d) ax += ACCEL
    if (keys.w) az -= ACCEL
    if (keys.s) az += ACCEL

    // Apply acceleration
    vel[0] += ax * dt
    vel[1] += az * dt

    // Clamp speed
    const speed = Math.sqrt(vel[0] * vel[0] + vel[1] * vel[1])
    if (speed > MAX_SPEED) {
      vel[0] = (vel[0] / speed) * MAX_SPEED
      vel[1] = (vel[1] / speed) * MAX_SPEED
    }

    // Apply friction
    vel[0] *= FRICTION
    vel[1] *= FRICTION

    // Kill tiny velocities
    if (Math.abs(vel[0]) < 0.01) vel[0] = 0
    if (Math.abs(vel[1]) < 0.01) vel[1] = 0

    // Move
    const pos = posRef.current
    pos[0] = Math.max(-BOUNDS, Math.min(BOUNDS, pos[0] + vel[0] * dt))
    pos[2] = Math.max(-BOUNDS, Math.min(BOUNDS, pos[2] + vel[1] * dt))
    pos[1] = CROW_Y

    onPositionChange?.(pos)
  })

  const getPosition = useCallback((): Vector3Tuple => {
    return [...posRef.current] as Vector3Tuple
  }, [])

  const isMoving = useCallback((): boolean => {
    const vel = velRef.current
    return Math.abs(vel[0]) > 0.1 || Math.abs(vel[1]) > 0.1
  }, [])

  return { posRef, getPosition, isMoving }
}

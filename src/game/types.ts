import type { Vector3Tuple } from 'three'

export interface Target {
  id: string
  position: Vector3Tuple
  radius: number
  label: string
  points: number
}

export interface Wind {
  x: number
  z: number
  strength: number
}

export interface DropResult {
  landingPosition: Vector3Tuple
  targetHit: Target | null
  score: number
  bonusLabel: string | null
}

export interface GameState {
  phase: 'aiming' | 'dropping' | 'result' | 'gameover'
  round: number
  maxRounds: number
  score: number
  bestScore: number
  wind: Wind
  power: number
  angle: number
  walnutPosition: Vector3Tuple | null
  lastResult: DropResult | null
}

export const INITIAL_STATE: GameState = {
  phase: 'aiming',
  round: 1,
  maxRounds: 10,
  score: 0,
  bestScore: Number(localStorage.getItem('karasu-best') ?? '0'),
  wind: { x: 0, z: 0, strength: 0 },
  power: 0,
  angle: 0,
  walnutPosition: null,
  lastResult: null,
}

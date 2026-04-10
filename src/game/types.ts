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
  phase: 'moving' | 'swing-power' | 'swing-aim' | 'dropping' | 'result' | 'gameover'
  round: number
  maxRounds: number
  score: number
  bestScore: number
  wind: Wind
  power: number
  angle: number
  crowPosition: Vector3Tuple
  swingPowerAccuracy: number | null   // 0.0 = perfect, 1.0 = worst
  swingAimDeviation: number | null    // -1.0 to 1.0 (hook to slice)
  walnutPosition: Vector3Tuple | null
  lastResult: DropResult | null
}

export const INITIAL_STATE: GameState = {
  phase: 'moving',
  round: 1,
  maxRounds: 10,
  score: 0,
  bestScore: Number(localStorage.getItem('karasu-best') ?? '0'),
  wind: { x: 0, z: 0, strength: 0 },
  power: 5,
  angle: 0,
  crowPosition: [0, 12, 2],
  swingPowerAccuracy: null,
  swingAimDeviation: null,
  walnutPosition: null,
  lastResult: null,
}

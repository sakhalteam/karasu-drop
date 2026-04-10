import type { Target } from './types'

export interface Level {
  name: string
  targets: Target[]
}

export const LEVELS: Level[] = [
  {
    name: 'Quiet Street',
    targets: [
      { id: 'red-car', position: [-2, 0, -3], radius: 0.8, label: 'Red Car', points: 100 },
      { id: 'trash-can', position: [1.5, 0, -5], radius: 0.5, label: 'Trash Can', points: 150 },
      { id: 'bench', position: [3, 0, -2], radius: 0.7, label: 'Park Bench', points: 120 },
      { id: 'mailbox', position: [-3, 0, -6], radius: 0.4, label: 'Mailbox', points: 200 },
      { id: 'puddle', position: [0, 0, -4], radius: 1.0, label: 'Puddle', points: 80 },
    ],
  },
]

export function getLevel(index: number): Level {
  return LEVELS[index % LEVELS.length]
}

export function generateWind() {
  const angle = Math.random() * Math.PI * 2
  const strength = 0.5 + Math.random() * 3
  return {
    x: Math.cos(angle) * strength,
    z: Math.sin(angle) * strength,
    strength,
  }
}

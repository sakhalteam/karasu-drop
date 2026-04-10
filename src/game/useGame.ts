import { useCallback, useRef, useState } from 'react'
import type { GameState, DropResult } from './types'
import { INITIAL_STATE } from './types'
import { simulateDrop, checkTargetHit, type TrajectoryPoint } from './physics'
import { generateWind, getLevel } from './levels'

export function useGame() {
  const [state, setState] = useState<GameState>({
    ...INITIAL_STATE,
    wind: generateWind(),
  })

  const trajectoryRef = useRef<TrajectoryPoint[]>([])

  const level = getLevel(0)

  const drop = useCallback(() => {
    setState(prev => {
      if (prev.phase !== 'aiming') return prev

      const crowPos: [number, number, number] = [0, 12, 2]
      const trajectory = simulateDrop(crowPos, prev.power, prev.angle, prev.wind)
      trajectoryRef.current = trajectory

      const landing = trajectory[trajectory.length - 1].position
      const hit = checkTargetHit(landing, level.targets)

      const dropScore = hit ? hit.target.points : 0
      const bonus = hit && hit.distance < hit.target.radius * 0.3
        ? Math.round(hit.target.points * 0.5)
        : 0
      const totalScore = dropScore + bonus

      const result: DropResult = {
        landingPosition: landing,
        targetHit: hit?.target ?? null,
        score: totalScore,
        bonusLabel: bonus > 0 ? 'Bullseye!' : null,
      }

      return { ...prev, phase: 'dropping', lastResult: result }
    })
  }, [level.targets])

  const finishDrop = useCallback(() => {
    setState(prev => {
      if (prev.phase !== 'dropping') return prev
      const newScore = prev.score + (prev.lastResult?.score ?? 0)
      return { ...prev, phase: 'result', score: newScore }
    })
  }, [])

  const nextRound = useCallback(() => {
    setState(prev => {
      if (prev.round >= prev.maxRounds) {
        const best = Math.max(prev.score, prev.bestScore)
        localStorage.setItem('karasu-best', String(best))
        return { ...prev, phase: 'gameover', bestScore: best }
      }
      return {
        ...prev,
        phase: 'aiming',
        round: prev.round + 1,
        wind: generateWind(),
        power: 0,
        angle: 0,
        walnutPosition: null,
        lastResult: null,
      }
    })
  }, [])

  const restart = useCallback(() => {
    setState({
      ...INITIAL_STATE,
      bestScore: Number(localStorage.getItem('karasu-best') ?? '0'),
      wind: generateWind(),
    })
    trajectoryRef.current = []
  }, [])

  const setPower = useCallback((p: number) => {
    setState(prev => (prev.phase === 'aiming' ? { ...prev, power: p } : prev))
  }, [])

  const setAngle = useCallback((a: number) => {
    setState(prev => (prev.phase === 'aiming' ? { ...prev, angle: a } : prev))
  }, [])

  return {
    state,
    level,
    trajectory: trajectoryRef.current,
    drop,
    finishDrop,
    nextRound,
    restart,
    setPower,
    setAngle,
  }
}

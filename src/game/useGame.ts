import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameState, DropResult } from './types'
import type { Vector3Tuple } from 'three'
import { INITIAL_STATE } from './types'
import { simulateDrop, checkTargetHit, type TrajectoryPoint } from './physics'
import { generateWind, getLevel } from './levels'
import { useSwingMeter, type SwingResult } from './useSwingMeter'

export function useGame() {
  const [state, setState] = useState<GameState>({
    ...INITIAL_STATE,
    wind: generateWind(),
  })

  const trajectoryRef = useRef<TrajectoryPoint[]>([])
  const level = getLevel(0)

  // Snapshot crow position from the movement system
  const crowPosSnapshot = useRef<Vector3Tuple>([0, 12, 2])
  // Stash current power/angle for the swing callback
  const stateRef = useRef(state)
  stateRef.current = state

  const setCrowPosition = useCallback((pos: Vector3Tuple) => {
    crowPosSnapshot.current = [...pos] as Vector3Tuple
  }, [])

  // Called when swing meter completes (both presses done)
  const onSwingComplete = useCallback((result: SwingResult) => {
    const s = stateRef.current
    const effectivePower = s.power * result.powerMultiplier
    const effectiveAngle = s.angle + result.aimDeviation

    const trajectory = simulateDrop(
      s.crowPosition,
      effectivePower,
      effectiveAngle,
      s.wind,
    )
    trajectoryRef.current = trajectory

    const landing = trajectory[trajectory.length - 1].position
    const hit = checkTargetHit(landing, level.targets)

    const dropScore = hit ? hit.target.points : 0
    const bonus = hit && hit.distance < hit.target.radius * 0.3
      ? Math.round(hit.target.points * 0.5)
      : 0

    const dropResult: DropResult = {
      landingPosition: landing,
      targetHit: hit?.target ?? null,
      score: dropScore + bonus,
      bonusLabel: bonus > 0 ? 'Bullseye!' : null,
    }

    setState(prev => ({ ...prev, phase: 'dropping', lastResult: dropResult }))
  }, [level.targets])

  const swing = useSwingMeter(onSwingComplete)

  // SPACE key handler — drives the whole flow
  useEffect(() => {
    const handleSpace = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      e.preventDefault()

      const phase = stateRef.current.phase

      if (phase === 'moving') {
        setState(prev => ({
          ...prev,
          phase: 'swing-power' as const,
          crowPosition: [...crowPosSnapshot.current] as Vector3Tuple,
        }))
        swing.start()
      } else if (phase === 'swing-power') {
        setState(prev => ({ ...prev, phase: 'swing-aim' as const }))
        swing.press()
      } else if (phase === 'swing-aim') {
        swing.press() // triggers onSwingComplete → sets phase to 'dropping'
      }
    }

    window.addEventListener('keydown', handleSpace)
    return () => window.removeEventListener('keydown', handleSpace)
  }, [swing])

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
        phase: 'moving',
        round: prev.round + 1,
        wind: generateWind(),
        swingPowerAccuracy: null,
        swingAimDeviation: null,
        walnutPosition: null,
        lastResult: null,
      }
    })
  }, [])

  // Miss → retry (back to moving without consuming a round)
  const retry = useCallback(() => {
    trajectoryRef.current = []
    swing.reset()
    setState(prev => ({
      ...prev,
      phase: 'moving',
      swingPowerAccuracy: null,
      swingAimDeviation: null,
      walnutPosition: null,
      lastResult: null,
      wind: generateWind(),
    }))
  }, [swing])

  const restart = useCallback(() => {
    swing.reset()
    trajectoryRef.current = []
    setState({
      ...INITIAL_STATE,
      bestScore: Number(localStorage.getItem('karasu-best') ?? '0'),
      wind: generateWind(),
    })
  }, [swing])

  const setPower = useCallback((p: number) => {
    setState(prev => (prev.phase === 'moving' ? { ...prev, power: p } : prev))
  }, [])

  const setAngle = useCallback((a: number) => {
    setState(prev => (prev.phase === 'moving' ? { ...prev, angle: a } : prev))
  }, [])

  return {
    state,
    level,
    trajectory: trajectoryRef.current,
    swing,
    setCrowPosition,
    finishDrop,
    nextRound,
    retry,
    restart,
    setPower,
    setAngle,
  }
}

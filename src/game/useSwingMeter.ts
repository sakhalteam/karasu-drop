import { useCallback, useEffect, useRef, useState } from 'react'

export type SwingPhase = 'idle' | 'power' | 'aim' | 'done'

export interface SwingResult {
  powerMultiplier: number  // 0.4 to 1.0
  aimDeviation: number     // -30 to 30 degrees
  powerRating: Rating
  aimRating: Rating
}

type Rating = 'perfect' | 'good' | 'okay' | 'bad'

const POWER_SPEED = 1.2
const AIM_SPEED = 1.8

function rate(absPos: number): Rating {
  if (absPos < 0.1) return 'perfect'
  if (absPos < 0.2) return 'good'
  if (absPos < 0.35) return 'okay'
  return 'bad'
}

export function useSwingMeter(onComplete: (result: SwingResult) => void) {
  const [phase, setPhase] = useState<SwingPhase>('idle')
  const [needle, setNeedle] = useState(0)
  const [powerNeedle, setPowerNeedle] = useState<number | null>(null)

  const animRef = useRef(0)
  const startTimeRef = useRef(0)
  const phaseRef = useRef<SwingPhase>('idle')
  const needleRef = useRef(0)
  const powerNeedleRef = useRef(0)

  const animate = useCallback(() => {
    const elapsed = (performance.now() / 1000) - startTimeRef.current
    const speed = phaseRef.current === 'power' ? POWER_SPEED : AIM_SPEED
    needleRef.current = Math.sin(elapsed * Math.PI * 2 * speed)
    setNeedle(needleRef.current)
    animRef.current = requestAnimationFrame(animate)
  }, [])

  const start = useCallback(() => {
    phaseRef.current = 'power'
    startTimeRef.current = performance.now() / 1000
    needleRef.current = 0
    powerNeedleRef.current = 0
    setPhase('power')
    setNeedle(0)
    setPowerNeedle(null)
    animRef.current = requestAnimationFrame(animate)
  }, [animate])

  const press = useCallback(() => {
    if (phaseRef.current === 'power') {
      // Lock power, switch to aim
      cancelAnimationFrame(animRef.current)
      powerNeedleRef.current = needleRef.current
      phaseRef.current = 'aim'
      startTimeRef.current = performance.now() / 1000
      needleRef.current = 0
      setPhase('aim')
      setPowerNeedle(powerNeedleRef.current)
      animRef.current = requestAnimationFrame(animate)
      return
    }

    if (phaseRef.current === 'aim') {
      // Lock aim, compute result, fire callback
      cancelAnimationFrame(animRef.current)
      const aimNeedle = needleRef.current
      phaseRef.current = 'done'
      setPhase('done')
      setNeedle(aimNeedle)

      const absPower = Math.abs(powerNeedleRef.current)
      const absAim = Math.abs(aimNeedle)

      onComplete({
        powerMultiplier: 1.0 - absPower * 0.6,
        aimDeviation: aimNeedle * 30,
        powerRating: rate(absPower),
        aimRating: rate(absAim),
      })
    }
  }, [animate, onComplete])

  const reset = useCallback(() => {
    cancelAnimationFrame(animRef.current)
    phaseRef.current = 'idle'
    needleRef.current = 0
    powerNeedleRef.current = 0
    setPhase('idle')
    setNeedle(0)
    setPowerNeedle(null)
  }, [])

  useEffect(() => () => cancelAnimationFrame(animRef.current), [])

  return { phase, needle, powerNeedle, start, press, reset }
}

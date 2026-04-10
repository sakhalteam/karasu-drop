import { useEffect, useState } from 'react'
import type { SwingPhase } from '../game/useSwingMeter'

interface SwingMeterProps {
  phase: SwingPhase
  needle: number         // -1.0 to 1.0
  powerNeedle: number | null
}

function getRatingColor(absPos: number): string {
  if (absPos < 0.1) return '#ffd700'   // gold
  if (absPos < 0.2) return '#44ff88'   // green
  if (absPos < 0.35) return '#ffaa00'  // yellow
  return '#ff4444'                      // red
}

export function SwingMeter({ phase, needle, powerNeedle }: SwingMeterProps) {
  const [flash, setFlash] = useState<string | null>(null)

  // Flash on phase transition
  useEffect(() => {
    if (phase === 'aim' && powerNeedle !== null) {
      setFlash(getRatingColor(Math.abs(powerNeedle)))
      const t = setTimeout(() => setFlash(null), 200)
      return () => clearTimeout(t)
    }
  }, [phase, powerNeedle])

  if (phase === 'idle' || phase === 'done') return null

  const label = phase === 'power' ? 'POWER' : 'AIM'
  const needlePct = ((needle + 1) / 2) * 100 // 0% to 100%

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
    }}>
      {/* Label */}
      <div style={{
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 2,
        textTransform: 'uppercase' as const,
        opacity: 0.7,
      }}>
        {label}
      </div>

      {/* Meter bar */}
      <div style={{
        position: 'relative',
        width: 320,
        height: 36,
        background: flash
          ? `${flash}33`
          : 'rgba(0, 0, 0, 0.4)',
        borderRadius: 18,
        border: '1px solid rgba(255,255,255,0.15)',
        overflow: 'hidden',
        transition: flash ? 'none' : 'background 0.3s',
      }}>
        {/* Ideal zone (center 40%) */}
        <div style={{
          position: 'absolute',
          left: '30%',
          width: '40%',
          top: 2,
          bottom: 2,
          background: 'rgba(68, 255, 136, 0.2)',
          borderRadius: 14,
          border: '1px solid rgba(68, 255, 136, 0.25)',
        }} />

        {/* Perfect zone (center 10%) */}
        <div style={{
          position: 'absolute',
          left: '45%',
          width: '10%',
          top: 4,
          bottom: 4,
          background: 'rgba(255, 215, 0, 0.2)',
          borderRadius: 10,
        }} />

        {/* Power result pip (shown during aim phase) */}
        {phase === 'aim' && powerNeedle !== null && (
          <div style={{
            position: 'absolute',
            left: `${((powerNeedle + 1) / 2) * 100}%`,
            top: 2,
            bottom: 2,
            width: 3,
            background: getRatingColor(Math.abs(powerNeedle)),
            borderRadius: 2,
            transform: 'translateX(-50%)',
            opacity: 0.6,
          }} />
        )}

        {/* Needle */}
        <div style={{
          position: 'absolute',
          left: `${needlePct}%`,
          top: -2,
          bottom: -2,
          width: 4,
          background: '#ff6622',
          borderRadius: 2,
          transform: 'translateX(-50%)',
          boxShadow: '0 0 8px rgba(255, 102, 34, 0.6)',
        }} />
      </div>

      {/* Instruction */}
      <div style={{
        fontSize: 13,
        opacity: 0.5,
        fontStyle: 'italic',
      }}>
        Press SPACE to lock
      </div>
    </div>
  )
}

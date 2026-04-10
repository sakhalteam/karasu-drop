import type { GameState, Wind } from '../game/types'
import type { SwingPhase } from '../game/useSwingMeter'
import { SwingMeter } from './SwingMeter'

function WindArrow({ wind }: { wind: Wind }) {
  const angle = Math.atan2(wind.z, wind.x) * (180 / Math.PI)
  const label =
    wind.strength < 1 ? 'Calm' :
    wind.strength < 2 ? 'Light' :
    wind.strength < 3 ? 'Moderate' : 'Strong'

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 14,
    }}>
      <span style={{ opacity: 0.7 }}>Wind:</span>
      <span
        style={{
          display: 'inline-block',
          transform: `rotate(${angle}deg)`,
          fontSize: 20,
        }}
      >
        →
      </span>
      <span style={{ opacity: 0.6, fontSize: 12 }}>{label} ({wind.strength.toFixed(1)})</span>
    </div>
  )
}

function PowerMeter({ power, onPowerChange }: {
  power: number
  onPowerChange: (p: number) => void
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ opacity: 0.7, fontSize: 14, minWidth: 50 }}>Power:</span>
      <input
        type="range"
        min={1}
        max={10}
        step={0.1}
        value={power}
        onChange={e => onPowerChange(Number(e.target.value))}
        style={{ width: 120, accentColor: '#ff4444' }}
      />
      <span style={{ fontSize: 14, minWidth: 30 }}>{power.toFixed(1)}</span>
    </div>
  )
}

function AngleDial({ angle, onAngleChange }: {
  angle: number
  onAngleChange: (a: number) => void
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ opacity: 0.7, fontSize: 14, minWidth: 50 }}>Angle:</span>
      <input
        type="range"
        min={-60}
        max={60}
        step={1}
        value={angle}
        onChange={e => onAngleChange(Number(e.target.value))}
        style={{ width: 120, accentColor: '#44aaff' }}
      />
      <span style={{ fontSize: 14, minWidth: 30 }}>{angle}°</span>
    </div>
  )
}

interface HUDProps {
  state: GameState
  swingPhase: SwingPhase
  swingNeedle: number
  swingPowerNeedle: number | null
  onNext: () => void
  onRetry: () => void
  onRestart: () => void
  onPowerChange: (p: number) => void
  onAngleChange: (a: number) => void
}

export function HUD({
  state, swingPhase, swingNeedle, swingPowerNeedle,
  onNext, onRetry, onRestart, onPowerChange, onAngleChange,
}: HUDProps) {
  const overlay: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  }

  const panel: React.CSSProperties = {
    pointerEvents: 'auto',
    background: 'rgba(10, 10, 20, 0.85)',
    backdropFilter: 'blur(8px)',
    borderRadius: 12,
    padding: '12px 16px',
    border: '1px solid rgba(255,255,255,0.08)',
  }

  const isSwinging = state.phase === 'swing-power' || state.phase === 'swing-aim'

  return (
    <div style={overlay}>
      {/* Top bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '12px 16px',
        pointerEvents: 'auto',
      }}>
        <div style={panel}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>
            Round {state.round}/{state.maxRounds}
          </div>
          <div style={{ fontSize: 14, opacity: 0.6 }}>
            Score: {state.score}
          </div>
        </div>
        <div style={panel}>
          <WindArrow wind={state.wind} />
        </div>
      </div>

      {/* Debug phase indicator (bottom right) */}
      <div style={{
        position: 'absolute',
        bottom: 16,
        right: 16,
        fontSize: 12,
        opacity: 0.4,
        fontFamily: 'monospace',
      }}>
        phase: {state.phase}
      </div>

      {/* Bottom controls */}
      <div style={{
        position: 'absolute',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        pointerEvents: 'auto',
      }}>
        {/* Moving phase — sliders + hint */}
        {state.phase === 'moving' && (
          <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <AngleDial angle={state.angle} onAngleChange={onAngleChange} />
            <PowerMeter power={state.power} onPowerChange={onPowerChange} />
            <div style={{
              textAlign: 'center',
              fontSize: 13,
              opacity: 0.5,
              marginTop: 4,
            }}>
              WASD to move — SPACE to drop
            </div>
          </div>
        )}

        {/* Swing meter */}
        {isSwinging && (
          <div style={panel}>
            <SwingMeter
              phase={swingPhase}
              needle={swingNeedle}
              powerNeedle={swingPowerNeedle}
            />
          </div>
        )}

        {/* Result — hit */}
        {state.phase === 'result' && state.lastResult?.targetHit && (
          <div style={{ ...panel, textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#44ff88' }}>
              Hit: {state.lastResult.targetHit.label}!
            </div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>
              +{state.lastResult.score}
            </div>
            {state.lastResult.bonusLabel && (
              <div style={{ fontSize: 14, color: '#ffaa00' }}>
                {state.lastResult.bonusLabel}
              </div>
            )}
            <button onClick={onNext} style={{ ...buttonStyle('#44aaff'), marginTop: 8 }}>
              Next Round →
            </button>
          </div>
        )}

        {/* Result — miss */}
        {state.phase === 'result' && !state.lastResult?.targetHit && (
          <div style={{ ...panel, textAlign: 'center' }}>
            <div style={{ fontSize: 16, opacity: 0.6 }}>Miss! The walnut rolls away...</div>
            <button onClick={onRetry} style={{ ...buttonStyle('#ffaa00'), marginTop: 8 }}>
              Try Again
            </button>
          </div>
        )}

        {/* Game over */}
        {state.phase === 'gameover' && (
          <div style={{ ...panel, textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Game Over</div>
            <div style={{ fontSize: 18, marginTop: 4 }}>Score: {state.score}</div>
            <div style={{ fontSize: 14, opacity: 0.6 }}>
              Best: {state.bestScore}
              {state.score >= state.bestScore && state.score > 0 && ' ★ New Record!'}
            </div>
            <button onClick={onRestart} style={{ ...buttonStyle('#ff4444'), marginTop: 8 }}>
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function buttonStyle(color: string): React.CSSProperties {
  return {
    background: color,
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '8px 24px',
    fontSize: 16,
    fontWeight: 700,
    cursor: 'pointer',
    width: '100%',
  }
}

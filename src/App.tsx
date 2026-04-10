import { GameCanvas } from './components/GameCanvas'
import { HUD } from './components/HUD'
import { useGame } from './game/useGame'

export default function App() {
  const {
    state,
    level,
    trajectory,
    swing,
    setCrowPosition,
    finishDrop,
    nextRound,
    retry,
    restart,
    setPower,
    setAngle,
  } = useGame()

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <GameCanvas
        state={state}
        level={level}
        trajectory={trajectory}
        onLanded={finishDrop}
        onCrowPosition={setCrowPosition}
      />
      <HUD
        state={state}
        swingPhase={swing.phase}
        swingNeedle={swing.needle}
        swingPowerNeedle={swing.powerNeedle}
        onNext={nextRound}
        onRetry={retry}
        onRestart={restart}
        onPowerChange={setPower}
        onAngleChange={setAngle}
      />
    </div>
  )
}

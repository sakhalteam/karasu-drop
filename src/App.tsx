import { GameCanvas } from './components/GameCanvas'
import { HUD } from './components/HUD'
import { useGame } from './game/useGame'

export default function App() {
  const {
    state,
    level,
    trajectory,
    drop,
    finishDrop,
    nextRound,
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
      />
      <HUD
        state={state}
        onDrop={drop}
        onNext={nextRound}
        onRestart={restart}
        onPowerChange={setPower}
        onAngleChange={setAngle}
      />
    </div>
  )
}

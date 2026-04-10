import { Canvas } from '@react-three/fiber'
import { CityScene } from './CityScene'
import { Crow } from './Crow'
import { Walnut } from './Walnut'
import { LandingPredictor } from './LandingPredictor'
import { CameraController } from './CameraController'
import { useCrowMovement } from '../game/useCrowMovement'
import type { GameState } from '../game/types'
import type { TrajectoryPoint } from '../game/physics'
import type { Level } from '../game/levels'

interface GameCanvasProps {
  state: GameState
  level: Level
  trajectory: TrajectoryPoint[]
  onLanded: () => void
  onCrowPosition: (pos: [number, number, number]) => void
}

function Scene({ state, level, trajectory, onLanded, onCrowPosition }: GameCanvasProps) {
  const { posRef, isMoving } = useCrowMovement(state.phase === 'moving', onCrowPosition)

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[8, 20, 5]} intensity={1.2} color="#fff8e7" />
      <hemisphereLight color="#87CEEB" groundColor="#8B7355" intensity={0.6} />
      <fog attach="fog" args={['#c8e0f0', 40, 80]} />

      <CameraController targetRef={posRef} />
      <CityScene targets={level.targets} />
      <Crow posRef={posRef} angle={state.angle} isMoving={isMoving} />
      <LandingPredictor
        crowPosRef={posRef}
        power={state.power}
        angle={state.angle}
        wind={state.wind}
        visible={state.phase === 'moving'}
      />
      <Walnut
        trajectory={trajectory}
        dropping={state.phase === 'dropping'}
        onLanded={onLanded}
      />
    </>
  )
}

export function GameCanvas(props: GameCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 26, 14], fov: 50, near: 0.1, far: 200 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true }}
    >
      <Scene {...props} />
    </Canvas>
  )
}

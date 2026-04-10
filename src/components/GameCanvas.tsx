import { Canvas } from '@react-three/fiber'
import { CityScene } from './CityScene'
import { Crow } from './Crow'
import { Walnut } from './Walnut'
import { AimIndicator } from './AimIndicator'
import type { GameState } from '../game/types'
import type { TrajectoryPoint } from '../game/physics'
import type { Level } from '../game/levels'

interface GameCanvasProps {
  state: GameState
  level: Level
  trajectory: TrajectoryPoint[]
  onLanded: () => void
}

export function GameCanvas({ state, level, trajectory, onLanded }: GameCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 16, 10], fov: 45, near: 0.1, far: 100 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 15, 5]} intensity={0.8} />
      <hemisphereLight color="#334" groundColor="#111" intensity={0.4} />

      {/* Faint fog for depth */}
      <fog attach="fog" args={['#0a0a15', 15, 35]} />

      <CityScene targets={level.targets} />
      <Crow angle={state.angle} />
      <AimIndicator
        angle={state.angle}
        power={state.power}
        wind={state.wind}
        visible={state.phase === 'aiming'}
      />
      <Walnut
        trajectory={trajectory}
        dropping={state.phase === 'dropping'}
        onLanded={onLanded}
      />
    </Canvas>
  )
}

import type { Target } from '../game/types'

/* ── Procedural city components ─────────────────────────────────── */

function Building({ position, size, color }: {
  position: [number, number, number]
  size: [number, number, number]
  color: string
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 8]} />
        <meshStandardMaterial color="#8B6914" />
      </mesh>
      {/* Canopy — stacked cones for low-poly look */}
      <mesh position={[0, 1.1, 0]}>
        <coneGeometry args={[0.55, 0.9, 6]} />
        <meshStandardMaterial color="#3a9944" />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <coneGeometry args={[0.4, 0.7, 6]} />
        <meshStandardMaterial color="#44aa44" />
      </mesh>
    </group>
  )
}

function LampPost({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 2, 8]} />
        <meshStandardMaterial color="#888888" />
      </mesh>
      {/* Light housing */}
      <mesh position={[0, 2.1, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#ffee88" emissive="#ffdd44" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

function CrosswalkStripes({ position, rotation = 0 }: {
  position: [number, number, number]
  rotation?: number
}) {
  const stripes = []
  for (let i = -2; i <= 2; i++) {
    stripes.push(
      <mesh
        key={i}
        rotation={[-Math.PI / 2, 0, rotation]}
        position={[position[0] + i * 0.5, 0.012, position[2]]}
      >
        <planeGeometry args={[0.25, 2.5]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>,
    )
  }
  return <group>{stripes}</group>
}

function Bench({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Seat */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[0.8, 0.06, 0.3]} />
        <meshStandardMaterial color="#8B6914" />
      </mesh>
      {/* Back */}
      <mesh position={[0, 0.48, -0.12]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[0.8, 0.3, 0.04]} />
        <meshStandardMaterial color="#8B6914" />
      </mesh>
      {/* Legs */}
      {([-0.3, 0.3] as const).map(x => (
        <group key={x}>
          <mesh position={[x, 0.14, 0.1]}>
            <cylinderGeometry args={[0.02, 0.02, 0.28, 6]} />
            <meshStandardMaterial color="#555555" />
          </mesh>
          <mesh position={[x, 0.14, -0.1]}>
            <cylinderGeometry args={[0.02, 0.02, 0.28, 6]} />
            <meshStandardMaterial color="#555555" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function TrashCan({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Body */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 0.5, 8]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      {/* Lid */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.18, 0.15, 0.06, 8]} />
        <meshStandardMaterial color="#555555" />
      </mesh>
    </group>
  )
}

function Mailbox({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Post */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 6]} />
        <meshStandardMaterial color="#888888" />
      </mesh>
      {/* Box */}
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[0.3, 0.25, 0.2]} />
        <meshStandardMaterial color="#2255bb" />
      </mesh>
      {/* Rounded top */}
      <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.3, 8, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#2255bb" />
      </mesh>
    </group>
  )
}

function FireHydrant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 8]} />
        <meshStandardMaterial color="#cc2222" />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#cc2222" />
      </mesh>
    </group>
  )
}

function Puddle({ position, radius }: { position: [number, number, number]; radius: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[position[0], 0.005, position[2]]}>
      <circleGeometry args={[radius, 24]} />
      <meshStandardMaterial
        color="#88bbee"
        metalness={0.6}
        roughness={0.2}
        transparent
        opacity={0.7}
      />
    </mesh>
  )
}

function TargetMarker({ target }: { target: Target }) {
  return (
    <group position={target.position}>
      {/* Scoring zone ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[target.radius * 0.7, target.radius, 32]} />
        <meshStandardMaterial color="#ffdd44" transparent opacity={0.25} />
      </mesh>
      {/* Center dot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[target.radius * 0.15, 16]} />
        <meshStandardMaterial color="#ffaa00" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

function Road() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -4]}>
      <planeGeometry args={[14, 3]} />
      <meshStandardMaterial color="#666666" />
    </mesh>
  )
}

function Sidewalk() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -2.2]}>
        <planeGeometry args={[14, 0.8]} />
        <meshStandardMaterial color="#ccbbaa" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -5.8]}>
        <planeGeometry args={[14, 0.8]} />
        <meshStandardMaterial color="#ccbbaa" />
      </mesh>
    </>
  )
}

/* ── Main scene ─────────────────────────────────────────────────── */

export function CityScene({ targets }: { targets: Target[] }) {
  return (
    <group>
      {/* Ground plane — grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#5a8a3a" />
      </mesh>

      <Road />
      <Sidewalk />
      <CrosswalkStripes position={[-5, 0, -4]} />
      <CrosswalkStripes position={[5, 0, -4]} />

      {/* Buildings — far side of road (pastel colors) */}
      <Building position={[-5, 1.5, -7.5]} size={[2.5, 3, 2]} color="#e8d8c8" />
      <Building position={[-1.5, 2.2, -8]} size={[2, 4.4, 2.5]} color="#c8d8e8" />
      <Building position={[2, 1.2, -7.5]} size={[2.5, 2.4, 2]} color="#d8e8c8" />
      <Building position={[5.5, 1.8, -7]} size={[2, 3.6, 2]} color="#e8c8c8" />

      {/* Buildings — near side */}
      <Building position={[-4, 1.2, 0.5]} size={[2, 2.4, 1.5]} color="#ddd8cc" />
      <Building position={[4, 1.6, 0.2]} size={[2.5, 3.2, 2]} color="#ccd8dd" />

      {/* Trees along sidewalks */}
      <Tree position={[-6, 0, -1.8]} />
      <Tree position={[-3.5, 0, -6.2]} />
      <Tree position={[-0.5, 0, -1.8]} />
      <Tree position={[1.5, 0, -6.2]} />
      <Tree position={[3.5, 0, -1.8]} />
      <Tree position={[5, 0, -6.2]} />
      <Tree position={[6.5, 0, -1.8]} />

      {/* Lamp posts along road */}
      <LampPost position={[-4, 0, -2.5]} />
      <LampPost position={[0, 0, -2.5]} />
      <LampPost position={[4, 0, -2.5]} />

      {/* Props at target locations */}
      <Bench position={[3, 0, -2]} />
      <TrashCan position={[1.5, 0, -5]} />
      <Mailbox position={[-3, 0, -6]} />
      <FireHydrant position={[5, 0, -2.8]} />
      <Puddle position={[0, 0, -4]} radius={1.0} />

      {/* Power line / crow perch */}
      <mesh position={[0, 12, 2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 18, 8]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      {/* Poles */}
      <mesh position={[-9, 6, 2]}>
        <cylinderGeometry args={[0.06, 0.06, 12, 8]} />
        <meshStandardMaterial color="#777" />
      </mesh>
      <mesh position={[9, 6, 2]}>
        <cylinderGeometry args={[0.06, 0.06, 12, 8]} />
        <meshStandardMaterial color="#777" />
      </mesh>

      {/* Target scoring rings (subtle gold, targets are visible as props now) */}
      {targets.map(t => (
        <TargetMarker key={t.id} target={t} />
      ))}
    </group>
  )
}

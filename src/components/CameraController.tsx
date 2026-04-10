import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraControllerProps {
  targetRef: React.RefObject<[number, number, number]>
  offset?: [number, number, number]
}

export function CameraController({
  targetRef,
  offset = [0, 14, 12],
}: CameraControllerProps) {
  const { camera } = useThree()
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())

  useFrame(() => {
    if (!targetRef.current) return

    const [tx, ty, tz] = targetRef.current

    // Target camera position: crow + offset
    targetPos.current.set(tx + offset[0], ty + offset[1], tz + offset[2])

    // Target look-at: somewhere between crow and ground, centered on crow's XZ
    targetLook.current.set(tx, 6, tz)

    // Lerp camera position toward target
    camera.position.lerp(targetPos.current, 0.1)

    // Look at target
    camera.lookAt(targetLook.current)
  })

  return null
}

import { useEffect, useMemo, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'

interface SunLightProps {
  sunVector: [number, number, number]
  aboveHorizon: boolean
}

export function SunLight({ sunVector, aboveHorizon }: SunLightProps) {
  const lightRef = useRef<THREE.DirectionalLight>(null)
  const { scene } = useThree()
  const target = useMemo(() => new THREE.Object3D(), [])
  const direction = useMemo(() => new THREE.Vector3(...sunVector).normalize(), [sunVector])
  const lightPosition = useMemo(() => direction.clone().multiplyScalar(42), [direction])
  const visualPosition = useMemo(() => direction.clone().multiplyScalar(24), [direction])

  useEffect(() => {
    target.position.set(0, 1.2, 0)
    scene.add(target)
    return () => {
      scene.remove(target)
    }
  }, [scene, target])

  useEffect(() => {
    if (!lightRef.current) return
    lightRef.current.target = target
    lightRef.current.target.updateMatrixWorld()
  }, [target])

  if (!aboveHorizon) return null

  return (
    <>
      <directionalLight
        ref={lightRef}
        position={lightPosition}
        intensity={2.6}
        color="#fff5d8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-bias={-0.00025}
      />
      <mesh position={visualPosition}>
        <sphereGeometry args={[0.48, 30, 30]} />
        <meshBasicMaterial color="#ffb000" />
        <Html center distanceFactor={14} style={{ pointerEvents: 'none' }}>
          <span className="sun-distance-label">Matahari · penanda arah</span>
        </Html>
      </mesh>
    </>
  )
}

import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'
import type { SimulationSettings, SolarData, SundialType } from '../types'
import { AnalemmaticSundial } from './sundials/AnalemmaticSundial'
import { EquatorialSundial } from './sundials/EquatorialSundial'
import { HorizontalSundial } from './sundials/HorizontalSundial'
import { PolarSundial } from './sundials/PolarSundial'
import { VerticalSundial } from './sundials/VerticalSundial'
import { SunLight } from './SunLight'
import { CompassRose } from './ThreePrimitives'

interface Props {
  type: SundialType
  settings: SimulationSettings
  solar: SolarData
}

function CameraRig({ type }: { type: SundialType }) {
  const { camera } = useThree()
  useEffect(() => {
    const positions: Record<SundialType, [number, number, number]> = {
      horizontal: [7.8, 6.6, 8.6],
      vertical: [7.5, 5.4, 8.8],
      equatorial: [8.6, 7.0, 9.1],
      polar: [8.5, 6.3, 8.5],
      analemmatic: [7.7, 7.6, 9.2],
    }
    camera.position.set(...positions[type])
    camera.lookAt(0, 1.4, 0)
    camera.updateProjectionMatrix()
  }, [camera, type])
  return null
}

function Model({ type, settings, solar }: Props) {
  const shared = {
    latitude: settings.latitude,
    gnomonLength: settings.gnomonLength,
    sunVector: solar.sunVector,
    aboveHorizon: solar.aboveHorizon,
    showHourLines: settings.showHourLines,
    showShadowGuide: settings.showShadowGuide,
    shadowLabel: solar.apparentSolarTime,
  }

  switch (type) {
    case 'horizontal':
      return <HorizontalSundial {...shared} />
    case 'vertical':
      return <VerticalSundial {...shared} />
    case 'equatorial':
      return <EquatorialSundial {...shared} />
    case 'polar':
      return <PolarSundial {...shared} />
    case 'analemmatic':
      return <AnalemmaticSundial {...shared} declinationDeg={solar.declinationDeg} />
  }
}

export function SundialScene({ type, settings, solar }: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [8, 6, 9], fov: 43, near: 0.1, far: 140 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <color attach="background" args={['#dcecf2']} />
      <fog attach="fog" args={['#dcecf2', 34, 72]} />
      <ambientLight intensity={0.78} />
      <hemisphereLight args={['#d9f2ff', '#74664f', 1.15]} />
      <SunLight sunVector={solar.sunVector} aboveHorizon={solar.aboveHorizon} />
      <Model type={type} settings={settings} solar={solar} />
      <mesh position={[0, -0.055, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#aebba7" roughness={1} />
      </mesh>
      {settings.showGrid && (
        <gridHelper args={[20, 20, '#58705f', '#819184']} position={[0, 0.015, 0]} />
      )}
      <CompassRose />
      <CameraRig type={type} />
      <OrbitControls
        makeDefault
        target={[0, 1.35, 0]}
        minDistance={5}
        maxDistance={24}
        maxPolarAngle={Math.PI * 0.49}
        enableDamping
      />
    </Canvas>
  )
}

import { useMemo } from 'react'
import * as THREE from 'three'
import { basisQuaternion, polarAxis } from '../../lib/geometry'
import { CylinderBetween, FlatLine, ShadowGuide, SurfaceLabel } from '../ThreePrimitives'

interface Props {
  latitude: number
  gnomonLength: number
  sunVector: [number, number, number]
  aboveHorizon: boolean
  showHourLines: boolean
  showShadowGuide: boolean
  shadowLabel: string
}

export function PolarSundial({
  latitude,
  gnomonLength,
  sunVector,
  aboveHorizon,
  showHourLines,
  showShadowGuide,
  shadowLabel,
}: Props) {
  const polar = useMemo(() => polarAxis(latitude), [latitude])
  const xAxis = useMemo(() => new THREE.Vector3(latitude >= 0 ? -1 : 1, 0, 0), [latitude])
  const normal = useMemo(() => xAxis.clone().cross(polar).normalize(), [polar, xAxis])
  const quaternion = useMemo(() => basisQuaternion(xAxis, polar, normal), [normal, polar, xAxis])
  const center = useMemo(() => new THREE.Vector3(0, 2.45, 0), [])
  const base = useMemo(() => center.clone().add(normal.clone().multiplyScalar(0.13)), [center, normal])
  const styleHeight = Math.min(1.05, Math.max(0.3, gnomonLength * 0.32))
  const tip = useMemo(
    () => base.clone().add(normal.clone().multiplyScalar(styleHeight)),
    [base, normal, styleHeight],
  )

  const hourLines = useMemo(() => {
    const lines: Array<{ hour: number; x: number }> = []
    for (let hour = 7; hour <= 17; hour += 1) {
      const angle = THREE.MathUtils.degToRad((hour - 12) * 15)
      lines.push({ hour, x: styleHeight * Math.tan(angle) })
    }
    return lines
  }, [styleHeight])

  const halfHourTicks = useMemo(() => {
    const ticks: Array<{ hour: number; x: number }> = []
    for (let hour = 7.5; hour <= 16.5; hour += 1) {
      const angle = THREE.MathUtils.degToRad((hour - 12) * 15)
      ticks.push({ hour, x: styleHeight * Math.tan(angle) })
    }
    return ticks
  }, [styleHeight])

  return (
    <group>
      <group position={center} quaternion={quaternion}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[6.4, 4.2, 0.22]} />
          <meshStandardMaterial color="#f5f0df" roughness={0.84} />
        </mesh>
        {showHourLines && (
          <>
            {halfHourTicks.map((tick) => (
              <FlatLine
                key={tick.hour}
                points={[[tick.x, -1.8, 0.13], [tick.x, -1.55, 0.13]]}
                color="#687a6f"
                width={1.05}
              />
            ))}
            {hourLines.map((line) => (
              <group key={line.hour}>
                <FlatLine
                  points={[[line.x, -1.8, 0.13], [line.x, 1.8, 0.13]]}
                  color={line.hour === 12 ? '#0f5132' : '#496c59'}
                  width={line.hour === 12 ? 2.4 : 1.35}
                />
                <SurfaceLabel
                  position={[line.x, -1.92, 0.135]}
                  normal={[0, 0, 1]}
                  text={String(line.hour).padStart(2, '0')}
                  width={0.38}
                  height={0.2}
                  fontSize={70}
                />
              </group>
            ))}
          </>
        )}
        <FlatLine points={[[-3, 0, 0.13], [3, 0, 0.13]]} color="#87938a" width={1.1} />
      </group>
      <CylinderBetween start={base} end={tip} radius={0.095} color="#272c31" />
      <mesh position={base} castShadow>
        <sphereGeometry args={[0.15, 24, 24]} />
        <meshStandardMaterial color="#f26a00" />
      </mesh>
      <ShadowGuide
        base={base}
        tip={tip}
        sunVector={sunVector}
        planePoint={base}
        planeNormal={normal}
        visible={aboveHorizon && showShadowGuide}
        label={shadowLabel}
      />
      <mesh position={[0, 0.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.8, 1, 2]} />
        <meshStandardMaterial color="#6d7b70" roughness={0.92} />
      </mesh>
    </group>
  )
}

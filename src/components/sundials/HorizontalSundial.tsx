import { useMemo } from 'react'
import * as THREE from 'three'
import { polarAxis } from '../../lib/geometry'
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

function horizontalDirection(latitude: number, hour: number): THREE.Vector3 {
  const sign = latitude >= 0 ? 1 : -1
  const phi = THREE.MathUtils.degToRad(latitude)
  const hourAngle = THREE.MathUtils.degToRad((hour - 12) * 15)
  const theta = Math.atan2(
    Math.abs(Math.sin(phi)) * Math.sin(hourAngle),
    Math.cos(hourAngle),
  )
  return new THREE.Vector3(
    Math.sin(theta),
    0,
    sign * Math.cos(theta),
  ).normalize()
}

export function HorizontalSundial({
  latitude,
  gnomonLength,
  sunVector,
  aboveHorizon,
  showHourLines,
  showShadowGuide,
  shadowLabel,
}: Props) {
  const axis = useMemo(() => polarAxis(latitude), [latitude])
  const base = useMemo(() => new THREE.Vector3(0, 0.22, 0), [])
  const tip = useMemo(
    () => base.clone().add(axis.clone().multiplyScalar(gnomonLength)),
    [axis, base, gnomonLength],
  )

  const hourLines = useMemo(
    () =>
      Array.from({ length: 13 }, (_, index) => index + 6).map((hour) => {
        const direction = horizontalDirection(latitude, hour)
        return {
          hour,
          start: direction.clone().multiplyScalar(0.72).setY(0.215),
          end: direction.clone().multiplyScalar(3.28).setY(0.215),
          label: direction.clone().multiplyScalar(3.02).setY(0.235),
        }
      }),
    [latitude],
  )

  const halfHourTicks = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => 6.5 + index).map((hour) => {
        const direction = horizontalDirection(latitude, hour)
        return {
          hour,
          start: direction.clone().multiplyScalar(3.14).setY(0.218),
          end: direction.clone().multiplyScalar(3.35).setY(0.218),
        }
      }),
    [latitude],
  )

  const circle = useMemo(
    () =>
      Array.from({ length: 129 }, (_, i) => {
        const angle = (i / 128) * Math.PI * 2
        return [Math.cos(angle) * 3.42, 0.215, Math.sin(angle) * 3.42] as [
          number,
          number,
          number,
        ]
      }),
    [],
  )

  return (
    <group>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.65, 3.65, 0.2, 96]} />
        <meshStandardMaterial color="#f8f3df" roughness={0.83} metalness={0.03} />
      </mesh>
      <FlatLine points={circle} color="#244b37" width={2} />
      <FlatLine points={[[0, 0.218, -3.42], [0, 0.218, 3.42]]} color="#0f5132" width={2.4} />
      <FlatLine points={[[-3.42, 0.218, 0], [3.42, 0.218, 0]]} color="#87938a" width={1.2} />
      {showHourLines && (
        <>
          {halfHourTicks.map((tick) => (
            <FlatLine key={tick.hour} points={[tick.start, tick.end]} color="#687a6f" width={1.05} />
          ))}
          {hourLines.map((line) => (
            <group key={line.hour}>
              <FlatLine
                points={[line.start, line.end]}
                color={line.hour === 12 ? '#0f5132' : '#496c59'}
                width={line.hour === 12 ? 2.5 : 1.35}
              />
              <SurfaceLabel
                position={line.label}
                normal={[0, 1, 0]}
                text={String(line.hour).padStart(2, '0')}
                width={0.38}
                height={0.2}
                fontSize={70}
              />
            </group>
          ))}
        </>
      )}
      <CylinderBetween start={base} end={tip} radius={0.095} color="#23282d" />
      <mesh position={base} castShadow>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#f26a00" roughness={0.45} />
      </mesh>
      <ShadowGuide
        base={base}
        tip={tip}
        sunVector={sunVector}
        planePoint={new THREE.Vector3(0, 0.215, 0)}
        planeNormal={new THREE.Vector3(0, 1, 0)}
        visible={aboveHorizon && showShadowGuide}
        label={shadowLabel}
      />
    </group>
  )
}

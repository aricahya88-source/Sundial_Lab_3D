import { useMemo } from 'react'
import * as THREE from 'three'
import { polarAxis } from '../../lib/geometry'
import { CylinderBetween, DialLabel, FlatLine, ShadowGuide, SurfaceLabel } from '../ThreePrimitives'

interface Props {
  latitude: number
  gnomonLength: number
  sunVector: [number, number, number]
  aboveHorizon: boolean
  showHourLines: boolean
  showShadowGuide: boolean
  shadowLabel: string
}

export function VerticalSundial({
  latitude,
  gnomonLength,
  sunVector,
  aboveHorizon,
  showHourLines,
  showShadowGuide,
  shadowLabel,
}: Props) {
  const normal = useMemo(
    () => new THREE.Vector3(0, 0, latitude >= 0 ? -1 : 1),
    [latitude],
  )
  const axis = useMemo(() => polarAxis(latitude), [latitude])
  const outwardDirection = useMemo(() => {
    const candidate = axis.clone()
    return candidate.dot(normal) >= 0 ? candidate : candidate.multiplyScalar(-1)
  }, [axis, normal])
  const base = useMemo(
    () => new THREE.Vector3(0, 2.45, 0).add(normal.clone().multiplyScalar(0.03)),
    [normal],
  )
  const tip = useMemo(
    () => base.clone().add(outwardDirection.clone().multiplyScalar(gnomonLength)),
    [base, gnomonLength, outwardDirection],
  )
  const sunInFront = useMemo(
    () => new THREE.Vector3(...sunVector).dot(normal) > 0.01,
    [normal, sunVector],
  )

  const hourPosition = (hour: number, radiusX: number, radiusY: number) => {
    const phi = THREE.MathUtils.degToRad(latitude)
    const hourAngle = THREE.MathUtils.degToRad((hour - 12) * 15)
    const theta = Math.atan2(Math.cos(phi) * Math.sin(hourAngle), Math.cos(hourAngle))
    return new THREE.Vector3(
      Math.sin(theta) * radiusX,
      2.45 - Math.cos(theta) * radiusY,
      normal.z * 0.035,
    )
  }

  const hourLines = useMemo(
    () =>
      Array.from({ length: 13 }, (_, index) => index + 6).map((hour) => ({
        hour,
        start: hourPosition(hour, 0.6, 0.6),
        end: hourPosition(hour, 3.02, 2.22),
        label: hourPosition(hour, 3.13, 2.34).add(normal.clone().multiplyScalar(0.018)),
      })),
    [latitude, normal],
  )

  const halfHourTicks = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => 6.5 + index).map((hour) => ({
        hour,
        start: hourPosition(hour, 2.84, 2.08),
        end: hourPosition(hour, 3.05, 2.24),
      })),
    [latitude, normal],
  )

  return (
    <group>
      <mesh position={[0, 2.5, -normal.z * 0.11]} receiveShadow castShadow>
        <boxGeometry args={[7.2, 5.2, 0.22]} />
        <meshStandardMaterial color="#f5f0df" roughness={0.86} />
      </mesh>
      <FlatLine points={[[0, 0.25, normal.z * 0.03], [0, 4.95, normal.z * 0.03]]} color="#0f5132" width={2.4} />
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
                normal={normal}
                text={String(line.hour).padStart(2, '0')}
                width={0.38}
                height={0.2}
                fontSize={70}
              />
            </group>
          ))}
        </>
      )}
      <CylinderBetween start={base} end={tip} radius={0.09} color="#272c31" />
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
        visible={aboveHorizon && sunInFront && showShadowGuide}
        label={shadowLabel}
      />
      {!sunInFront && aboveHorizon && (
        <DialLabel
          position={base.clone().add(normal.clone().multiplyScalar(0.16))}
          text="Matahari di belakang bidang"
          variant="face"
          distanceFactor={10}
        />
      )}
    </group>
  )
}

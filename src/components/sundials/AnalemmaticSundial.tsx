import { useMemo } from 'react'
import * as THREE from 'three'
import { CylinderBetween, FlatLine, ShadowGuide, SurfaceLabel } from '../ThreePrimitives'

interface Props {
  latitude: number
  declinationDeg: number
  gnomonLength: number
  sunVector: [number, number, number]
  aboveHorizon: boolean
  showHourLines: boolean
  showShadowGuide: boolean
  shadowLabel: string
}

export function AnalemmaticSundial({
  latitude,
  declinationDeg,
  gnomonLength,
  sunVector,
  aboveHorizon,
  showHourLines,
  showShadowGuide,
  shadowLabel,
}: Props) {
  const major = 4.15
  const latitudeRad = THREE.MathUtils.degToRad(latitude)
  const minor = Math.max(0.12, major * Math.abs(Math.sin(latitudeRad)))
  const poleSign = latitude >= 0 ? 1 : -1
  const dateOffset = Math.max(
    -2.8,
    Math.min(
      2.8,
      major * Math.cos(latitudeRad) * Math.tan(THREE.MathUtils.degToRad(declinationDeg)),
    ),
  )
  const base = useMemo(() => new THREE.Vector3(0, 0.145, dateOffset), [dateOffset])
  const tip = useMemo(
    () => base.clone().add(new THREE.Vector3(0, gnomonLength, 0)),
    [base, gnomonLength],
  )

  const ellipse = useMemo(
    () =>
      Array.from({ length: 161 }, (_, index) => {
        const angle = (index / 160) * Math.PI * 2
        return [Math.sin(angle) * major, 0.135, poleSign * Math.cos(angle) * minor] as [number, number, number]
      }),
    [minor, poleSign],
  )

  const markerPosition = (hour: number, scale = 1) => {
    const angle = THREE.MathUtils.degToRad((hour - 12) * 15)
    return new THREE.Vector3(
      major * Math.sin(angle) * scale,
      0.145,
      poleSign * minor * Math.cos(angle) * scale,
    )
  }

  const hourMarkers = useMemo(
    () =>
      Array.from({ length: 13 }, (_, index) => index + 6).map((hour) => {
        const position = markerPosition(hour)
        const outward = new THREE.Vector3(position.x, 0, position.z).normalize()
        return {
          hour,
          position,
          label: position.clone().add(outward.multiplyScalar(0.33)).setY(0.155),
        }
      }),
    [minor, poleSign],
  )

  const halfHourMarkers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => 6.5 + index).map((hour) => ({
        hour,
        position: markerPosition(hour),
      })),
    [minor, poleSign],
  )

  const solsticeOffset = major * Math.cos(latitudeRad) * Math.tan(THREE.MathUtils.degToRad(23.44))
  const dateMarks = [
    { label: 'Des', z: -solsticeOffset },
    { label: 'Mar / Sep', z: 0 },
    { label: 'Jun', z: solsticeOffset },
  ]

  return (
    <group>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[5.05, 5.05, 0.12, 96]} />
        <meshStandardMaterial color="#e9e4d1" roughness={0.95} />
      </mesh>
      <FlatLine points={ellipse} color="#0f5132" width={3} />
      <FlatLine points={[[0, 0.138, -3.15], [0, 0.138, 3.15]]} color="#f26a00" width={2.1} />
      <FlatLine points={[[-4.45, 0.138, 0], [4.45, 0.138, 0]]} color="#87938a" width={1.25} />
      {showHourLines && (
        <>
          {halfHourMarkers.map((marker) => (
            <mesh key={marker.hour} position={marker.position} castShadow>
              <cylinderGeometry args={[0.055, 0.055, 0.07, 18]} />
              <meshStandardMaterial color="#687a6f" roughness={0.7} />
            </mesh>
          ))}
          {hourMarkers.map((marker) => (
            <group key={marker.hour}>
              <mesh position={marker.position} castShadow>
                <cylinderGeometry args={[0.13, 0.13, 0.11, 24]} />
                <meshStandardMaterial color={marker.hour === 12 ? '#f26a00' : '#315b44'} roughness={0.65} />
              </mesh>
              <SurfaceLabel
                position={marker.label}
                normal={[0, 1, 0]}
                text={String(marker.hour).padStart(2, '0')}
                width={0.38}
                height={0.2}
                fontSize={70}
              />
            </group>
          ))}
        </>
      )}
      {dateMarks.map((mark) => (
        <group key={mark.label}>
          <FlatLine points={[[-0.24, 0.142, mark.z], [0.24, 0.142, mark.z]]} color="#a05f2d" width={1.8} />
          <SurfaceLabel
            position={[0.58, 0.155, mark.z]}
            normal={[0, 1, 0]}
            text={mark.label}
            width={mark.label.length > 4 ? 0.9 : 0.5}
            height={0.19}
            color="#7b3b07"
            fontSize={54}
          />
        </group>
      ))}
      <CylinderBetween start={base} end={tip} radius={0.095} color="#272c31" />
      <mesh position={base} castShadow>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#f26a00" />
      </mesh>
      <ShadowGuide
        base={base}
        tip={tip}
        sunVector={sunVector}
        planePoint={new THREE.Vector3(0, 0.135, 0)}
        planeNormal={new THREE.Vector3(0, 1, 0)}
        visible={aboveHorizon && showShadowGuide}
        label={shadowLabel}
      />
    </group>
  )
}

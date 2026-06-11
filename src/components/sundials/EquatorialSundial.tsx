import { useMemo } from 'react'
import * as THREE from 'three'
import { polarAxis, quaternionFromY } from '../../lib/geometry'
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

type FaceScale = {
  side: 1 | -1
  faceOffset: number
  ring: [number, number, number][]
  innerRing: [number, number, number][]
  hourLines: Array<{
    hour: number
    start: [number, number, number]
    end: [number, number, number]
    label: [number, number, number]
  }>
  degreeTicks: Array<{
    degree: number
    start: [number, number, number]
    end: [number, number, number]
  }>
}

function circlePoints(radius: number, faceOffset: number): [number, number, number][] {
  return Array.from({ length: 145 }, (_, index) => {
    const angle = (index / 144) * Math.PI * 2
    return [Math.cos(angle) * radius, faceOffset, Math.sin(angle) * radius]
  })
}

/**
 * Kedua sisi dial memiliki skala yang sama. Angka hanya 06–18 karena skala
 * digunakan untuk jam ketika Matahari berada di atas horizon. Sisi belakang
 * dicerminkan supaya urutan angka tetap terbaca benar saat kamera diputar.
 */
function createFaceScale(side: 1 | -1): FaceScale {
  const faceOffset = 0.116 * side
  const labelOffset = 0.132 * side

  const hourLines = Array.from({ length: 13 }, (_, index) => index + 6).map((hour) => {
    const angle = THREE.MathUtils.degToRad((hour - 12) * 15 * side)

    // Skala jam 06–18 ditempatkan pada setengah bidang di bawah gnomon.
    // Dengan demikian pukul 12 berada tepat di bawah pusat/gnomon,
    // sedangkan pukul 06 dan 18 tetap berada di sisi kiri–kanan dial.
    const x = Math.sin(angle)
    const z = -Math.cos(angle)

    return {
      hour,
      start: [x * 0.72, faceOffset, z * 0.72] as [number, number, number],
      end: [x * 3.02, faceOffset, z * 3.02] as [number, number, number],
      label: [x * 2.73, labelOffset, z * 2.73] as [number, number, number],
    }
  })

  // Tanda kecil tetap mengelilingi 360°, tetapi tanpa angka derajat atau teks
  // tambahan. Garis utama 15° ditunjukkan oleh garis jam 06–18.
  const degreeTicks = Array.from({ length: 72 }, (_, index) => index * 5)
    .filter((degree) => degree % 15 !== 0)
    .map((degree) => {
      const angle = THREE.MathUtils.degToRad(degree * side)
      const isTenDegree = degree % 10 === 0
      const innerRadius = isTenDegree ? 3.0 : 3.08
      return {
        degree,
        start: [
          Math.sin(angle) * innerRadius,
          faceOffset,
          Math.cos(angle) * innerRadius,
        ] as [number, number, number],
        end: [Math.sin(angle) * 3.18, faceOffset, Math.cos(angle) * 3.18] as [
          number,
          number,
          number,
        ],
      }
    })

  return {
    side,
    faceOffset,
    ring: circlePoints(3.19, faceOffset),
    innerRing: circlePoints(0.68, faceOffset),
    hourLines,
    degreeTicks,
  }
}

export function EquatorialSundial({
  latitude,
  gnomonLength,
  sunVector,
  aboveHorizon,
  showHourLines,
  showShadowGuide,
  shadowLabel,
}: Props) {
  const axis = useMemo(() => polarAxis(latitude), [latitude])
  const quaternion = useMemo(() => quaternionFromY(axis), [axis])
  const center = useMemo(() => new THREE.Vector3(0, 2.65, 0), [])
  const sun = useMemo(() => new THREE.Vector3(...sunVector).normalize(), [sunVector])
  const sunDotAxis = sun.dot(axis)
  const activeSide: 1 | -1 = sunDotAxis >= 0 ? 1 : -1
  const activeFaceOffset = 0.116 * activeSide

  const faceCenter = useMemo(
    () => center.clone().add(axis.clone().multiplyScalar(activeFaceOffset)),
    [activeFaceOffset, axis, center],
  )
  const tip = useMemo(
    () => center.clone().add(axis.clone().multiplyScalar(gnomonLength * activeSide)),
    [activeSide, axis, center, gnomonLength],
  )
  const rodStart = useMemo(
    () => center.clone().add(axis.clone().multiplyScalar(-gnomonLength)),
    [axis, center, gnomonLength],
  )
  const rodEnd = useMemo(
    () => center.clone().add(axis.clone().multiplyScalar(gnomonLength)),
    [axis, center, gnomonLength],
  )
  const faceScales = useMemo(() => [createFaceScale(1), createFaceScale(-1)], [])

  return (
    <group>
      <group position={center} quaternion={quaternion}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[3.35, 3.35, 0.2, 128]} />
          <meshStandardMaterial
            color="#f5f0df"
            roughness={0.82}
            side={THREE.DoubleSide}
          />
        </mesh>

        {showHourLines &&
          faceScales.map((face) => (
            <group key={face.side}>
              <FlatLine points={face.ring} color="#244b37" width={2.1} opacity={0.96} />
              <FlatLine points={face.innerRing} color="#718477" width={1} opacity={0.66} />

              {face.degreeTicks.map((tick) => (
                <FlatLine
                  key={`${face.side}-${tick.degree}`}
                  points={[tick.start, tick.end]}
                  color="#78887f"
                  width={tick.degree % 10 === 0 ? 1.1 : 0.78}
                  opacity={tick.degree % 10 === 0 ? 0.7 : 0.46}
                />
              ))}

              {face.hourLines.map((line) => (
                <group key={`${face.side}-${line.hour}`}>
                  <FlatLine
                    points={[line.start, line.end]}
                    color={line.hour === 12 ? '#0f5132' : '#496c59'}
                    width={line.hour === 12 ? 2.3 : 1.28}
                    opacity={0.92}
                  />
                  <SurfaceLabel
                    position={line.label}
                    normal={[0, face.side, 0]}
                    text={String(line.hour).padStart(2, '0')}
                    width={0.38}
                    height={0.2}
                    fontSize={70}
                  />
                </group>
              ))}
            </group>
          ))}
      </group>

      <CylinderBetween start={rodStart} end={rodEnd} radius={0.085} color="#262b30" />
      <mesh position={faceCenter} castShadow>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#f26a00" />
      </mesh>
      <ShadowGuide
        base={faceCenter}
        tip={tip}
        sunVector={sunVector}
        planePoint={faceCenter}
        planeNormal={axis.clone().multiplyScalar(activeSide)}
        visible={aboveHorizon && showShadowGuide && Math.abs(sunDotAxis) > 0.01}
        label={shadowLabel}
        maxLength={3.04}
      />
      <mesh position={[0, 0.7, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.55, 0.75, 1.4, 32]} />
        <meshStandardMaterial color="#6d7b70" roughness={0.9} />
      </mesh>
    </group>
  )
}

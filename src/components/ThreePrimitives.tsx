import { Html, Line } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { cylinderTransform, rayPlaneIntersection } from '../lib/geometry'

interface CylinderBetweenProps {
  start: THREE.Vector3 | [number, number, number]
  end: THREE.Vector3 | [number, number, number]
  radius?: number
  color?: string
  roughness?: number
}

function asVector(value: THREE.Vector3 | [number, number, number]): THREE.Vector3 {
  return value instanceof THREE.Vector3 ? value : new THREE.Vector3(...value)
}

export function CylinderBetween({
  start,
  end,
  radius = 0.07,
  color = '#2b2f36',
  roughness = 0.42,
}: CylinderBetweenProps) {
  const transform = useMemo(
    () => cylinderTransform(asVector(start), asVector(end)),
    [start, end],
  )

  return (
    <mesh
      position={transform.midpoint}
      quaternion={transform.quaternion}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[radius, radius, transform.length, 18]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={0.15} />
    </mesh>
  )
}

interface DialLabelProps {
  position: THREE.Vector3 | [number, number, number]
  text: string
  variant?: 'hour' | 'minor' | 'cardinal' | 'date' | 'face'
  distanceFactor?: number
  occlude?: boolean
}

/**
 * Label HTML untuk informasi antarmuka yang memang harus tetap menghadap kamera,
 * misalnya status Matahari dan arah mata angin. Angka skala dial menggunakan
 * SurfaceLabel agar benar-benar menempel pada bidang sundial.
 */
export function DialLabel({
  position,
  text,
  variant = 'hour',
  distanceFactor = 9,
  occlude = false,
}: DialLabelProps) {
  return (
    <Html
      position={asVector(position)}
      center
      distanceFactor={distanceFactor}
      zIndexRange={[12, 0]}
      occlude={occlude}
      style={{ pointerEvents: 'none' }}
    >
      <span className={`dial-3d-label dial-3d-label-${variant}`}>{text}</span>
    </Html>
  )
}

interface SurfaceLabelProps {
  position: THREE.Vector3 | [number, number, number]
  text: string
  normal: THREE.Vector3 | [number, number, number]
  width?: number
  height?: number
  color?: string
  fontSize?: number
  opacity?: number
}

/**
 * Angka/teks yang dicetak sebagai texture pada plane kecil. Plane mengikuti
 * normal bidang dial sehingga angka tidak lagi selalu tegak menghadap kamera.
 */
export function SurfaceLabel({
  position,
  text,
  normal,
  width = 0.42,
  height = 0.22,
  color = '#173b28',
  fontSize = 76,
  opacity = 0.94,
}: SurfaceLabelProps) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 128
    const context = canvas.getContext('2d')

    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = color
      context.font = `800 ${fontSize}px Arial, Helvetica, sans-serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(text, canvas.width / 2, canvas.height / 2 + 2)
    }

    const result = new THREE.CanvasTexture(canvas)
    result.colorSpace = THREE.SRGBColorSpace
    result.minFilter = THREE.LinearFilter
    result.magFilter = THREE.LinearFilter
    result.needsUpdate = true
    return result
  }, [color, fontSize, text])

  useEffect(() => () => texture.dispose(), [texture])

  const quaternion = useMemo(() => {
    const targetNormal = asVector(normal).clone().normalize()
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      targetNormal,
    )
  }, [normal])

  return (
    <mesh position={asVector(position)} quaternion={quaternion} renderOrder={5}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
        toneMapped={false}
        polygonOffset
        polygonOffsetFactor={-2}
      />
    </mesh>
  )
}

interface ShadowGuideProps {
  tip: THREE.Vector3
  base: THREE.Vector3
  sunVector: [number, number, number]
  planePoint: THREE.Vector3
  planeNormal: THREE.Vector3
  visible: boolean
  label?: string
  maxLength?: number
}

export function ShadowGuide({
  tip,
  base,
  sunVector,
  planePoint,
  planeNormal,
  visible,
  label,
  maxLength,
}: ShadowGuideProps) {
  const shadowTip = useMemo(() => {
    if (!visible) return null
    return rayPlaneIntersection(
      tip,
      new THREE.Vector3(...sunVector).multiplyScalar(-1),
      planePoint,
      planeNormal,
    )
  }, [planeNormal, planePoint, sunVector, tip, visible])

  const displayTip = useMemo(() => {
    if (!shadowTip) return null
    const direction = shadowTip.clone().sub(base)
    const distance = direction.length()
    if (!maxLength || distance <= maxLength) return shadowTip
    return base.clone().add(direction.normalize().multiplyScalar(maxLength))
  }, [base, maxLength, shadowTip])

  const labelPosition = useMemo(() => {
    if (!displayTip) return null
    const outward = displayTip.clone().sub(base)
    if (outward.lengthSq() > 1e-8) outward.normalize().multiplyScalar(0.22)
    return displayTip
      .clone()
      .add(outward)
      .add(planeNormal.clone().normalize().multiplyScalar(0.1))
  }, [base, displayTip, planeNormal])

  if (!shadowTip || !displayTip || shadowTip.distanceTo(base) > 30) return null

  return (
    <>
      <Line
        points={[base, displayTip]}
        color="#c85000"
        lineWidth={4}
        transparent
        opacity={0.95}
      />
      <mesh position={displayTip}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshBasicMaterial color="#c85000" />
      </mesh>
      {label && labelPosition && (
        <Html
          position={labelPosition}
          center
          distanceFactor={7}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <span className="shadow-readout">WMS {label}</span>
        </Html>
      )}
    </>
  )
}

interface FlatLineProps {
  points: Array<[number, number, number] | THREE.Vector3>
  color?: string
  width?: number
  opacity?: number
}

export function FlatLine({
  points,
  color = '#385f49',
  width = 1.4,
  opacity = 0.78,
}: FlatLineProps) {
  return (
    <Line
      points={points.map(asVector)}
      color={color}
      lineWidth={width}
      transparent
      opacity={opacity}
    />
  )
}

export function CompassRose({
  position = [4.7, 0.03, -4.25],
}: {
  position?: [number, number, number]
}) {
  const circle = useMemo(
    () =>
      Array.from({ length: 65 }, (_, index) => {
        const angle = (index / 64) * Math.PI * 2
        return [Math.cos(angle) * 0.78, 0, Math.sin(angle) * 0.78] as [
          number,
          number,
          number,
        ]
      }),
    [],
  )

  return (
    <group position={position}>
      <FlatLine points={circle} color="#173f2b" width={2.2} opacity={0.9} />
      <FlatLine points={[[0, 0, -0.82], [0, 0, 0.92]]} color="#173f2b" width={2.2} />
      <FlatLine points={[[-0.82, 0, 0], [0.82, 0, 0]]} color="#5b7062" width={1.7} />
      <FlatLine points={[[0, 0, 0.92], [-0.12, 0, 0.68]]} color="#c85000" width={2.8} />
      <FlatLine points={[[0, 0, 0.92], [0.12, 0, 0.68]]} color="#c85000" width={2.8} />
      <DialLabel position={[0, 0.08, 1.17]} text="U" variant="cardinal" distanceFactor={8} />
      <DialLabel position={[1.08, 0.08, 0]} text="T" variant="cardinal" distanceFactor={8} />
      <DialLabel position={[0, 0.08, -1.08]} text="S" variant="cardinal" distanceFactor={8} />
      <DialLabel position={[-1.08, 0.08, 0]} text="B" variant="cardinal" distanceFactor={8} />
      <DialLabel position={[0, 0.08, -1.42]} text="ARAH MATA ANGIN" variant="face" distanceFactor={8} />
    </group>
  )
}

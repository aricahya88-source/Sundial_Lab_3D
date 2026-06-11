import * as THREE from 'three'

const RAD = Math.PI / 180

export function polarAxis(latitudeDeg: number): THREE.Vector3 {
  const latitude = latitudeDeg * RAD
  const northComponent = Math.cos(latitude)
  return new THREE.Vector3(0, Math.abs(Math.sin(latitude)), Math.sign(latitude || 1) * northComponent).normalize()
}

export function compassVector(azimuthDeg: number): THREE.Vector3 {
  const azimuth = azimuthDeg * RAD
  return new THREE.Vector3(Math.sin(azimuth), 0, Math.cos(azimuth)).normalize()
}

export function quaternionFromY(direction: THREE.Vector3): THREE.Quaternion {
  return new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize(),
  )
}

export function quaternionFromZ(direction: THREE.Vector3): THREE.Quaternion {
  return new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 0, 1),
    direction.clone().normalize(),
  )
}

export function basisQuaternion(
  xAxis: THREE.Vector3,
  yAxis: THREE.Vector3,
  zAxis: THREE.Vector3,
): THREE.Quaternion {
  const matrix = new THREE.Matrix4().makeBasis(
    xAxis.clone().normalize(),
    yAxis.clone().normalize(),
    zAxis.clone().normalize(),
  )
  return new THREE.Quaternion().setFromRotationMatrix(matrix)
}

export function rayPlaneIntersection(
  rayStart: THREE.Vector3,
  rayDirection: THREE.Vector3,
  planePoint: THREE.Vector3,
  planeNormal: THREE.Vector3,
): THREE.Vector3 | null {
  const denominator = rayDirection.dot(planeNormal)
  if (Math.abs(denominator) < 1e-6) return null
  const distance = planePoint.clone().sub(rayStart).dot(planeNormal) / denominator
  if (distance <= 0 || !Number.isFinite(distance)) return null
  return rayStart.clone().add(rayDirection.clone().multiplyScalar(distance))
}

export function cylinderTransform(start: THREE.Vector3, end: THREE.Vector3) {
  const direction = end.clone().sub(start)
  const length = direction.length()
  const midpoint = start.clone().add(end).multiplyScalar(0.5)
  const quaternion = quaternionFromY(direction)
  return { length, midpoint, quaternion }
}

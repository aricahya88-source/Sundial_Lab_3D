import SunCalc from 'suncalc'
import type { SimulationSettings, SolarData } from '../types'

const DEG = 180 / Math.PI
const RAD = Math.PI / 180

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function normalizeDegrees(value: number): number {
  return ((value % 360) + 360) % 360
}

export function normalizeMinutes(value: number): number {
  return ((value % 1440) + 1440) % 1440
}

export function localInputToUtc(
  date: string,
  time: string,
  timezoneOffset: number,
): Date {
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const utcMs =
    Date.UTC(year, month - 1, day, hour, minute, 0, 0) -
    timezoneOffset * 60 * 60 * 1000
  return new Date(utcMs)
}


export function formatDateTimeAtOffset(date: Date, timezoneOffset: number): string {
  if (Number.isNaN(date.getTime())) return '—'
  const shifted = new Date(date.getTime() + timezoneOffset * 60 * 60 * 1000)
  const day = String(shifted.getUTCDate()).padStart(2, '0')
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const year = shifted.getUTCFullYear()
  const hour = String(shifted.getUTCHours()).padStart(2, '0')
  const minute = String(shifted.getUTCMinutes()).padStart(2, '0')
  return `${day}/${month}/${year} · ${hour}:${minute}`
}

export function formatAtOffset(date: Date, timezoneOffset: number): string {
  if (Number.isNaN(date.getTime())) return '—'
  const shifted = new Date(date.getTime() + timezoneOffset * 60 * 60 * 1000)
  const hour = String(shifted.getUTCHours()).padStart(2, '0')
  const minute = String(shifted.getUTCMinutes()).padStart(2, '0')
  return `${hour}:${minute}`
}

function dayOfYear(dateString: string): number {
  const [year, month, day] = dateString.split('-').map(Number)
  const start = Date.UTC(year, 0, 0)
  const current = Date.UTC(year, month - 1, day)
  return Math.floor((current - start) / 86_400_000)
}

export function equationOfTimeMinutes(dateString: string): number {
  const n = dayOfYear(dateString)
  const b = (2 * Math.PI * (n - 81)) / 365
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)
}

export function solarDeclinationDegrees(dateString: string): number {
  const n = dayOfYear(dateString)
  return 23.44 * Math.sin(((360 / 365) * (284 + n)) * RAD)
}

export function minutesToTime(minutes: number): string {
  const normalized = normalizeMinutes(minutes)
  const hour = Math.floor(normalized / 60)
  const minute = Math.round(normalized % 60)
  const safeHour = minute === 60 ? (hour + 1) % 24 : hour
  const safeMinute = minute === 60 ? 0 : minute
  return `${String(safeHour).padStart(2, '0')}:${String(safeMinute).padStart(2, '0')}`
}

export function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number)
  return hour * 60 + minute
}

export function minutesToInputTime(minutes: number): string {
  const rounded = Math.round(normalizeMinutes(minutes))
  return `${String(Math.floor(rounded / 60) % 24).padStart(2, '0')}:${String(rounded % 60).padStart(2, '0')}`
}

export function getSolarData(settings: SimulationSettings): SolarData {
  const dateUtc = localInputToUtc(
    settings.date,
    settings.time,
    settings.timezoneOffset,
  )
  const position = SunCalc.getPosition(
    dateUtc,
    settings.latitude,
    settings.longitude,
  )

  // SunCalc: azimuth 0 = south and increases toward west.
  // The simulator uses compass azimuth: north 0°, east 90°.
  const azimuthDeg = normalizeDegrees(position.azimuth * DEG + 180)
  const altitudeDeg = position.altitude * DEG
  const azimuthRad = azimuthDeg * RAD
  const altitudeRad = altitudeDeg * RAD

  const east = Math.cos(altitudeRad) * Math.sin(azimuthRad)
  const up = Math.sin(altitudeRad)
  const north = Math.cos(altitudeRad) * Math.cos(azimuthRad)

  const equationOfTimeMin = equationOfTimeMinutes(settings.date)
  const civilMinutes = timeToMinutes(settings.time)
  const standardMeridian = settings.timezoneOffset * 15
  const longitudeCorrection = 4 * (settings.longitude - standardMeridian)
  const totalSolarCorrectionMin = longitudeCorrection + equationOfTimeMin
  const civilFromSolarAdjustmentMin = -totalSolarCorrectionMin
  const apparentSolarMinutes = normalizeMinutes(
    civilMinutes + totalSolarCorrectionMin,
  )

  const localNoonUtc = localInputToUtc(
    settings.date,
    '12:00',
    settings.timezoneOffset,
  )
  const times = SunCalc.getTimes(
    localNoonUtc,
    settings.latitude,
    settings.longitude,
  )

  return {
    dateUtc,
    altitudeDeg,
    azimuthDeg,
    sunVector: [east, up, north],
    aboveHorizon: altitudeDeg > 0,
    equationOfTimeMin,
    longitudeCorrectionMin: longitudeCorrection,
    totalSolarCorrectionMin,
    civilFromSolarAdjustmentMin,
    apparentSolarMinutes,
    apparentSolarTime: minutesToTime(apparentSolarMinutes),
    declinationDeg: solarDeclinationDegrees(settings.date),
    sunrise: formatAtOffset(times.sunrise, settings.timezoneOffset),
    solarNoon: formatAtOffset(times.solarNoon, settings.timezoneOffset),
    sunset: formatAtOffset(times.sunset, settings.timezoneOffset),
  }
}

export function getDefaultDate(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`
}

export function getDefaultTime(): string {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
    2,
    '0',
  )}`
}

export type SundialType =
  | 'horizontal'
  | 'vertical'
  | 'equatorial'
  | 'polar'
  | 'analemmatic'

export type ContentTab = 'materi' | 'membuat' | 'simulasi'

export interface SimulationSettings {
  latitude: number
  longitude: number
  timezoneOffset: number
  date: string
  time: string
  gnomonLength: number
  showGrid: boolean
  showHourLines: boolean
  showShadowGuide: boolean
}

export interface SolarData {
  dateUtc: Date
  altitudeDeg: number
  azimuthDeg: number
  sunVector: [number, number, number]
  aboveHorizon: boolean
  equationOfTimeMin: number
  longitudeCorrectionMin: number
  totalSolarCorrectionMin: number
  civilFromSolarAdjustmentMin: number
  apparentSolarMinutes: number
  apparentSolarTime: string
  declinationDeg: number
  sunrise: string
  solarNoon: string
  sunset: string
}

export interface SundialArticle {
  id: SundialType
  name: string
  shortName: string
  badge: string
  lead: string
  definition: string
  principle: string[]
  strengths: string[]
  limitations: string[]
  materials: string[]
  steps: string[]
  calibration: string[]
  simulationNotes: string[]
}

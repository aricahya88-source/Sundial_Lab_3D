import type { SolarData } from '../types'

interface Props {
  solar: SolarData
  latitude: number
  longitude: number
  timezoneOffset: number
}

export function SolarStats({ solar, latitude, longitude, timezoneOffset }: Props) {
  return (
    <div className="solar-stats" aria-label="Data posisi matahari">
      <div className="stat-card stat-highlight">
        <span>Waktu matahari semu</span>
        <strong>{solar.apparentSolarTime}</strong>
        <small>Jam yang didekati oleh bayangan</small>
      </div>
      <div className="stat-card">
        <span>Ketinggian Matahari</span>
        <strong>{solar.altitudeDeg.toFixed(1)}°</strong>
        <small>{solar.aboveHorizon ? 'Di atas horizon' : 'Di bawah horizon'}</small>
      </div>
      <div className="stat-card">
        <span>Azimut Matahari</span>
        <strong>{solar.azimuthDeg.toFixed(1)}°</strong>
        <small>0° utara, 90° timur</small>
      </div>
      <div className="stat-card">
        <span>Deklinasi Matahari</span>
        <strong>{solar.declinationDeg.toFixed(1)}°</strong>
        <small>Posisi utara/selatan ekuator langit</small>
      </div>
      <div className="stat-card">
        <span>Terbit · transit · terbenam</span>
        <strong className="stat-time-row">
          {solar.sunrise} · {solar.solarNoon} · {solar.sunset}
        </strong>
        <small>Menurut UTC{timezoneOffset >= 0 ? '+' : ''}{timezoneOffset}</small>
      </div>
      <div className="stat-card">
        <span>Koreksi persamaan waktu</span>
        <strong>{solar.equationOfTimeMin >= 0 ? '+' : ''}{solar.equationOfTimeMin.toFixed(1)} menit</strong>
        <small>{latitude.toFixed(2)}°, {longitude.toFixed(2)}°</small>
      </div>
    </div>
  )
}

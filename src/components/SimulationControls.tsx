import type { SimulationSettings } from '../types'
import { minutesToInputTime, timeToMinutes } from '../lib/solar'

interface Props {
  settings: SimulationSettings
  onChange: (patch: Partial<SimulationSettings>) => void
  isPlaying: boolean
  onTogglePlay: () => void
  speed: number
  onSpeedChange: (speed: number) => void
  onUseCurrentTime: () => void
  onUseGeolocation: () => void
  geolocationMessage: string
}

const presets = [
  { label: 'Yogyakarta', latitude: -7.8, longitude: 110.35, timezoneOffset: 7 },
  { label: 'Jakarta', latitude: -6.2, longitude: 106.82, timezoneOffset: 7 },
  { label: 'Makassar', latitude: -5.15, longitude: 119.43, timezoneOffset: 8 },
  { label: 'Jayapura', latitude: -2.53, longitude: 140.72, timezoneOffset: 9 },
]

export function SimulationControls({
  settings,
  onChange,
  isPlaying,
  onTogglePlay,
  speed,
  onSpeedChange,
  onUseCurrentTime,
  onUseGeolocation,
  geolocationMessage,
}: Props) {
  const timeMinutes = timeToMinutes(settings.time)

  return (
    <aside className="control-panel" aria-label="Kontrol simulasi">
      <div className="control-heading">
        <div>
          <p className="eyebrow">Parameter lokasi</p>
          <h3>Atur lokasi dan waktu</h3>
        </div>
        <button className="button button-soft" type="button" onClick={onUseGeolocation}>
          Gunakan GPS
        </button>
      </div>

      {geolocationMessage && <p className="inline-message">{geolocationMessage}</p>}

      <div className="preset-row" aria-label="Preset lokasi">
        {presets.map((preset) => (
          <button
            type="button"
            key={preset.label}
            onClick={() => onChange(preset)}
            className="preset-button"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="form-grid">
        <label>
          <span>Lintang (°)</span>
          <input
            type="number"
            min={-89.5}
            max={89.5}
            step={0.01}
            value={settings.latitude}
            onChange={(event) =>
              onChange({ latitude: Number(event.currentTarget.value) })
            }
          />
          <small>Utara positif, selatan negatif</small>
        </label>
        <label>
          <span>Bujur (°)</span>
          <input
            type="number"
            min={-180}
            max={180}
            step={0.01}
            value={settings.longitude}
            onChange={(event) =>
              onChange({ longitude: Number(event.currentTarget.value) })
            }
          />
          <small>Timur positif, barat negatif</small>
        </label>
        <label>
          <span>UTC offset</span>
          <input
            type="number"
            min={-12}
            max={14}
            step={0.5}
            value={settings.timezoneOffset}
            onChange={(event) =>
              onChange({ timezoneOffset: Number(event.currentTarget.value) })
            }
          />
          <small>WIB +7, WITA +8, WIT +9</small>
        </label>
        <label>
          <span>Panjang gnomon</span>
          <input
            type="number"
            min={0.6}
            max={4}
            step={0.1}
            value={settings.gnomonLength}
            onChange={(event) =>
              onChange({ gnomonLength: Number(event.currentTarget.value) })
            }
          />
          <small>Satuan model 3D</small>
        </label>
        <label>
          <span>Tanggal</span>
          <input
            type="date"
            value={settings.date}
            onChange={(event) => onChange({ date: event.currentTarget.value })}
          />
        </label>
        <label>
          <span>Waktu resmi</span>
          <input
            type="time"
            value={settings.time}
            onChange={(event) => onChange({ time: event.currentTarget.value })}
          />
        </label>
      </div>

      <div className="zone-shortcuts" aria-label="Pilih zona waktu Indonesia">
        <span>Zona waktu cepat</span>
        <div>
          {[
            { label: 'WIB', offset: 7 },
            { label: 'WITA', offset: 8 },
            { label: 'WIT', offset: 9 },
          ].map((zone) => (
            <button
              type="button"
              key={zone.label}
              className={settings.timezoneOffset === zone.offset ? 'active' : ''}
              onClick={() => onChange({ timezoneOffset: zone.offset })}
            >
              {zone.label} +{zone.offset}
            </button>
          ))}
        </div>
      </div>

      <div className="time-slider-block">
        <div className="time-slider-label">
          <span>Geser waktu dalam satu hari</span>
          <strong>{settings.time}</strong>
        </div>
        <input
          className="time-slider"
          type="range"
          min={0}
          max={1439}
          step={1}
          value={timeMinutes}
          onChange={(event) =>
            onChange({ time: minutesToInputTime(Number(event.currentTarget.value)) })
          }
        />
        <div className="slider-marks">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>
      </div>

      <div className="animation-row">
        <button className="button button-primary" type="button" onClick={onTogglePlay}>
          {isPlaying ? 'Jeda animasi' : 'Putar animasi'}
        </button>
        <button className="button button-outline" type="button" onClick={onUseCurrentTime}>
          Waktu sekarang
        </button>
        <label className="speed-control">
          <span>Kecepatan</span>
          <select value={speed} onChange={(event) => onSpeedChange(Number(event.target.value))}>
            <option value={1}>1×</option>
            <option value={5}>5×</option>
            <option value={15}>15×</option>
            <option value={30}>30×</option>
          </select>
        </label>
      </div>

      <div className="toggle-grid">
        <label className="toggle-control">
          <input
            type="checkbox"
            checked={settings.showHourLines}
            onChange={(event) => onChange({ showHourLines: event.currentTarget.checked })}
          />
          <span>Garis jam</span>
        </label>
        <label className="toggle-control">
          <input
            type="checkbox"
            checked={settings.showShadowGuide}
            onChange={(event) => onChange({ showShadowGuide: event.currentTarget.checked })}
          />
          <span>Garis bayangan</span>
        </label>
        <label className="toggle-control">
          <input
            type="checkbox"
            checked={settings.showGrid}
            onChange={(event) => onChange({ showGrid: event.currentTarget.checked })}
          />
          <span>Kisi tanah</span>
        </label>
      </div>
    </aside>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { getDefaultDate, getDefaultTime, getSolarData, minutesToInputTime, timeToMinutes } from '../lib/solar'
import type { SimulationSettings, SundialType } from '../types'
import { SimulationControls } from './SimulationControls'
import { SolarStats } from './SolarStats'
import { SundialScene } from './SundialScene'
import { ReadingGuide } from './ReadingGuide'

interface Props {
  type: SundialType
}

const initialSettings: SimulationSettings = {
  latitude: -7.8,
  longitude: 110.35,
  timezoneOffset: 7,
  date: getDefaultDate(),
  time: getDefaultTime(),
  gnomonLength: 2.35,
  showGrid: true,
  showHourLines: true,
  showShadowGuide: true,
}

function currentAtOffset(offset: number): { date: string; time: string } {
  const now = new Date(Date.now() + offset * 60 * 60 * 1000)
  return {
    date: `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(
      now.getUTCDate(),
    ).padStart(2, '0')}`,
    time: `${String(now.getUTCHours()).padStart(2, '0')}:${String(
      now.getUTCMinutes(),
    ).padStart(2, '0')}`,
  }
}

export function Simulator({ type }: Props) {
  const [settings, setSettings] = useState<SimulationSettings>(initialSettings)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(5)
  const [geolocationMessage, setGeolocationMessage] = useState('')
  const solar = useMemo(() => getSolarData(settings), [settings])

  useEffect(() => {
    if (!isPlaying) return
    const interval = window.setInterval(() => {
      setSettings((current) => ({
        ...current,
        time: minutesToInputTime(timeToMinutes(current.time) + speed),
      }))
    }, 250)
    return () => window.clearInterval(interval)
  }, [isPlaying, speed])

  const updateSettings = (patch: Partial<SimulationSettings>) => {
    setSettings((current) => ({ ...current, ...patch }))
  }

  const useGeolocation = () => {
    if (!navigator.geolocation) {
      setGeolocationMessage('Peramban ini tidak menyediakan layanan geolokasi.')
      return
    }
    setGeolocationMessage('Meminta lokasi perangkat…')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        updateSettings({
          latitude: Number(coords.latitude.toFixed(5)),
          longitude: Number(coords.longitude.toFixed(5)),
        })
        setGeolocationMessage('Koordinat GPS berhasil diterapkan. Periksa UTC offset secara manual.')
      },
      (error) => {
        setGeolocationMessage(`Lokasi tidak dapat digunakan: ${error.message}`)
      },
      { enableHighAccuracy: true, timeout: 12_000, maximumAge: 60_000 },
    )
  }

  return (
    <section className="simulator-layout">
      <div className="simulator-main">
        <div className="canvas-shell">
          <div className="canvas-toolbar">
            <div>
              <span className={`sun-status ${solar.aboveHorizon ? 'sun-up' : 'sun-down'}`}>
                {solar.aboveHorizon ? 'Matahari di atas horizon' : 'Matahari di bawah horizon'}
              </span>
              <p>Seret untuk memutar · gulir untuk zoom · klik kanan untuk menggeser</p>
            </div>
            <div className="axis-legend" aria-label="Legenda sumbu 3D">
              <span><i className="axis-x" />X timur</span>
              <span><i className="axis-y" />Y atas</span>
              <span><i className="axis-z" />Z utara</span>
            </div>
          </div>
          <div className="canvas-wrap">
            <SundialScene type={type} settings={settings} solar={solar} />
            {!solar.aboveHorizon && (
              <div className="night-overlay">
                <strong>Simulasi malam</strong>
                <span>Majukan waktu hingga Matahari terbit untuk melihat bayangan.</span>
              </div>
            )}
          </div>
        </div>
        <SolarStats
          solar={solar}
          latitude={settings.latitude}
          longitude={settings.longitude}
          timezoneOffset={settings.timezoneOffset}
        />
        <ReadingGuide type={type} solar={solar} settings={settings} />
        <div className="accuracy-note">
          <strong>Catatan ketelitian.</strong> Simulasi memakai posisi Matahari dari SunCalc dan UTC offset yang Anda masukkan. Bayangan adalah waktu matahari setempat; waktu resmi dapat berbeda karena bujur zona, persamaan waktu, orientasi bidang, kerataan pemasangan, dan refraksi dekat horizon.
        </div>
      </div>
      <SimulationControls
        settings={settings}
        onChange={updateSettings}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((value) => !value)}
        speed={speed}
        onSpeedChange={setSpeed}
        onUseCurrentTime={() => updateSettings(currentAtOffset(settings.timezoneOffset))}
        onUseGeolocation={useGeolocation}
        geolocationMessage={geolocationMessage}
      />
    </section>
  )
}

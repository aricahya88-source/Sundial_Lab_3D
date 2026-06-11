import type { SimulationSettings, SolarData, SundialType } from '../types'
import { formatDateTimeAtOffset } from '../lib/solar'

interface Props {
  type: SundialType
  solar: SolarData
  settings: SimulationSettings
}

const modelTips: Record<SundialType, string> = {
  horizontal: 'Baca angka jam yang dilalui garis bayangan jingga pada bidang datar. Garis 12 mengikuti meridian utara–selatan.',
  vertical: 'Baca pada muka dinding yang menerima Matahari. Bila Matahari berada di belakang dinding, skala tidak dapat digunakan.',
  equatorial: 'Baca muka dial yang sedang disinari. Garis jam berjarak seragam 15°; simulasi otomatis memindahkan pembacaan ke muka yang benar.',
  polar: 'Baca perpotongan bayangan dengan garis-garis jam sejajar. Jarak antargaris membesar menjelang pagi dan sore.',
  analemmatic: 'Letakkan gnomon pada tanda tanggal, lalu baca angka pada elips yang disentuh ujung bayangan.',
}

function signedMinutes(value: number): string {
  const sign = value >= 0 ? '+' : '−'
  return `${sign}${Math.abs(value).toFixed(1)} menit`
}

function zoneName(offset: number): string {
  if (offset === 7) return 'WIB'
  if (offset === 8) return 'WITA'
  if (offset === 9) return 'WIT'
  return `UTC${offset >= 0 ? '+' : ''}${offset}`
}

export function ReadingGuide({ type, solar, settings }: Props) {
  return (
    <section className="reading-guide" aria-label="Cara membaca dan konversi waktu">
      <div className="reading-card">
        <p className="eyebrow">Cara membaca</p>
        <h3>Baca skala langsung pada dial</h3>
        <ol>
          <li>Pastikan arah mata angin pada simulasi sesuai kondisi pemasangan.</li>
          <li>Ikuti garis bayangan jingga dari pangkal gnomon menuju titik ujungnya.</li>
          <li>Baca angka jam atau tanda setengah jam terdekat. Label <strong>WMS</strong> di ujung bayangan menampilkan Waktu Matahari Semu.</li>
          <li>{modelTips[type]}</li>
        </ol>
      </div>

      <div className="conversion-card">
        <p className="eyebrow">Konversi waktu Indonesia</p>
        <h3>WMS → waktu resmi</h3>
        <p>
          Untuk lokasi dan zona terpilih, tambahkan <strong>{signedMinutes(solar.civilFromSolarAdjustmentMin)}</strong> pada pembacaan WMS agar mendekati waktu resmi {zoneName(settings.timezoneOffset)}.
        </p>
        <div className="zone-time-grid">
          <div><span>WIB · UTC+7</span><strong>{formatDateTimeAtOffset(solar.dateUtc, 7)}</strong></div>
          <div><span>WITA · UTC+8</span><strong>{formatDateTimeAtOffset(solar.dateUtc, 8)}</strong></div>
          <div><span>WIT · UTC+9</span><strong>{formatDateTimeAtOffset(solar.dateUtc, 9)}</strong></div>
        </div>
        <small>
          Koreksi dihitung dari selisih bujur terhadap meridian zona dan persamaan waktu. Contoh: WMS 10:20 dengan koreksi +18 menit menjadi sekitar 10:38 waktu resmi.
        </small>
      </div>
    </section>
  )
}

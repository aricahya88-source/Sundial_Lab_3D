import type { SundialArticle, SundialType } from '../types'

const templateFiles: Record<SundialType, string> = {
  horizontal: '01_sundial_horizontal_A4.png',
  vertical: '02_sundial_vertical_A4.png',
  equatorial: '03_sundial_equatorial_A4.png',
  polar: '04_sundial_polar_A4.png',
  analemmatic: '05_sundial_analemmatic_A4.png',
}

export function HowToPage({ article }: { article: SundialArticle }) {
  const templateUrl = `${import.meta.env.BASE_URL}templates/${templateFiles[article.id]}`

  return (
    <section className="howto-layout">
      <div className="content-card material-card">
        <div className="card-title-row">
          <span className="number-badge">A</span>
          <div>
            <p className="eyebrow">Persiapan</p>
            <h3>Alat dan bahan</h3>
          </div>
        </div>
        <ul className="material-list">
          {article.materials.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="content-card steps-card">
        <div className="card-title-row">
          <span className="number-badge">B</span>
          <div>
            <p className="eyebrow">Pelaksanaan</p>
            <h3>Langkah pembuatan</h3>
          </div>
        </div>
        <ol className="timeline-list">
          {article.steps.map((item, index) => (
            <li key={item}>
              <span className="timeline-number">{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="content-card template-card">
        <div className="card-title-row">
          <span className="number-badge warning">A4</span>
          <div>
            <p className="eyebrow">Template siap cetak</p>
            <h3>Unduh pola {article.shortName}</h3>
          </div>
        </div>
        <a className="template-preview" href={templateUrl} target="_blank" rel="noreferrer">
          <img src={templateUrl} alt={`Pratinjau template A4 ${article.name}`} loading="lazy" />
          <span>Buka pratinjau ukuran penuh</span>
        </a>
        <a className="button button-download" href={templateUrl} download>
          Unduh PNG A4
        </a>
        <p className="template-note">
          Cetak pada kertas A4 dengan skala 100% atau Actual Size. Jangan memakai opsi Fit to Page agar geometri tidak berubah.
        </p>
      </div>

      <div className="content-card calibration-card">
        <div className="card-title-row">
          <span className="number-badge success">C</span>
          <div>
            <p className="eyebrow">Validasi lapangan</p>
            <h3>Kalibrasi setelah dipasang</h3>
          </div>
        </div>
        <ul className="check-list">
          {article.calibration.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="safety-banner">
        <div>
          <strong>Urutan kerja yang disarankan</strong>
          <p>Simulasikan → buat prototipe karton → uji orientasi → buat versi permanen.</p>
        </div>
        <span>Jangan melihat Matahari secara langsung melalui alat optik tanpa filter khusus.</span>
      </div>
    </section>
  )
}

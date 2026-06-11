import type { SundialArticle } from '../types'

export function MaterialPage({ article }: { article: SundialArticle }) {
  return (
    <section className="reading-layout">
      <article className="reading-main">
        <div className="lead-card">
          <span className="section-kicker">Konsep dasar</span>
          <h3>Apa itu {article.name}?</h3>
          <p>{article.definition}</p>
        </div>

        <div className="content-card">
          <div className="card-title-row">
            <span className="number-badge">01</span>
            <div>
              <p className="eyebrow">Prinsip kerja</p>
              <h3>Geometri dan pembacaan waktu</h3>
            </div>
          </div>
          <ol className="feature-list">
            {article.principle.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="two-column-cards">
          <div className="content-card">
            <div className="card-title-row">
              <span className="number-badge success">+</span>
              <div>
                <p className="eyebrow">Kelebihan</p>
                <h3>Kapan cocok digunakan?</h3>
              </div>
            </div>
            <ul className="check-list">
              {article.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="content-card">
            <div className="card-title-row">
              <span className="number-badge warning">!</span>
              <div>
                <p className="eyebrow">Keterbatasan</p>
                <h3>Hal yang perlu diperhatikan</h3>
              </div>
            </div>
            <ul className="plain-list">
              {article.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <aside className="reading-aside">
        <div className="formula-card">
          <p className="eyebrow">Empat besaran utama</p>
          <dl>
            <div>
              <dt>Lintang</dt>
              <dd>Mengatur hubungan dial dengan sumbu rotasi Bumi.</dd>
            </div>
            <div>
              <dt>Bujur</dt>
              <dd>Menggeser waktu matahari terhadap meridian zona waktu.</dd>
            </div>
            <div>
              <dt>Deklinasi</dt>
              <dd>Menggambarkan posisi Matahari terhadap ekuator langit sepanjang tahun.</dd>
            </div>
            <div>
              <dt>Sudut jam</dt>
              <dd>Berubah sekitar 15° untuk setiap satu jam matahari.</dd>
            </div>
          </dl>
        </div>
        <div className="note-card">
          <strong>Waktu matahari ≠ selalu waktu jam tangan</strong>
          <p>
            Sundial membaca waktu matahari semu. Perbedaan terhadap waktu resmi dipengaruhi bujur lokasi, meridian zona waktu, dan persamaan waktu.
          </p>
        </div>
      </aside>
    </section>
  )
}

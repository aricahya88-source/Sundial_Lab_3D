import { useState } from 'react'
import { HowToPage } from './components/HowToPage'
import { MaterialPage } from './components/MaterialPage'
import { Simulator } from './components/Simulator'
import { sundialById, sundials } from './data/sundials'
import type { ContentTab, SundialType } from './types'

const tabs: Array<{ id: ContentTab; label: string; description: string }> = [
  { id: 'materi', label: '1. Materi', description: 'Konsep dan prinsip kerja' },
  { id: 'membuat', label: '2. Cara Membuat', description: 'Alat, langkah, dan kalibrasi' },
  { id: 'simulasi', label: '3. Simulasi', description: 'Model 3D berbasis lokasi' },
]

export default function App() {
  const [selected, setSelected] = useState<SundialType>('horizontal')
  const [activeTab, setActiveTab] = useState<ContentTab>('materi')
  const article = sundialById[selected]

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <i />
          </div>
          <div>
            <p>SUNDIAL LAB</p>
            <strong>Simulator 3D</strong>
          </div>
        </div>
        <div className="header-copy">
          <span>Berbasis lintang · bujur · tanggal · waktu</span>
        </div>
      </header>

      <div className="workspace">
        <aside className="sundial-sidebar">
          <div className="sidebar-intro">
            <p className="eyebrow">Pilih model</p>
            <h2>Lima jenis sundial</h2>
            <p>Setiap model memiliki materi, panduan pembuatan, dan simulasi 3D tersendiri.</p>
          </div>
          <nav className="sundial-nav" aria-label="Jenis sundial">
            {sundials.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={item.id === selected ? 'active' : ''}
                onClick={() => {
                  setSelected(item.id)
                  setActiveTab('materi')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <span className="nav-index">0{index + 1}</span>
                <span>
                  <strong>{item.shortName}</strong>
                  <small>{item.badge}</small>
                </span>
                <i aria-hidden="true">→</i>
              </button>
            ))}
          </nav>
          <div className="sidebar-tip">
            <strong>Orientasi dasar</strong>
            <p>X = timur, Y = atas, Z = utara. Gnomon polar selalu mengikuti kutub langit setempat.</p>
          </div>
        </aside>

        <main className="main-content">
          <div className="mobile-selector">
            <label htmlFor="sundial-select">Pilih jenis sundial</label>
            <select
              id="sundial-select"
              value={selected}
              onChange={(event) => {
                setSelected(event.target.value as SundialType)
                setActiveTab('materi')
              }}
            >
              {sundials.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>

          <section className="hero-section">
            <div>
              <span className="hero-badge">{article.badge}</span>
              <h1>{article.name}</h1>
              <p>{article.lead}</p>
            </div>
            <div className="hero-orbit" aria-hidden="true">
              <span className="hero-sun" />
              <span className="hero-dial" />
              <span className="hero-shadow" />
            </div>
          </section>

          <nav className="content-tabs" aria-label="Bagian pembelajaran">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                className={activeTab === tab.id ? 'active' : ''}
                onClick={() => setActiveTab(tab.id)}
              >
                <strong>{tab.label}</strong>
                <small>{tab.description}</small>
              </button>
            ))}
          </nav>

          <div className="tab-content" key={`${selected}-${activeTab}`}>
            {activeTab === 'materi' && <MaterialPage article={article} />}
            {activeTab === 'membuat' && <HowToPage article={article} />}
            {activeTab === 'simulasi' && <Simulator type={selected} />}
          </div>


        </main>
      </div>

      <footer className="site-footer">
        <span>Sundial Lab 3D · Aplikasi pendidikan astronomi dan geometri bayangan</span>
        <span>Simulasi tidak menggantikan pengukuran dan kalibrasi lapangan.</span>
      </footer>
    </div>
  )
}

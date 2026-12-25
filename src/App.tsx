import { useEffect, useMemo, useState } from 'react'
import './App.css'
import {
  getDict,
  LANGS,
  PROJECTS,
  STACK_LIST,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from './i18n'

type FilterCat = 'all' | ProjectCategory

function loadInitialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'uk' || q === 'en') return q
    const saved = localStorage.getItem('myd_lang')
    if (saved === 'uk' || saved === 'en') return saved
  } catch {
    // ignore
  }
  return navigator.language.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang)
  const [cat, setCat] = useState<FilterCat>('all')
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const t = getDict(lang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.docTitle
    try {
      localStorage.setItem('myd_lang', lang)
    } catch {
      // ignore
    }
  }, [lang, t.docTitle])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      tg: PROJECTS.filter((p) => p.cat === 'tg').length,
      web: PROJECTS.filter((p) => p.cat === 'web').length,
      ext: PROJECTS.filter((p) => p.cat === 'ext').length,
      app: PROJECTS.filter((p) => p.cat === 'app').length,
    }),
    [],
  )

  const visibleProjects = useMemo(
    () => (cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)),
    [cat],
  )

  const resolveUrl = (href: string) =>
    href.startsWith('/demos/')
      ? `${href}${href.includes('?') ? '&' : '?'}lang=${lang}`
      : href

  return (
    <>
      {/* Clean Sticky Topbar */}
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="logo">
            <span className="status-dot" aria-hidden="true" />
            <span>MYDANCHIK</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a href="#projects">{t.navProjects}</a>
            <a href="#capabilities">{t.navServices}</a>
            <a href="#contact">{t.navContact}</a>
            <a
              href="https://github.com/mishashish"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={lang === l.id}
                  onClick={() => setLang(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a
              className="btn-top"
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.navTg}
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* Minimal Editorial Hero */}
        <section className="hero">
          <div className="hero-meta">
            <span>{t.heroRole}</span>
            <span className="sep">·</span>
            <span className="avail">{t.avail}</span>
          </div>

          <h1>{t.heroTitle}</h1>
          <p className="hero-sub">{t.heroSub}</p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-solid">
              {t.btnWorks} ↓
            </a>
            <a
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              {t.btnWrite}
            </a>
          </div>

          <div className="hero-bottom">
            <div className="metrics">
              {t.metrics.map((m) => (
                <div key={m.v} className="metric">
                  <b>{m.v}</b>
                  <span>{m.l}</span>
                </div>
              ))}
            </div>

            <div className="profile-links">
              <a
                href="https://github.com/mishashish"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/mishashish ↗
              </a>
              <a
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
              >
                t.me/mydanchik_o ↗
              </a>
              <a
                href="https://www.fiverr.com/mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fiverr ↗
              </a>
              <a
                href="https://freelancehunt.com/freelancer/mydanchik.html#portfolio-rozrobka-botiv"
                target="_blank"
                rel="noopener noreferrer"
              >
                Freelancehunt ↗
              </a>
            </div>
          </div>
        </section>

        {/* Clean Tech Stack Strip */}
        <div className="stack-strip" aria-label="Tech stack">
          {STACK_LIST.map((item) => (
            <span key={item} className="stack-chip">
              {item}
            </span>
          ))}
        </div>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <h2>{t.worksHeading}</h2>
              <p className="section-note">{t.worksNote}</p>
            </div>
          </div>

          <div className="filters" role="group" aria-label="Project categories">
            {(
              [
                ['all', t.catAll, counts.all],
                ['tg', t.catTg, counts.tg],
                ['web', t.catWeb, counts.web],
                ['ext', t.catExt, counts.ext],
                ['app', t.catApp, counts.app],
              ] as [FilterCat, string, number][]
            ).map(([id, label, count]) => (
              <button
                key={id}
                type="button"
                className="filter-tab"
                aria-pressed={cat === id}
                onClick={() => setCat(id)}
              >
                <span>{label}</span>
                <small>{count}</small>
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((p) => {
              const typeLabel = lang === 'en' ? p.typeEn : p.typeUk
              const shortDesc = lang === 'en' ? p.shortEn : p.shortUk
              return (
                <article key={p.id} className="project-card">
                  <div
                    className="project-thumb"
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelected(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelected(p)
                      }
                    }}
                  >
                    <img src={p.preview} alt={p.title} loading="lazy" />
                  </div>

                  <div className="project-content">
                    <div className="project-meta">
                      <span>{typeLabel}</span>
                      <span>{p.year}</span>
                    </div>

                    <h3>{p.title}</h3>
                    <p className="project-desc">{shortDesc}</p>

                    <div className="project-tags">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>

                    <div className="project-footer">
                      {p.links.map((lnk, idx) => (
                        <a
                          key={lnk.href}
                          href={resolveUrl(lnk.href)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`card-link ${idx > 0 ? 'secondary' : ''}`}
                        >
                          {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                        </a>
                      ))}

                      {p.links.length === 0 && (
                        <span className="private-tag">{t.privateBot}</span>
                      )}

                      <button
                        type="button"
                        className="card-link secondary"
                        onClick={() => setSelected(p)}
                      >
                        {t.moreBtn}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Core Capabilities */}
        <section id="capabilities" className="section services-wrap">
          <h2>{t.srvHeading}</h2>
          <div className="services-grid">
            {t.services.map((s) => (
              <article key={s.num} className="srv-card">
                <span className="srv-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact & Footer */}
        <section id="contact" className="contact-section">
          <div className="contact-card">
            <div>
              <h2>{t.contactHeading}</h2>
              <p>{t.contactText}</p>
            </div>
            <a
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
            >
              Telegram · @mydanchik_o ↗
            </a>
          </div>

          <footer className="footer">
            <span>© 2026 MYDANCHIK</span>
            <nav className="footer-nav" aria-label="Footer links">
              <a
                href="https://github.com/mishashish/mydanchik-portfolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.repoLink} ↗
              </a>
              <a
                href="https://github.com/mishashish"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.fiverr.com/mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fiverr
              </a>
              <a
                href="https://freelancehunt.com/freelancer/mydanchik.html#portfolio-rozrobka-botiv"
                target="_blank"
                rel="noopener noreferrer"
              >
                Freelancehunt
              </a>
              <a
                href="https://www.instagram.com/_mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </nav>
          </footer>
        </section>
      </main>

      {/* Full Case Modal */}
      {selected && (
        <div
          className="modal-bg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div className="modal-box">
            <div className="modal-header">
              <div>
                <small>
                  {lang === 'en' ? selected.typeEn : selected.typeUk} ·{' '}
                  {selected.year}
                </small>
                <h3 id="modal-title">{selected.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
              >
                {t.modalClose} ✕
              </button>
            </div>

            <img
              className="modal-img"
              src={selected.preview}
              alt={selected.title}
            />

            <p className="modal-lead">
              {lang === 'en' ? selected.shortEn : selected.shortUk}
            </p>

            <div className="modal-label">{t.modalInside}</div>
            <ul className="modal-list">
              {(lang === 'en' ? selected.detailsEn : selected.detailsUk).map(
                (item) => (
                  <li key={item}>{item}</li>
                ),
              )}
            </ul>

            <div className="modal-label">{t.modalStack}</div>
            <div className="project-tags" style={{ marginBottom: 20 }}>
              {selected.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            <div className="project-footer" style={{ paddingTop: 0 }}>
              {selected.links.map((lnk, idx) => (
                <a
                  key={lnk.href}
                  href={resolveUrl(lnk.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card-link ${idx > 0 ? 'secondary' : ''}`}
                >
                  {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                </a>
              ))}
              {selected.links.length === 0 && (
                <span className="private-tag">{t.privateBot}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

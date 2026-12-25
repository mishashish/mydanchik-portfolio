import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import {
  getDict,
  LANGS,
  PROJECTS,
  STACK_GROUPS,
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
    // ignore storage errors
  }
  return navigator.language.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

/* ============================================================================
   Interactive Cobalt Dot-Matrix Globe (inspired by user's Pinterest moodboard)
   ============================================================================ */
function DotMatrixGlobe({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Generate Fibonacci sphere points + procedural "continent" clusters
    const pts: { x: number; y: number; z: number; land: boolean }[] = []
    const N = 620
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = golden * i
      const x = Math.cos(theta) * r
      const z = Math.sin(theta) * r
      // Procedural continent mask using harmonic waves
      const wave =
        Math.sin(x * 3.1 + 0.6) * Math.cos(y * 2.7 - 0.3) +
        0.55 * Math.sin(z * 4.2 + x * 2.1) +
        0.35 * Math.cos(y * 5.4 + z * 3.0)
      pts.push({ x, y, z, land: wave > 0.08 })
    }

    let rotY = 0.4
    let rotX = -0.22
    let velY = 0.0045
    let dragging = false
    let lastX = 0
    let lastY = 0
    let raf = 0
    let visible = true

    const resize = () => {
      const rect = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.max(1, Math.round(rect.width * dpr))
      cv.height = Math.max(1, Math.round(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const render = () => {
      raf = 0
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) * 0.41

      // Outer cobalt halo
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.15,
        cx,
        cy,
        radius * 1.18,
      )
      grad.addColorStop(0, 'rgba(65, 115, 255, 0.22)')
      grad.addColorStop(0.7, 'rgba(130, 88, 255, 0.09)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2)
      ctx.fill()

      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)

      for (const p of pts) {
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.z * cosY + p.x * sinY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = z1 * cosX + p.y * sinX

        if (z2 < -0.25) continue
        const depth = (z2 + 1) / 2
        const sx = cx + x1 * radius
        const sy = cy + y2 * radius

        if (p.land) {
          const sz = 1.6 + depth * 2.5
          ctx.fillStyle =
            depth > 0.78
              ? `rgba(110, 244, 236, ${0.45 + depth * 0.55})`
              : `rgba(196, 174, 255, ${0.3 + depth * 0.65})`
          ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz)
        } else {
          ctx.fillStyle = `rgba(92, 130, 255, ${0.1 + depth * 0.22})`
          ctx.fillRect(sx - 0.8, sy - 0.8, 1.6, 1.6)
        }
      }

      // Orbiting signal ring
      ctx.strokeStyle = 'rgba(182, 146, 255, 0.24)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, radius * 1.12, radius * 0.34, -0.32, 0, Math.PI * 2)
      ctx.stroke()

      const satAngle = rotY * 2.2
      const ox = Math.cos(satAngle) * radius * 1.12
      const oy = Math.sin(satAngle) * radius * 0.34
      const rx = cx + ox * Math.cos(-0.32) - oy * Math.sin(-0.32)
      const ry = cy + ox * Math.sin(-0.32) + oy * Math.cos(-0.32)
      ctx.fillStyle = '#42e8e0'
      ctx.beginPath()
      ctx.arc(rx, ry, 4, 0, Math.PI * 2)
      ctx.fill()

      if (!dragging && !reduced.matches) {
        rotY += velY
        velY += (0.0045 - velY) * 0.04
      }
      if (visible && !reduced.matches) {
        raf = requestAnimationFrame(render)
      }
    }

    const onDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      cv.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      rotY += dx * 0.008
      rotX = Math.max(-0.8, Math.min(0.8, rotX + dy * 0.008))
      velY = dx * 0.002
      if (!raf) raf = requestAnimationFrame(render)
    }
    const onUp = (e: PointerEvent) => {
      dragging = false
      if (cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId)
    }

    cv.addEventListener('pointerdown', onDown)
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerup', onUp)
    window.addEventListener('resize', resize, { passive: true })

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(render)
    })
    io.observe(cv)
    render()

    return () => {
      if (raf) cancelAnimationFrame(raf)
      cv.removeEventListener('pointerdown', onDown)
      cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', resize)
      io.disconnect()
    }
  }, [])

  return (
    <aside className="globe-panel" aria-label="System telemetry">
      <div className="globe-top">
        <span>SYS // MYDANCHIK.NODE</span>
        <span>{lang === 'en' ? 'DRAG 3D MATRIX ↻' : 'КРУТИ 3D-СФЕРУ ↻'}</span>
      </div>
      <canvas ref={canvasRef} className="globe-canvas" />
      <div className="globe-cards">
        <div className="g-mini">
          <span>{lang === 'en' ? 'FINANCE & TON BOTS' : 'ФІНАНС & TON БОТИ'}</span>
          <b>Monobank · NovaPay · TON</b>
        </div>
        <div className="g-mini">
          <span>{lang === 'en' ? 'WEB, EXT & WINDOWS' : 'ВЕБ, CHROME & ПК-СОФТ'}</span>
          <b>React · Three.js · Python</b>
        </div>
      </div>
    </aside>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang)
  const [cat, setCat] = useState<FilterCat>('all')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [modalProj, setModalProj] = useState<ProjectItem | null>(null)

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
      if (e.key === 'Escape') setModalProj(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = modalProj ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [modalProj])

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      bots: PROJECTS.filter((p) => p.cat === 'bots').length,
      web: PROJECTS.filter((p) => p.cat === 'web').length,
      ext: PROJECTS.filter((p) => p.cat === 'ext').length,
      app: PROJECTS.filter((p) => p.cat === 'app').length,
    }),
    [],
  )

  const filtered = useMemo(
    () => (cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)),
    [cat],
  )

  const resolveHref = (href: string) =>
    href.startsWith('/demos/')
      ? `${href}${href.includes('?') ? '&' : '?'}lang=${lang}`
      : href

  return (
    <>
      {/* SVG Organic Ink-Bleed Filter (inspired by Dirt / experimental poster art) */}
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <defs>
          <filter id="ink-bleed" x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves={3}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={6}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Sticky Glass Dock Header */}
      <div className="dock-wrap wrap">
        <header className="dock">
          <a href="#top" className="brand-mark">
            <span className="brand-star">✦</span>
            <span>MYDANCHIK</span>
          </a>

          <nav className="dock-links" aria-label="Main navigation">
            <a href="#what">{t.navWhat}</a>
            <a href="#works">{t.navWorks}</a>
            <a href="#process">{t.navProcess}</a>
            <a href="#faq">{t.navFaq}</a>
          </nav>

          <div className="dock-right">
            <div className="lang-toggle" role="group" aria-label="Language switch">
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
              className="dock-cta"
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.navCta}
            </a>
          </div>
        </header>
      </div>

      <main id="top" className="wrap">
        {/* Hero Section */}
        <section className="hero">
          <div>
            <div className="status-pill">
              <i />
              <span>{t.statusBadge}</span>
            </div>
            <p className="hero-kicker">{t.heroKicker}</p>
            <h1>
              {t.heroLine1}
              <br />
              {t.heroLine2}{' '}
              <span className="ink-word">{t.heroHighlight}</span>
            </h1>
            <p className="hero-lead">{t.heroLead}</p>

            <div className="hero-actions">
              <a className="btn-primary" href="#works">
                {t.ctaPrimary}
              </a>
              <a
                className="btn-secondary"
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ctaSecondary}
              </a>
            </div>

            <div className="social-row">
              <a
                className="social-chip"
                href="https://github.com/mishashish"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub · @mishashish ↗
              </a>
              <a
                className="social-chip"
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram · @mydanchik_o ↗
              </a>
              <a
                className="social-chip"
                href="https://www.fiverr.com/mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fiverr ↗
              </a>
              <a
                className="social-chip"
                href="https://freelancehunt.com/freelancer/mydanchik.html#portfolio-rozrobka-botiv"
                target="_blank"
                rel="noopener noreferrer"
              >
                Freelancehunt ↗
              </a>
            </div>
          </div>

          <DotMatrixGlobe lang={lang} />
        </section>

        {/* Clear Metrics Strip */}
        <div className="stats-strip">
          {t.quickStats.map((s) => (
            <div key={s.val} className="stat-box">
              <b>{s.val}</b>
              <span>{s.lbl}</span>
            </div>
          ))}
        </div>

        {/* 01 // Capabilities & Tech Stack */}
        <section id="what" className="sec">
          <div className="sec-head">
            <span className="sec-kicker">{t.whatKicker}</span>
            <h2>{t.whatTitle}</h2>
          </div>

          <div className="pillars-grid">
            {t.pillars.map((p) => (
              <article key={p.tag} className="pillar-card">
                <span className="pillar-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="chip-list">
                  {p.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="stack-matrix">
            {STACK_GROUPS.map((g) => (
              <div key={g.labelEn} className="stack-box">
                <b>{lang === 'en' ? g.labelEn : g.labelUk}</b>
                <div className="chip-list">
                  {g.items.map((item) => (
                    <span key={item} className="stack-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 // Detailed Case Studies */}
        <section id="works" className="sec">
          <div className="sec-head">
            <span className="sec-kicker">{t.worksKicker}</span>
            <h2>{t.worksTitle}</h2>
            <p>{t.worksSub}</p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects">
            {(
              [
                ['all', t.catAll, counts.all],
                ['bots', t.catBots, counts.bots],
                ['web', t.catWeb, counts.web],
                ['ext', t.catExt, counts.ext],
                ['app', t.catApp, counts.app],
              ] as [FilterCat, string, number][]
            ).map(([id, label, cnt]) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={cat === id}
                onClick={() => setCat(id)}
              >
                <span>{label}</span>
                <small>{cnt}</small>
              </button>
            ))}
          </div>

          <div className="cases-list">
            {filtered.map((p) => {
              const role = lang === 'en' ? p.roleEn : p.roleUk
              const summary = lang === 'en' ? p.summaryEn : p.summaryUk
              const bullets = lang === 'en' ? p.bulletsEn : p.bulletsUk
              const result = lang === 'en' ? p.resultEn : p.resultUk
              const primaryHref = p.links[0]?.href
              const winLabel = primaryHref
                ? primaryHref.replace(/^https?:\/\//, '')
                : 'telegram-bot // private-production'

              return (
                <article
                  key={p.id}
                  className="case-card"
                  style={{ '--case-accent': p.accent } as React.CSSProperties}
                >
                  <div
                    className="case-visual"
                    onClick={() => setModalProj(p)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalProj(p)
                      }
                    }}
                  >
                    <div className="win-bar">
                      <span className="win-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="win-url">{winLabel}</span>
                    </div>
                    <div className="case-img-wrap">
                      <img src={p.preview} alt={p.title} loading="lazy" />
                    </div>
                  </div>

                  <div className="case-body">
                    <div className="case-top">
                      <span className="case-num">#{p.num}</span>
                      <span className="case-role">{role}</span>
                    </div>

                    <h3>{p.title}</h3>
                    <p className="case-summary">{summary}</p>

                    <ul className="case-bullets">
                      {bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <div className="case-outcome">
                      <b>{t.lblResult}</b>
                      <span>{result}</span>
                    </div>

                    <div className="case-stack">
                      {p.stack.map((st) => (
                        <span key={st} className="stack-pill">
                          {st}
                        </span>
                      ))}
                    </div>

                    <div className="case-actions">
                      {p.links.map((lnk, idx) => (
                        <a
                          key={lnk.href}
                          href={resolveHref(lnk.href)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`act-btn ${
                            lnk.kind === 'git'
                              ? 'git'
                              : idx === 0
                                ? 'primary'
                                : 'ghost'
                          }`}
                        >
                          {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                        </a>
                      ))}
                      {p.cat === 'bots' && (
                        <span className="private-bot-pill">
                          🔒 {t.botPrivateBadge}
                        </span>
                      )}
                      <button
                        type="button"
                        className="act-btn ghost"
                        onClick={() => setModalProj(p)}
                      >
                        {t.btnDetails}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* 03 // Process */}
        <section id="process" className="sec">
          <div className="sec-head">
            <span className="sec-kicker">{t.processKicker}</span>
            <h2>{t.processTitle}</h2>
          </div>

          <div className="steps-grid">
            {t.steps.map((s) => (
              <article key={s.n} className="step-card">
                <span className="step-num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 04 // FAQ */}
        <section id="faq" className="sec">
          <div className="faq-grid">
            <div className="sec-head" style={{ marginBottom: 0 }}>
              <span className="sec-kicker">{t.faqKicker}</span>
              <h2>{t.faqTitle}</h2>
            </div>

            <div className="faq-list">
              {t.faqs.map((f, idx) => {
                const open = openFaq === idx
                return (
                  <div key={f.q} className={`faq-card ${open ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                    >
                      <span>{f.q}</span>
                      <span>+</span>
                    </button>
                    {open && <div className="faq-a">{f.a}</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 05 // Direct Contact Banner */}
        <section id="contact" className="contact-box">
          <div className="contact-copy">
            <span className="sec-kicker">{t.contactKicker}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDesc}</p>
          </div>
          <a
            className="tg-mega"
            href="https://t.me/mydanchik_o"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Telegram · @mydanchik_o</span>
            <span>↗</span>
          </a>
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <span>© 2026 MYDANCHIK · Full-Stack, Telegram Bots &amp; Automation</span>
          <div className="footer-links">
            <a
              href="https://github.com/mishashish/mydanchik-portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.repoSource}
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
          </div>
        </footer>
      </main>

      {/* Full Case Inspection Modal */}
      {modalProj && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="m-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProj(null)
          }}
        >
          <div className="modal-window">
            <div className="modal-top">
              <div>
                <span className="sec-kicker">
                  #{modalProj.num} ·{' '}
                  {lang === 'en' ? modalProj.roleEn : modalProj.roleUk}
                </span>
                <h3 id="m-title">{modalProj.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalProj(null)}
              >
                {t.modalClose}
              </button>
            </div>

            <img
              className="modal-shot"
              src={modalProj.preview}
              alt={modalProj.title}
            />

            <p className="case-summary">
              {lang === 'en' ? modalProj.summaryEn : modalProj.summaryUk}
            </p>

            <p className="modal-sub">{t.modalArch}</p>
            <ul className="case-bullets">
              {(lang === 'en' ? modalProj.bulletsEn : modalProj.bulletsUk).map(
                (b) => (
                  <li key={b}>{b}</li>
                ),
              )}
            </ul>

            <div className="case-outcome" style={{ marginTop: 16 }}>
              <b>{t.lblResult}</b>
              <span>
                {lang === 'en' ? modalProj.resultEn : modalProj.resultUk}
              </span>
            </div>

            <p className="modal-sub">{t.modalStack}</p>
            <div className="case-stack" style={{ marginBottom: 20 }}>
              {modalProj.stack.map((st) => (
                <span key={st} className="stack-pill">
                  {st}
                </span>
              ))}
            </div>

            <div className="case-actions">
              {modalProj.links.map((lnk, idx) => (
                <a
                  key={lnk.href}
                  href={resolveHref(lnk.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`act-btn ${
                    lnk.kind === 'git' ? 'git' : idx === 0 ? 'primary' : 'ghost'
                  }`}
                >
                  {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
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

const STAGE_SLIDES: [string, string | null][] = [
  ['fop-bot', 'ops-bot'],
  ['konsol', 'robin'],
  ['yuzu', 'rilumi'],
  ['ton-bot', 'crispets'],
  ['blink', 'bay'],
]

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

/* ============================================================================
   WebGL Fluid Aurora Background Shader (Smooth GPU light waves + cursor ripple)
   ============================================================================ */
function WebGLAurora() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
    })
    if (!gl) return

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `
    const fsSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_res;
      uniform vec2 u_mouse;

      void main() {
        vec2 uv = v_uv;
        float aspect = u_res.x / max(1.0, u_res.y);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

        float t = u_time * 0.22;
        float w1 = sin(p.x * 2.4 + t) * cos(p.y * 2.1 - t * 0.8);
        float w2 = sin((p.x - p.y) * 3.1 - t * 1.15 + w1 * 0.9);
        float distMouse = length(p - m);
        float cursorGlow = exp(-distMouse * 3.2) * 0.35;

        vec3 colBg = vec3(0.024, 0.028, 0.048);
        vec3 colMint = vec3(0.08, 0.52, 0.48);
        vec3 colSky = vec3(0.11, 0.36, 0.72);
        vec3 colIndigo = vec3(0.24, 0.18, 0.56);

        float bandA = smoothstep(-0.3, 0.85, w1 + uv.y * 0.45);
        float bandB = smoothstep(-0.2, 0.9, w2 - uv.x * 0.25);

        vec3 col = colBg;
        col += colSky * bandA * 0.16;
        col += colIndigo * bandB * 0.14;
        col += colMint * (cursorGlow + max(0.0, w1 * w2) * 0.18);

        // Vignette keep edges deep obsidian
        float vig = smoothstep(1.35, 0.2, length(p));
        col *= mix(0.55, 1.0, vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh)
        return null
      }
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, vsSrc)
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc)
    if (!vs || !fs) return

    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    )
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')

    let mx = 0.65
    let my = 0.35
    let tx = 0.65
    let ty = 0.35
    let raf = 0

    const resize = () => {
      // Render at 0.5x DPR for silky 120fps performance on any GPU
      const w = Math.max(1, Math.round(window.innerWidth * 0.5))
      const h = Math.max(1, Math.round(window.innerHeight * 0.5))
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
    }
    resize()

    const draw = (now: number) => {
      raf = 0
      mx += (tx - mx) * 0.06
      my += (ty - my) * 0.06
      gl.uniform1f(uTime, now * 0.001)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform2f(uMouse, mx, 1.0 - my)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduced.matches && !document.hidden) {
        raf = requestAnimationFrame(draw)
      }
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / Math.max(1, window.innerWidth)
      ty = e.clientY / Math.max(1, window.innerHeight)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    raf = requestAnimationFrame(draw)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [])

  return <canvas ref={canvasRef} className="aurora-bg" aria-hidden="true" />
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang)
  const [cat, setCat] = useState<FilterCat>('all')
  const [selected, setSelected] = useState<ProjectItem | null>(null)
  const [slideIdx, setSlideIdx] = useState(0)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const rigRef = useRef<HTMLDivElement | null>(null)
  const cursorRef = useRef<HTMLDivElement | null>(null)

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

  // Top scroll laser progress bar + smooth inertial wheel scroll
  useEffect(() => {
    const updateScrollRatio = () => {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      document.documentElement.style.setProperty(
        '--scroll-ratio',
        Math.min(1, Math.max(0, window.scrollY / total)).toFixed(4),
      )
    }
    updateScrollRatio()
    window.addEventListener('scroll', updateScrollRatio, { passive: true })
    window.addEventListener('resize', updateScrollRatio, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollRatio)
      window.removeEventListener('resize', updateScrollRatio)
    }
  }, [cat])

  // Floating magnetic cursor pill over project thumbnails
  useEffect(() => {
    const cur = cursorRef.current
    if (!cur) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let cx = 0
    let cy = 0
    let tx = 0
    let ty = 0
    let active = false
    let raf = 0

    const loop = () => {
      raf = 0
      if (!active) return
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.2) {
        raf = requestAnimationFrame(loop)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType === 'touch' || selected) {
        active = false
        cur.classList.remove('on')
        return
      }
      const target = document.elementFromPoint(e.clientX, e.clientY)
      const overThumb = !!target?.closest('.project-thumb, .stage-frame')
      tx = e.clientX + 18
      ty = e.clientY + 16
      if (overThumb) {
        if (!active) {
          cx = tx
          cy = ty
        }
        active = true
        cur.classList.add('on')
        if (!raf) raf = requestAnimationFrame(loop)
      } else {
        active = false
        cur.classList.remove('on')
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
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

  const currentSlide = useMemo(() => {
    const [mainId, pipId] = STAGE_SLIDES[slideIdx % STAGE_SLIDES.length]
    const main = PROJECTS.find((p) => p.id === mainId) || PROJECTS[0]
    const pip = pipId ? PROJECTS.find((p) => p.id === pipId) || null : null
    return { main, pip }
  }, [slideIdx])

  const changeSlide = (step: number) => {
    setSlideIdx((i) => (i + step + STAGE_SLIDES.length) % STAGE_SLIDES.length)
    if (
      rigRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      rigRef.current.animate(
        [
          { opacity: 0.4, filter: 'blur(12px)', scale: '0.93' },
          { opacity: 1, filter: 'blur(0px)', scale: '1' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      )
    }
  }

  const resolveUrl = (href: string) =>
    href.startsWith('/demos/')
      ? `${href}${href.includes('?') ? '&' : '?'}lang=${lang}`
      : href

  return (
    <>
      <div className="scroll-laser" aria-hidden="true" />
      <WebGLAurora />

      <div ref={cursorRef} className="float-cursor" aria-hidden="true">
        <span>{t.cursorOpen}</span>
      </div>

      {/* Floating Glass Header */}
      <div className="header-wrap">
        <div className="container">
          <header className="header-bar">
            <a href="#top" className="logo">
              <span className="pulse-dot" aria-hidden="true" />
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
          </header>
        </div>
      </div>

      <main id="top">
        {/* Hero with 3D Interactive Floating Showcase */}
        <section className="hero container">
          <div>
            <div className="hero-badge">
              <span>{t.heroRole}</span>
              <span>·</span>
              <span>{t.avail}</span>
            </div>

            <h1>
              {t.heroTitle1}
              <br />
              {t.heroTitle2}
              <br />
              <span className="shimmer-accent">{t.heroTitleAccent}</span>
            </h1>

            <p className="hero-sub">{t.heroSub}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                <span>{t.btnWorks}</span>
                <span>↓</span>
              </a>
              <a
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                {t.btnWrite}
              </a>
            </div>

            <div className="hero-metrics">
              {t.metrics.map((m) => (
                <div key={m.l} className="hero-metric">
                  <b>{m.v}</b>
                  <span>{m.l}</span>
                </div>
              ))}
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/mishashish"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub · @mishashish ↗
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
              <a
                href="https://www.instagram.com/_mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>
            </div>
          </div>

          <div
            ref={stageRef}
            className="hero-stage"
            style={
              { '--stage-color': currentSlide.main.accent } as React.CSSProperties
            }
            onPointerMove={(e) => {
              if (e.pointerType === 'touch' || !stageRef.current) return
              const r = stageRef.current.getBoundingClientRect()
              const px = (e.clientX - r.left) / r.width
              const py = (e.clientY - r.top) / r.height
              stageRef.current.style.setProperty('--rx', `${(px - 0.5) * 20}deg`)
              stageRef.current.style.setProperty('--ry', `${(0.5 - py) * 15}deg`)
              stageRef.current.style.setProperty('--sx', `${px * 100}%`)
              stageRef.current.style.setProperty('--sy', `${py * 100}%`)
            }}
            onPointerLeave={() => {
              stageRef.current?.style.removeProperty('--rx')
              stageRef.current?.style.removeProperty('--ry')
            }}
          >
            <div className="stage-glow" />
            <div ref={rigRef} className="stage-rig">
              <button
                type="button"
                className="stage-frame"
                onClick={() => setSelected(currentSlide.main)}
              >
                <img
                  src={currentSlide.main.preview}
                  alt={currentSlide.main.title}
                />
                <span className="stage-sheen" />
              </button>
              {currentSlide.pip && (
                <img
                  className="stage-pip"
                  src={currentSlide.pip.preview}
                  alt=""
                />
              )}
            </div>

            <div className="stage-controls">
              <button
                type="button"
                aria-label="Previous preview"
                onClick={() => changeSlide(-1)}
              >
                ‹
              </button>
              <span aria-live="polite">{currentSlide.main.title}</span>
              <button
                type="button"
                aria-label="Next preview"
                onClick={() => changeSlide(1)}
              >
                ›
              </button>
            </div>
          </div>
        </section>

        {/* Infinite Kinetic Tech Marquee */}
        <div className="marquee" aria-label="Tech stack">
          <div className="marquee-track">
            <div className="marquee-group">
              {STACK_LIST.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="marquee-group" aria-hidden="true">
              {STACK_LIST.map((s) => (
                <span key={`dup-${s}`}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Gallery with Spotlight & 3D Micro-Tilt Cards */}
        <section id="projects" className="section container">
          <div className="section-top">
            <div>
              <span className="sec-kicker">{t.worksKicker}</span>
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
            {visibleProjects.map((p, idx) => {
              const typeLabel = lang === 'en' ? p.typeEn : p.typeUk
              const shortDesc = lang === 'en' ? p.shortEn : p.shortUk
              return (
                <article
                  key={`${cat}-${p.id}`}
                  className="project-card"
                  style={
                    {
                      '--card-accent': p.accent,
                      animationDelay: `${Math.min(idx, 7) * 45}ms`,
                    } as React.CSSProperties
                  }
                  onPointerMove={(e) => {
                    if (e.pointerType === 'touch') return
                    const el = e.currentTarget
                    const r = el.getBoundingClientRect()
                    const x = e.clientX - r.left
                    const y = e.clientY - r.top
                    el.style.setProperty('--mx', `${x}px`)
                    el.style.setProperty('--my', `${y}px`)
                    el.style.setProperty(
                      '--tx',
                      `${((x / r.width - 0.5) * 5.5).toFixed(2)}deg`,
                    )
                    el.style.setProperty(
                      '--ty',
                      `${((0.5 - y / r.height) * 5.5).toFixed(2)}deg`,
                    )
                  }}
                  onPointerLeave={(e) => {
                    const el = e.currentTarget
                    el.style.setProperty('--tx', '0deg')
                    el.style.setProperty('--ty', '0deg')
                  }}
                >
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
                      {p.links.map((lnk, lIdx) => (
                        <a
                          key={lnk.href}
                          href={resolveUrl(lnk.href)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`card-link ${lIdx > 0 ? 'secondary' : ''}`}
                        >
                          {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                        </a>
                      ))}

                      {p.links.length === 0 && (
                        <span className="private-tag">🔒 {t.privateBot}</span>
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
        <section id="capabilities" className="section services-wrap container">
          <span className="sec-kicker">{t.srvKicker}</span>
          <h2
            style={{
              fontFamily: 'var(--display)',
              fontSize: 'clamp(28px, 3.6vw, 44px)',
              letterSpacing: '-0.035em',
            }}
          >
            {t.srvHeading}
          </h2>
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
        <section id="contact" className="contact-section container">
          <div className="contact-card">
            <div>
              <span className="sec-kicker">{t.contactKicker}</span>
              <h2>{t.contactHeading}</h2>
              <p>{t.contactText}</p>
            </div>
            <a
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Telegram · @mydanchik_o ↗
            </a>
          </div>

          <footer className="footer">
            <span>© 2026 MYDANCHIK · Web, Telegram Bots &amp; Automation</span>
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
            <div className="project-tags" style={{ marginBottom: 22 }}>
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
                <span className="private-tag">🔒 {t.privateBot}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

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
  ['konsol', 'blink'],
  ['yuzu', 'rilumi'],
  ['ton-bot', 'crispets'],
  ['nexus', 'bay'],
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
   1. SVG LIQUID BLEED & MOTION SHEAR FILTER DEFS (Dirt / Kinetic Poster FX)
   ============================================================================ */
function KineticSvgFilters() {
  const turbRef = useRef<SVGFETurbulenceElement | null>(null)
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    let raf = 0
    let targetScale = 12
    let currScale = 12
    let lastScroll = window.scrollY

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScroll)
      lastScroll = window.scrollY
      targetScale = Math.min(34, 11 + dy * 0.45)
    }

    const tick = (now: number) => {
      currScale += (targetScale - currScale) * 0.1
      targetScale += (11 - targetScale) * 0.08
      if (turbRef.current) {
        const bfX = (0.018 + Math.sin(now * 0.0014) * 0.005).toFixed(4)
        const bfY = (0.055 + Math.cos(now * 0.0011) * 0.012).toFixed(4)
        turbRef.current.setAttribute('baseFrequency', `${bfX} ${bfY}`)
      }
      if (dispRef.current) {
        dispRef.current.setAttribute('scale', currScale.toFixed(1))
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <svg className="svg-filters" aria-hidden="true">
      <defs>
        <filter id="dirt-bleed" x="-15%" y="-20%" width="130%" height="140%">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency="0.02 0.06"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            ref={dispRef}
            in="SourceGraphic"
            in2="noise"
            scale={12}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}

/* ============================================================================
   2. WEBGL LIQUID CHROME 4-POINT Y2K STAR (Specular Metallic Raymarch, No CSS Gradients)
   ============================================================================ */
function LiquidChromeStar() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    })
    if (!gl) return

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `
    const fsSrc = `
      precision highp float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_mouse;

      mat2 rot(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }

      float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
        vec3 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h) - r;
      }

      float map(vec3 p) {
        vec3 q = p;
        q.xz *= rot(u_time * 0.55 + (u_mouse.x - 0.5) * 1.6);
        q.yz *= rot(sin(u_time * 0.4) * 0.35 + (u_mouse.y - 0.5) * 1.2);
        q.xy *= rot(0.28);

        // Morphing 4-point Y2K star + orbiting chrome droplet
        float armX = sdCapsule(q, vec3(-0.92, 0.0, 0.0), vec3(0.92, 0.0, 0.0), 0.13) - 0.09 * exp(-abs(q.x) * 2.4);
        float armY = sdCapsule(q, vec3(0.0, -0.92, 0.0), vec3(0.0, 0.92, 0.0), 0.13) - 0.09 * exp(-abs(q.y) * 2.4);
        float armZ = sdCapsule(q, vec3(0.0, 0.0, -0.58), vec3(0.0, 0.0, 0.58), 0.11);
        float core = length(q) - 0.32;

        float star = smin(smin(armX, armY, 0.24), smin(armZ, core, 0.22), 0.18);

        vec3 orb1 = vec3(sin(u_time * 1.3) * 0.78, cos(u_time * 1.1) * 0.62, sin(u_time * 0.9) * 0.35);
        float drop = length(q - orb1) - 0.17;
        return smin(star, drop, 0.26);
      }

      vec3 calcNormal(vec3 p) {
        vec2 e = vec2(0.002, 0.0);
        return normalize(vec3(
          map(p + e.xyy) - map(p - e.xyy),
          map(p + e.yxy) - map(p - e.yxy),
          map(p + e.yyx) - map(p - e.yyx)
        ));
      }

      void main() {
        vec2 uv = v_uv;
        vec3 ro = vec3(0.0, 0.0, 2.55);
        vec3 rd = normalize(vec3(uv, -1.45));

        float t = 0.0;
        float hit = 0.0;
        for (int i = 0; i < 46; i++) {
          vec3 p = ro + rd * t;
          float d = map(p);
          if (d < 0.002) {
            hit = 1.0;
            break;
          }
          if (t > 5.0) break;
          t += d;
        }

        if (hit < 0.5) {
          gl_FragColor = vec4(0.0);
          return;
        }

        vec3 p = ro + rd * t;
        vec3 n = calcNormal(p);
        vec3 r = reflect(rd, n);

        // Hard studio chrome bands + RGB prismatic edge dispersion
        float bandsR = sin(r.y * 9.0 + r.x * 4.0 + 0.35);
        float bandsG = sin(r.y * 9.0 + r.x * 4.0);
        float bandsB = sin(r.y * 9.0 + r.x * 4.0 - 0.35);

        vec3 env = vec3(
          smoothstep(-0.15, 0.2, bandsR),
          smoothstep(-0.15, 0.2, bandsG),
          smoothstep(-0.15, 0.2, bandsB)
        );

        float fres = pow(1.0 - max(0.0, dot(-rd, n)), 2.8);
        vec3 prism = vec3(
          step(0.45, fres) * 1.0,
          step(0.6, fres) * 0.9,
          1.0
        ) * fres;

        // Hard cobalt & acid studio rim reflections
        float rimCobalt = pow(max(0.0, dot(r, normalize(vec3(-0.8, 0.6, 0.4)))), 6.0);
        float rimAcid = pow(max(0.0, dot(r, normalize(vec3(0.85, -0.5, 0.3)))), 8.0);

        vec3 col = env * 0.88 + vec3(0.08);
        col += vec3(0.0, 0.27, 1.0) * rimCobalt * 0.95;
        col += vec3(0.0, 0.92, 0.22) * rimAcid * 0.65;
        col += prism * vec3(1.0, 0.18, 0.32) * 0.42;

        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null
      return s
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc)
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc)
    if (!vs || !fs) return
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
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
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')

    canvas.width = 240
    canvas.height = 240
    gl.viewport(0, 0, 240, 240)

    let mx = 0.5
    let my = 0.5
    let tx = 0.5
    let ty = 0.5
    let raf = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / Math.max(1, window.innerWidth)
      ty = e.clientY / Math.max(1, window.innerHeight)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const draw = (now: number) => {
      mx += (tx - mx) * 0.08
      my += (ty - my) * 0.08
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uTime, now * 0.001)
      gl.uniform2f(uMouse, mx, my)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduced.matches && !document.hidden) {
        raf = requestAnimationFrame(draw)
      }
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="chrome-star-canvas"
      width={240}
      height={240}
      aria-hidden="true"
    />
  )
}

/* ============================================================================
   3. HALFTONE / ASCII ROTATING PIXEL GLOBE ON SOLID COBALT CARD (#0044FF)
   ============================================================================ */
function HalftoneGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = 180
    const H = 180
    canvas.width = W
    canvas.height = H
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    // Procedural continent mask using deterministic spherical harmonics
    const isLand = (lat: number, lon: number) => {
      const v =
        Math.sin(lon * 1.7 + 0.4) * Math.cos(lat * 1.9) +
        0.55 * Math.sin(lon * 3.1 - lat * 2.2) +
        0.35 * Math.cos(lon * 4.7 + lat * 3.4)
      return v > 0.12
    }

    const render = (now: number) => {
      const rotLon = now * 0.0009
      ctx.clearRect(0, 0, W, H)

      const step = 6
      const R = 74
      const cx = W / 2
      const cy = H / 2

      // Outer pixelated ring
      ctx.fillStyle = 'rgba(255,255,255,0.22)'
      for (let a = 0; a < Math.PI * 2; a += 0.09) {
        const rx = Math.round((cx + Math.cos(a) * (R + 4)) / 3) * 3
        const ry = Math.round((cy + Math.sin(a) * (R + 4)) / 3) * 3
        ctx.fillRect(rx, ry, 2, 2)
      }

      for (let y = -R; y <= R; y += step) {
        for (let x = -R; x <= R; x += step) {
          const d2 = x * x + y * y
          if (d2 > R * R) continue
          const z = Math.sqrt(R * R - d2)
          const nx = x / R
          const ny = y / R
          const nz = z / R

          const lat = Math.asin(ny)
          const lon = Math.atan2(nx, nz) - rotLon
          const land = isLand(lat, lon)
          const shade = Math.max(0.2, nz * 0.85 + nx * -0.25)

          if (land) {
            const sz = shade > 0.55 ? 4.4 : 3.2
            ctx.fillStyle = '#ffffff'
            ctx.fillRect(
              Math.round(cx + x - sz / 2),
              Math.round(cy + y - sz / 2),
              sz,
              sz,
            )
          } else if (((x + y) / step) % 2 === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.24)'
            ctx.fillRect(Math.round(cx + x), Math.round(cy + y), 1.6, 1.6)
          }
        }
      }

      if (!reduced.matches && !document.hidden) {
        raf = requestAnimationFrame(render)
      }
    }

    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="halftone-globe"
      width={180}
      height={180}
      aria-hidden="true"
    />
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang)
  const [cat, setCat] = useState<FilterCat>('all')
  const [selected, setSelected] = useState<ProjectItem | null>(null)
  const [slideIdx, setSlideIdx] = useState(0)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const rigRef = useRef<HTMLDivElement | null>(null)
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const trailRef = useRef<HTMLCanvasElement | null>(null)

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

  // Scroll progress + kinetic velocity skew variable (--vel-skew)
  useEffect(() => {
    let lastY = window.scrollY
    let skew = 0
    let raf = 0

    const decay = () => {
      skew *= 0.84
      if (Math.abs(skew) < 0.05) {
        skew = 0
        document.documentElement.style.setProperty('--vel-skew', '0deg')
        raf = 0
        return
      }
      document.documentElement.style.setProperty(
        '--vel-skew',
        `${skew.toFixed(2)}deg`,
      )
      raf = requestAnimationFrame(decay)
    }

    const onScroll = () => {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      document.documentElement.style.setProperty(
        '--scroll-ratio',
        Math.min(1, Math.max(0, window.scrollY / total)).toFixed(4),
      )

      const dy = window.scrollY - lastY
      lastY = window.scrollY
      skew = Math.max(-5.5, Math.min(5.5, dy * 0.12))
      if (!raf) raf = requestAnimationFrame(decay)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [cat])

  // Interactive Pixel / Chromatic Cursor Trail Canvas (Solid squares, zero soft blur gradients)
  useEffect(() => {
    const cvs = trailRef.current
    if (!cvs) return
    const ctx = cvs.getContext('2d')
    if (!ctx) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    type Cell = { x: number; y: number; life: number; color: string }
    const cells: Cell[] = []
    const palette = ['#ffffff', '#0044ff', '#00e639', '#ff1e3c']
    let raf = 0
    let lastCellKey = ''

    const resize = () => {
      cvs.width = window.innerWidth
      cvs.height = window.innerHeight
    }
    resize()

    const step = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height)
      for (let i = cells.length - 1; i >= 0; i--) {
        const c = cells[i]
        c.life -= 0.045
        if (c.life <= 0) {
          cells.splice(i, 1)
          continue
        }
        const sz = Math.max(2, Math.round(12 * c.life))
        ctx.fillStyle = c.color
        ctx.globalAlpha = Math.min(0.85, c.life)
        ctx.fillRect(c.x + (14 - sz) / 2, c.y + (14 - sz) / 2, sz, sz)
      }
      ctx.globalAlpha = 1
      if (cells.length > 0) {
        raf = requestAnimationFrame(step)
      } else {
        raf = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const gx = Math.floor(e.clientX / 16) * 16
      const gy = Math.floor(e.clientY / 16) * 16
      const key = `${gx}:${gy}`
      if (key === lastCellKey) return
      lastCellKey = key
      cells.push({
        x: gx,
        y: gy,
        life: 0.9,
        color: palette[cells.length % palette.length],
      })
      if (cells.length > 26) cells.shift()
      if (!raf) raf = requestAnimationFrame(step)
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  // Floating magnetic hard-brutalist cursor sticker over project thumbnails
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
      cx += (tx - cx) * 0.22
      cy += (ty - cy) * 0.22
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
          {
            transform: 'translateX(-8px) skewX(-6deg)',
            filter: 'contrast(1.4)',
          },
          { transform: 'translateX(0) skewX(0deg)', filter: 'contrast(1)' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      )
    }
  }

  const resolveUrl = (href: string) =>
    href.startsWith('/demos/')
      ? `${href}${href.includes('?') ? '&' : '?'}lang=${lang}`
      : href

  return (
    <>
      <KineticSvgFilters />
      <div className="scroll-bar-hard" aria-hidden="true" />
      <div className="dot-matrix-bg" aria-hidden="true" />
      <canvas ref={trailRef} className="pixel-trail-canvas" aria-hidden="true" />

      <div ref={cursorRef} className="float-cursor" aria-hidden="true">
        <span>{t.cursorOpen}</span>
      </div>

      {/* Brutalist Solid Header Bar */}
      <div className="header-wrap">
        <div className="container">
          <header className="header-bar">
            <a href="#top" className="logo">
              <span className="status-square" aria-hidden="true" />
              <span className="rgb-text" data-text="MYDANCHIK">
                MYDANCHIK
              </span>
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
                GITHUB ↗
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
        {/* Kinetic Poster Hero + Liquid Ink Stamp + 3D Chrome Y2K Star + Halftone Cobalt Globe */}
        <section className="hero container">
          <div className="hero-left">
            <div className="hero-topline">
              <span className="hero-badge">
                <i aria-hidden="true" />
                {t.heroRole}
              </span>
              <span className="hero-avail-tag">{t.avail}</span>
            </div>

            <h1 className="poster-headline">
              <span className="poster-line">{t.heroTitle1}</span>
              <span
                className="poster-line rgb-split-hover"
                data-text={t.heroTitle2}
              >
                {t.heroTitle2}
              </span>
              <span className="poster-stamp-wrap">
                <span className="dirt-ink-stamp">
                  {t.heroTitleAccent}
                </span>
              </span>
            </h1>

            <p className="hero-sub">{t.heroSub}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-brutal-acid">
                <span>{t.btnWorks}</span>
                <b>↓</b>
              </a>
              <a
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal-cobalt"
              >
                {t.btnWrite}
              </a>
            </div>

            <div className="hero-metrics">
              {t.metrics.map((m, idx) => (
                <div key={m.l} className="hero-metric">
                  <b className="rgb-num" data-text={m.v}>
                    {m.v}
                  </b>
                  <span>
                    0{idx + 1} // {m.l}
                  </span>
                </div>
              ))}
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/mishashish"
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB · @MISHASHISH ↗
              </a>
              <a
                href="https://www.fiverr.com/mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                FIVERR ↗
              </a>
              <a
                href="https://freelancehunt.com/freelancer/mydanchik.html#portfolio-rozrobka-botiv"
                target="_blank"
                rel="noopener noreferrer"
              >
                FREELANCEHUNT ↗
              </a>
              <a
                href="https://www.instagram.com/_mydanchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                INSTAGRAM ↗
              </a>
            </div>
          </div>

          <div
            ref={stageRef}
            className="hero-stage"
            onPointerMove={(e) => {
              if (e.pointerType === 'touch' || !stageRef.current) return
              const r = stageRef.current.getBoundingClientRect()
              const px = (e.clientX - r.left) / r.width
              const py = (e.clientY - r.top) / r.height
              stageRef.current.style.setProperty('--rx', `${(px - 0.5) * 16}deg`)
              stageRef.current.style.setProperty('--ry', `${(0.5 - py) * 12}deg`)
            }}
            onPointerLeave={() => {
              stageRef.current?.style.removeProperty('--rx')
              stageRef.current?.style.removeProperty('--ry')
            }}
          >
            {/* Floating WebGL 3D Chrome Y2K Star */}
            <div className="chrome-star-badge" aria-hidden="true">
              <LiquidChromeStar />
            </div>

            <div ref={rigRef} className="stage-rig">
              <div className="stage-window-bar">
                <span style={{ paddingLeft: 42 }}>LIVE_BUILD // 0{slideIdx + 1}</span>
                <span>{currentSlide.main.year}</span>
              </div>
              <button
                type="button"
                className="stage-frame"
                onClick={() => setSelected(currentSlide.main)}
              >
                <img
                  src={currentSlide.main.preview}
                  alt={currentSlide.main.title}
                />
              </button>
              {currentSlide.pip && (
                <div className="stage-pip-box">
                  <img src={currentSlide.pip.preview} alt="" />
                </div>
              )}
            </div>

            {/* Solid Cobalt Halftone Globe Sticker + Hard Switcher */}
            <div className="stage-bottom-bar">
              <div className="cobalt-globe-widget">
                <HalftoneGlobe />
                <div className="globe-meta">
                  <b>WORLDWIDE</b>
                  <span>UK · EN // SHIP</span>
                </div>
              </div>

              <div className="stage-controls">
                <button
                  type="button"
                  aria-label="Previous preview"
                  onClick={() => changeSlide(-1)}
                >
                  ←
                </button>
                <span aria-live="polite">{currentSlide.main.title}</span>
                <button
                  type="button"
                  aria-label="Next preview"
                  onClick={() => changeSlide(1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Kinetic Poster Marquee Band (Solid Acid Green + Solid Cobalt Blue, Zero Gradients) */}
        <div className="kinetic-ribbons" aria-label="Tech stack">
          <div className="marquee marquee-acid">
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

          <div className="marquee marquee-cobalt" aria-hidden="true">
            <div className="marquee-track reverse">
              <div className="marquee-group">
                {STACK_LIST.map((s) => (
                  <span key={`rev-${s}`}>{s}</span>
                ))}
              </div>
              <div className="marquee-group">
                {STACK_LIST.map((s) => (
                  <span key={`rev2-${s}`}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Projects Gallery — Brutalist Hard-Shadow Poster Cards + Chromatic Split Titles */}
        <section id="projects" className="section container">
          <div className="section-top">
            <div>
              <span className="sec-kicker">[ {t.worksKicker} ]</span>
              <h2 className="poster-section-title" data-text={t.worksHeading}>
                {t.worksHeading}
              </h2>
              <p className="section-note">{t.worksNote}</p>
            </div>
            <div className="index-stamp" aria-hidden="true">
              {String(visibleProjects.length).padStart(2, '0')}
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
              const indexNum = String(idx + 1).padStart(2, '0')
              return (
                <article
                  key={`${cat}-${p.id}`}
                  className="project-card"
                  style={
                    {
                      '--card-solid': idx % 2 === 0 ? '#0044ff' : '#00e639',
                      '--card-solid-fg': idx % 2 === 0 ? '#ffffff' : '#050505',
                    } as React.CSSProperties
                  }
                >
                  <div className="card-top-strip">
                    <span className="card-idx">#{indexNum}</span>
                    <span className="card-cat">{typeLabel}</span>
                    <span className="card-yr">{p.year}</span>
                  </div>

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
                    <div className="scanline-overlay" aria-hidden="true" />
                  </div>

                  <div className="project-content">
                    <h3 className="card-title-rgb" data-text={p.title}>
                      {p.title}
                    </h3>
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
                        <span className="private-tag">■ {t.privateBot}</span>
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

        {/* Core Capabilities — Kinetic Echo Poster Blocks */}
        <section id="capabilities" className="section services-wrap container">
          <span className="sec-kicker">[ {t.srvKicker} ]</span>
          <h2 className="poster-section-title" data-text={t.srvHeading}>
            {t.srvHeading}
          </h2>
          <div className="services-grid">
            {t.services.map((s) => (
              <article key={s.num} className="srv-card">
                <div className="srv-head">
                  <span className="srv-num" data-text={s.num}>
                    {s.num}
                  </span>
                  <span className="srv-star" aria-hidden="true">
                    ✦
                  </span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Bold Solid Cobalt Poster Contact Block & Footer (Zero Gradients) */}
        <section id="contact" className="contact-section container">
          <div className="contact-card">
            <div className="contact-copy">
              <span className="contact-kicker">[ {t.contactKicker} ]</span>
              <h2>{t.contactHeading}</h2>
              <p>{t.contactText}</p>
            </div>
            <a
              href="https://t.me/mydanchik_o"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal-acid"
            >
              <span>TELEGRAM · @MYDANCHIK_O</span>
              <b>↗</b>
            </a>
          </div>

          <footer className="footer">
            <span>© 2026 MYDANCHIK // WEB, TELEGRAM BOTS &amp; AUTOMATION</span>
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
                  {lang === 'en' ? selected.typeEn : selected.typeUk} //{' '}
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

            <div className="modal-label">[ {t.modalInside} ]</div>
            <ul className="modal-list">
              {(lang === 'en' ? selected.detailsEn : selected.detailsUk).map(
                (item) => (
                  <li key={item}>{item}</li>
                ),
              )}
            </ul>

            <div className="modal-label">[ {t.modalStack} ]</div>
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
                <span className="private-tag">■ {t.privateBot}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

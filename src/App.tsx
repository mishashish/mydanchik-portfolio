import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import {
  getDict,
  LANGS,
  PROJECTS,
  STACK_ITEMS,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from './i18n'

type FilterCat = 'all' | ProjectCategory
type ViewMode = 'featured' | 'grid'

const HERO_SLIDES: [string, string | null, string][] = [
  ['fop-bot', 'ton-bot', '#6f8f00'],
  ['konsol', 'robin', '#2b68ff'],
  ['ton-bot', 'ops-bot', '#1d8cf8'],
  ['yuzu', 'rilumi', '#5d3dff'],
  ['blink', 'robin', '#7c9408'],
  ['bay', null, '#0e9f8a'],
]

function loadInitialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'uk' || q === 'en') return q
    const saved = localStorage.getItem('myd_lang')
    if (saved === 'uk' || saved === 'en') return saved
  } catch {
    // ignore storage access issues
  }
  return navigator.language.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

/* ============================================================================
   WebGL 2 Curved Lens Surface + Gaussian Edge Blur (ported from itshife.com)
   ============================================================================ */
type LensSurface = {
  draw: (state: {
    top: number
    width: number
    height: number
    mediaBox: [number, number, number, number]
    captionBox: [number, number, number, number]
    topEdge: number
    bottomEdge: number
    viewport: number
    bounds: { x: number; y: number; width: number; height: number }
    langKey: string
  }) => boolean
  invalidate: () => void
  destroy: () => void
}

function createCaseSurface(
  item: HTMLElement,
  media: HTMLElement,
  notify: () => void,
  onFail: () => void,
): LensSurface | null {
  const source = media.querySelector('img')
  const cap = item.querySelector('.cap') as HTMLElement | null
  if (!source || !cap) return null

  const vertex = `#version 300 es
layout(location = 0) in vec2 position;
uniform vec4 bounds;
out vec2 point;
out vec2 uv;
void main() {
  uv = position * .5 + .5;
  point = bounds.xy + vec2(uv.x, 1. - uv.y) * bounds.zw;
  gl_Position = vec4(position, 0., 1.);
}`

  const fragment = `#version 300 es
precision highp float;
uniform sampler2D picture;
uniform sampler2D caption;
uniform vec2 size;
uniform vec4 mediaRect;
uniform vec4 captionRect;
uniform vec4 crop;
uniform float ratio;
uniform float topEdge;
uniform float bottomEdge;
uniform float radius;
uniform float aa;
in vec2 point;
out vec4 color;
vec2 surface(vec2 p, float direction) {
  float v = direction < 0. ? 1. - p.y : p.y;
  float t = clamp(v, 0., 1.);
  float profile = .2 + .8 * t * t;
  float pivot = ratio * .5;
  float x = pivot + (p.x - pivot) / (1. + .18 * profile);
  return vec2(x, p.y);
}
vec2 sourcePoint(vec2 p) {
  p = mix(p, surface(p, 1.), bottomEdge);
  return mix(p, surface(p, -1.), topEdge);
}
float rounded(vec2 p, vec2 box, float r, float feather) {
  vec2 q = abs(p - box * .5) - (box * .5 - vec2(r));
  float d = min(max(q.x, q.y), 0.) + length(max(q, vec2(0.))) - r;
  return 1. - smoothstep(-feather, feather, d);
}
void main() {
  vec2 source = sourcePoint(point) * size;
  vec2 m = (source - mediaRect.xy) / mediaRect.zw;
  vec4 image = texture(picture, crop.xy + m * crop.zw);
  image *= rounded(source - mediaRect.xy, mediaRect.zw, radius, aa);
  vec2 c = (source - captionRect.xy) / captionRect.zw;
  vec4 text = texture(caption, c);
  text *= step(0., c.x) * step(c.x, 1.) * step(0., c.y) * step(c.y, 1.);
  color = text + image * (1. - text.a);
}`

  const blurLimit = 155
  const blurFragment = `#version 300 es
precision highp float;
uniform sampler2D surfaceFrame;
uniform vec2 axis;
uniform vec4 screen;
in vec2 uv;
out vec4 color;
void main() {
  float y = screen.x + (1. - uv.y) * screen.y;
  float band = min(${blurLimit}.0, screen.z * .18);
  float edge = 1. - smoothstep(0., band, min(y, screen.z - y));
  float sigma = 3.8 * min(screen.w, 2.) * edge;
  color = texture(surfaceFrame, uv);
  if (sigma < .35) return;
  float falloff = .5 / (sigma * sigma);
  float total = 1.;
  for (int i = 1; i <= 21; i += 2) {
    float a = exp(-float(i * i) * falloff);
    float b = exp(-float((i + 1) * (i + 1)) * falloff);
    float weight = a + b;
    if (weight < .0006) break;
    vec2 offset = axis * (float(i) + b / weight);
    color += weight * (texture(surfaceFrame, uv + offset) + texture(surfaceFrame, uv - offset));
    total += 2. * weight;
  }
  color /= total;
}`

  function captionTexture(capNode: HTMLElement, dpr: number) {
    const box = capNode.getBoundingClientRect()
    const cv = document.createElement('canvas')
    cv.width = Math.max(1, Math.ceil(box.width * dpr))
    cv.height = Math.max(1, Math.ceil(box.height * dpr))
    const ctx = cv.getContext('2d')
    if (!ctx) throw new Error('no 2d ctx')
    ctx.scale(dpr, dpr)
    ctx.textBaseline = 'alphabetic'
    const walker = document.createTreeWalker(capNode, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.parentElement?.closest('.actions')
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    })
    const Seg =
      typeof Intl !== 'undefined' && 'Segmenter' in Intl ? Intl.Segmenter : null
    const seg = Seg
      ? new Seg(document.documentElement.lang || 'uk', { granularity: 'grapheme' })
      : null

    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const txt = node.textContent || ''
      if (!txt.trim() || !node.parentElement) continue
      const st = getComputedStyle(node.parentElement)
      ctx.font = st.font || `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
      ctx.fillStyle = st.color
      const tf = st.textTransform
      const shape = (s: string) =>
        tf === 'uppercase' ? s.toUpperCase() : tf === 'lowercase' ? s.toLowerCase() : s
      const ascent =
        ctx.measureText('Mg').fontBoundingBoxAscent || parseFloat(st.fontSize) * 0.8
      const parts = seg
        ? [...seg.segment(txt)]
        : [...txt].map((ch, index) => ({ segment: ch, index }))
      for (const p of parts) {
        if (!p.segment.trim()) continue
        const range = document.createRange()
        range.setStart(node, p.index)
        range.setEnd(node, p.index + p.segment.length)
        const r = range.getBoundingClientRect()
        ctx.fillText(shape(p.segment), r.left - box.left, r.top - box.top + ascent)
      }
    }
    return cv
  }

  function cropFor(sw: number, sh: number, bw: number, bh: number) {
    const aspect = sw / sh
    const box = bw / bh
    const w = Math.min(1, box / aspect)
    const h = Math.min(1, aspect / box)
    return [(1 - w) * 0.5, 0, w, h]
  }

  const canvas = document.createElement('canvas')
  canvas.className = 'case-surface-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: true,
  })
  if (!gl) return null

  let destroyed = false
  let dirty = true
  let key = ''
  let lastSrc = ''
  let program: WebGLProgram
  let blurProgram: WebGLProgram
  let buffer: WebGLBuffer | null = null
  let image: WebGLTexture | null = null
  let text: WebGLTexture | null = null
  let targets: {
    w: number
    h: number
    ok: boolean
    passes: { tex: WebGLTexture; fb: WebGLFramebuffer }[]
  } | null = null

  const compile = (type: number, code: string) => {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, code)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh)
      throw new Error('shader compile')
    }
    return sh
  }
  const link = (fsCode: string) => {
    const vs = compile(gl.VERTEX_SHADER, vertex)
    const fs = compile(gl.FRAGMENT_SHADER, fsCode)
    const pr = gl.createProgram()!
    gl.attachShader(pr, vs)
    gl.attachShader(pr, fs)
    gl.linkProgram(pr)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link')
    return pr
  }

  try {
    program = link(fragment)
    blurProgram = link(blurFragment)
    gl.useProgram(program)
    buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    )
    const loc = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    const mkTex = (unit: number) => {
      const t = gl.createTexture()!
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      return t
    }
    image = mkTex(0)
    text = mkTex(1)
  } catch {
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return null
  }

  const uni: Record<string, WebGLUniformLocation | null> = {}
  const at = (n: string) => (uni[n] ??= gl.getUniformLocation(program, n))
  const upload = (
    unit: number,
    tex: WebGLTexture,
    data: HTMLImageElement | HTMLCanvasElement,
  ) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, data)
    gl.generateMipmap(gl.TEXTURE_2D)
  }
  const bIn = gl.getUniformLocation(blurProgram, 'surfaceFrame')
  const bAx = gl.getUniformLocation(blurProgram, 'axis')
  const bSc = gl.getUniformLocation(blurProgram, 'screen')

  const freeTargets = () => {
    for (const p of targets?.passes || []) {
      gl.deleteFramebuffer(p.fb)
      gl.deleteTexture(p.tex)
    }
    targets = null
  }

  const ensureTargets = (w: number, h: number) => {
    if (targets?.w === w && targets?.h === h) return targets.ok
    freeTargets()
    targets = { w, h, ok: false, passes: [] }
    gl.activeTexture(gl.TEXTURE0 + 2)
    for (let i = 0; i < 2; i++) {
      const tex = gl.createTexture()!
      const fb = gl.createFramebuffer()!
      targets.passes.push({ tex, fb })
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        tex,
        0,
      )
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        freeTargets()
        targets = { w, h, ok: false, passes: [] }
        return false
      }
    }
    targets.ok = true
    return true
  }

  const wake = () => {
    dirty = true
    if (!destroyed) notify()
  }
  source.addEventListener('load', wake)
  item.appendChild(canvas)

  return {
    draw(st) {
      if (destroyed || gl.isContextLost() || !source.complete || !source.naturalWidth)
        return false
      try {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const { width, height, mediaBox, captionBox, bounds, langKey } = st
        const cw = Math.ceil(bounds.width * dpr)
        const ch = Math.ceil(bounds.height * dpr)
        gl.useProgram(program)
        const nextKey = [
          width,
          height,
          dpr,
          ...mediaBox,
          ...captionBox,
          langKey,
        ].join(':')
        if (key !== nextKey) {
          canvas.width = cw
          canvas.height = ch
          gl.viewport(0, 0, cw, ch)
          upload(1, text!, captionTexture(cap, dpr))
          key = nextKey
          gl.uniform2fv(at('size'), [width, height])
          gl.uniform4fv(at('mediaRect'), mediaBox)
          gl.uniform4fv(at('captionRect'), captionBox)
          gl.uniform4fv(at('bounds'), [
            bounds.x / width,
            bounds.y / height,
            bounds.width / width,
            bounds.height / height,
          ])
          gl.uniform1f(at('ratio'), mediaBox[2] / width)
          gl.uniform1f(
            at('radius'),
            parseFloat(getComputedStyle(media).borderTopLeftRadius) || 24,
          )
          gl.uniform1f(at('aa'), 0.75 / dpr)
          gl.uniform1i(at('picture'), 0)
          gl.uniform1i(at('caption'), 1)
        }
        if (dirty || lastSrc !== source.src) {
          upload(0, image!, source)
          lastSrc = source.src
          dirty = false
        }
        gl.uniform4fv(
          at('crop'),
          cropFor(source.naturalWidth, source.naturalHeight, mediaBox[2], mediaBox[3]),
        )
        gl.uniform1f(at('topEdge'), st.topEdge)
        gl.uniform1f(at('bottomEdge'), st.bottomEdge)

        const top = st.top + bounds.y
        const band = Math.min(blurLimit, st.viewport * 0.18)
        const useBlur =
          (top < band || top + bounds.height > st.viewport - band) &&
          ensureTargets(cw, ch)
        gl.bindFramebuffer(gl.FRAMEBUFFER, useBlur ? targets!.passes[0].fb : null)
        gl.viewport(0, 0, cw, ch)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

        if (useBlur && targets) {
          gl.useProgram(blurProgram)
          gl.uniform4f(bSc, top, bounds.height, st.viewport, dpr)
          gl.uniform1i(bIn, 2)
          gl.activeTexture(gl.TEXTURE0 + 2)
          gl.bindFramebuffer(gl.FRAMEBUFFER, targets.passes[1].fb)
          gl.bindTexture(gl.TEXTURE_2D, targets.passes[0].tex)
          gl.uniform2f(bAx, 1 / cw, 0)
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
          gl.bindFramebuffer(gl.FRAMEBUFFER, null)
          gl.bindTexture(gl.TEXTURE_2D, targets.passes[1].tex)
          gl.uniform2f(bAx, 0, 1 / ch)
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        }
        return true
      } catch {
        onFail()
        return false
      }
    },
    invalidate() {
      key = ''
    },
    destroy() {
      destroyed = true
      source.removeEventListener('load', wake)
      canvas.remove()
      freeTargets()
      gl.deleteProgram(blurProgram)
      gl.deleteProgram(program)
      if (image) gl.deleteTexture(image)
      if (text) gl.deleteTexture(text)
      if (buffer) gl.deleteBuffer(buffer)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

/* ============================================================================
   Interactive Pixel Pile Component
   ============================================================================ */
function PixelPile({ hint }: { hint: string }) {
  const hostRef = useRef<HTMLButtonElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    const cv = canvasRef.current
    const ctx = cv?.getContext('2d')
    if (!host || !cv || !ctx) return

    const palette = ['#EBFF09', '#f5f5f0', '#3a3d2e']
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0
    let h = 0
    let size = 6
    let cols = 0
    let heights: number[] = []
    let falling: { col: number; y: number; vy: number; color: string }[] = []
    let visible = false
    let raf = 0

    const seed = () => {
      const r = host.getBoundingClientRect()
      if (!r.width || !r.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.round(r.width)
      h = Math.round(r.height)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      size = Math.max(5, Math.min(7, Math.round(w / 190)))
      cols = Math.max(10, Math.floor(w / size))
      heights = Array.from({ length: cols }, (_, i) => {
        const x = i / cols
        const m1 = Math.pow(Math.max(0, 1 - Math.abs((x - 0.19) / 0.15)), 1.4) * 7
        const m2 = Math.pow(Math.max(0, 1 - Math.abs((x - 0.55) / 0.18)), 1.4) * 10
        const m3 = Math.pow(Math.max(0, 1 - Math.abs((x - 0.84) / 0.13)), 1.4) * 6
        return Math.max(1, Math.round(1 + Math.max(m1, m2, m3) + (Math.sin(i * 1.7) + 1)))
      })
    }

    const draw = () => {
      raf = 0
      if (!w || !h) seed()
      ctx.clearRect(0, 0, w, h)
      for (let c = 0; c < cols; c++) {
        const stack = heights[c]
        for (let r = 0; r < stack; r++) {
          const tone = (c * 73 + r * 19) % 11
          ctx.fillStyle = palette[tone < 5 ? 0 : tone < 9 ? 1 : 2]
          ctx.globalAlpha = r === stack - 1 ? 0.95 : 0.55 + (tone % 4) * 0.1
          ctx.fillRect(c * size, h - (r + 1) * size, size - 1, size - 1)
        }
      }
      ctx.globalAlpha = 1
      const next: typeof falling = []
      for (const p of falling) {
        p.vy += 0.28
        p.y += p.vy
        const floorY = h - (heights[p.col] + 1) * size
        if (p.y >= floorY) {
          let target = p.col
          if (target > 0 && heights[target - 1] + 1 < heights[target]) target--
          else if (target < cols - 1 && heights[target + 1] + 1 < heights[target])
            target++
          heights[target] = Math.min(Math.floor(h / size) - 2, heights[target] + 1)
        } else {
          ctx.fillStyle = p.color
          ctx.fillRect(p.col * size, p.y, size - 1, size - 1)
          next.push(p)
        }
      }
      falling = next
      if (visible && !reduced.matches && Math.random() < 0.08) {
        spawnAt(Math.random() * w, size, 1)
      }
      if (falling.length || (visible && !reduced.matches)) {
        raf = requestAnimationFrame(draw)
      }
    }

    function spawnAt(px: number, py: number, burst = 4) {
      for (let i = 0; i < burst; i++) {
        const col = Math.max(
          0,
          Math.min(cols - 1, Math.floor((px + (Math.random() - 0.5) * 28) / size)),
        )
        falling.push({
          col,
          y: Math.max(size, py + (Math.random() - 0.5) * 14),
          vy: 1.2 + Math.random() * 2.2,
          color: palette[Math.random() < 0.58 ? 0 : Math.random() < 0.75 ? 1 : 2],
        })
      }
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const onDown = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      spawnAt(e.clientX - r.left, e.clientY - r.top, 7)
    }
    const onMove = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType === 'touch') return
      if (Math.random() < 0.42) {
        const r = host.getBoundingClientRect()
        spawnAt(e.clientX - r.left, e.clientY - r.top, 2)
      }
    }
    const onResize = () => {
      seed()
      if (!raf) raf = requestAnimationFrame(draw)
    }

    host.addEventListener('pointerdown', onDown)
    host.addEventListener('pointermove', onMove)
    window.addEventListener('resize', onResize, { passive: true })

    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting
      if (visible && !raf) {
        seed()
        raf = requestAnimationFrame(draw)
      }
    })
    io.observe(host)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      io.disconnect()
    }
  }, [])

  return (
    <div className="pixel-stage-wrap pad">
      <button
        type="button"
        className="pixel-stage"
        ref={hostRef}
        aria-label="Drop pixels"
      >
        <span className="pixel-hint">{hint}</span>
        <canvas ref={canvasRef} aria-hidden="true" />
      </button>
    </div>
  )
}

/* ============================================================================
   Main Portfolio App
   ============================================================================ */
export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang)
  const [cat, setCat] = useState<FilterCat>('all')
  const [view, setView] = useState<ViewMode>('featured')
  const [lensOff, setLensOff] = useState(false)
  const [slideIdx, setSlideIdx] = useState(0)
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [islandVisible, setIslandVisible] = useState(false)
  const [islandOpen, setIslandOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [clock, setClock] = useState('')
  const [heroAnimKey, setHeroAnimKey] = useState(0)

  const gridRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const deviceRef = useRef<HTMLDivElement | null>(null)
  const islandRef = useRef<HTMLDivElement | null>(null)
  const cursorRef = useRef<HTMLDivElement | null>(null)

  const t = getDict(lang)

  const visibleProjects = useMemo(
    () => (cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)),
    [cat],
  )

  const activeSlide = useMemo(() => {
    const [mainId, sideId, ink] = HERO_SLIDES[slideIdx % HERO_SLIDES.length]
    const mainProj = PROJECTS.find((p) => p.id === mainId) || PROJECTS[0]
    const sideProj = sideId ? PROJECTS.find((p) => p.id === sideId) || null : null
    return { mainProj, sideProj, ink }
  }, [slideIdx])

  const switchLang = (next: Lang) => {
    if (next === lang) return
    setLang(next)
    setHeroAnimKey((k) => k + 1)
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.docTitle
    try {
      localStorage.setItem('myd_lang', lang)
    } catch {
      // ignore
    }
  }, [lang, t.docTitle])

  // Live clock for Dynamic Island
  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString(lang === 'uk' ? 'uk-UA' : 'en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      )
    }
    tick()
    const id = window.setInterval(tick, 15000)
    return () => window.clearInterval(id)
  }, [lang])

  // Close Dynamic Island on outside click & Escape for modal
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (islandRef.current && !islandRef.current.contains(e.target as Node)) {
        setIslandOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProject(null)
        setIslandOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modalProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [modalProject])

  // Smooth inertial wheel scroll (itshife.com feel)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let targetY = window.scrollY
    let currentY = window.scrollY
    let raf = 0
    let active = false

    const stop = () => {
      active = false
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      targetY = currentY = window.scrollY
    }

    const step = () => {
      raf = 0
      if (!active || reduced.matches || document.body.style.overflow === 'hidden') {
        stop()
        return
      }
      const diff = targetY - currentY
      if (Math.abs(diff) < 0.45) {
        window.scrollTo(0, targetY)
        stop()
        return
      }
      currentY += diff * 0.115
      window.scrollTo(0, currentY)
      raf = requestAnimationFrame(step)
    }

    const onWheel = (e: WheelEvent) => {
      if (
        reduced.matches ||
        !fine.matches ||
        document.body.style.overflow === 'hidden' ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
      e.preventDefault()
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      if (!active) targetY = currentY = window.scrollY
      targetY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY * 1.05))
      active = true
      if (!raf) raf = requestAnimationFrame(step)
    }

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href') || ''
      if (id.length < 2) return
      const dest = document.querySelector(id)
      if (!dest) return
      e.preventDefault()
      stop()
      const destY = Math.max(
        0,
        dest.getBoundingClientRect().top +
          window.scrollY -
          (id === '#top-anchor' ? 0 : 32),
      )
      if (reduced.matches) {
        window.scrollTo(0, destY)
        return
      }
      targetY = destY
      currentY = window.scrollY
      active = true
      if (!raf) raf = requestAnimationFrame(step)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', stop, { passive: true })
    document.addEventListener('click', onAnchor)
    return () => {
      stop()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', stop)
      document.removeEventListener('click', onAnchor)
    }
  }, [])

  // WebGL 2 Curved Lens + Floating Cursor + Progress Rail + Dynamic Island Visibility
  useEffect(() => {
    const grid = gridRef.current
    const progress = progressRef.current
    const cursor = cursorRef.current
    if (!grid || !progress || !cursor) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sideGutter = 0.22
    const verticalGutter = 0.18

    type ManagedCard = {
      item: HTMLElement
      media: HTMLElement
      cap: HTMLElement
      hit: HTMLSpanElement
      surface: LensSurface | null
      failed: boolean
    }

    const cards: ManagedCard[] = []
    grid.querySelectorAll<HTMLElement>(':scope > .item').forEach((item) => {
      const media = item.querySelector<HTMLElement>('.media')
      const cap = item.querySelector<HTMLElement>('.cap')
      if (!media || !cap) return
      const hit = document.createElement('span')
      hit.className = 'case-hit-area'
      hit.setAttribute('aria-hidden', 'true')
      hit.style.display = 'none'
      item.appendChild(hit)
      cards.push({ item, media, cap, hit, surface: null, failed: false })
    })

    let lensFrame = 0
    let ptrX = 0
    let ptrY = 0
    let ptrKnown = false
    let hovered: HTMLElement | null = null
    let curFrame = 0
    let curTime = 0
    let lblX: number | null = null
    let lblY: number | null = null

    const layoutTop = (n: HTMLElement | null) => {
      let top = 0
      for (let cur = n; cur; cur = cur.offsetParent as HTMLElement | null)
        top += cur.offsetTop
      return top
    }
    const layoutLeft = (n: HTMLElement | null) => {
      let left = 0
      for (let cur = n; cur; cur = cur.offsetParent as HTMLElement | null)
        left += cur.offsetLeft
      return left
    }
    const localBox = (
      n: HTMLElement,
      p: HTMLElement,
    ): [number, number, number, number] => [
      layoutLeft(n) - layoutLeft(p),
      layoutTop(n) - layoutTop(p),
      n.offsetWidth,
      n.offsetHeight,
    ]
    const lensState = (top: number, height: number, viewport: number) => {
      const band = Math.min(height * 0.35, viewport * 0.2)
      const travel = Math.max(1, height * 0.65 + band)
      const above = Math.max(0, (band - top) / travel)
      const below = Math.max(0, (top + height - viewport + band) / travel)
      const ease = (v: number) => {
        const x = Math.min(1, v)
        return x * x * (3 - 2 * x)
      }
      const topEdge = ease(above)
      const bottomEdge = ease(below)
      return { edge: Math.max(topEdge, bottomEdge), topEdge, bottomEdge }
    }

    const resetCard = (c: ManagedCard) => {
      c.item.classList.remove('case-gpu-active')
      c.hit.style.display = 'none'
    }
    const releaseCard = (c: ManagedCard) => {
      resetCard(c)
      if (c.surface) {
        c.surface.destroy()
        c.surface = null
      }
    }

    const hideCursor = () => {
      hovered = null
      cursor.classList.remove('is-visible')
      if (curFrame) cancelAnimationFrame(curFrame)
      curFrame = curTime = 0
      lblX = lblY = null
    }

    const followCursor = (now: number) => {
      curFrame = 0
      if (!hovered) return
      const x = Math.max(8, Math.min(ptrX + 22, window.innerWidth - cursor.offsetWidth - 8))
      const y = Math.max(8, Math.min(ptrY + 18, window.innerHeight - cursor.offsetHeight - 8))
      const dt = curTime && now ? Math.max(1, Math.min(64, now - curTime)) : 16.6
      const blend = reduced.matches ? 1 : 1 - Math.exp(-dt / 95)
      if (lblX === null || lblY === null) {
        lblX = x
        lblY = y
      } else {
        lblX += (x - lblX) * blend
        lblY += (y - lblY) * blend
      }
      curTime = now || 0
      cursor.style.transform = `translate3d(${lblX}px,${lblY}px,0)`
      if (Math.abs(x - lblX) + Math.abs(y - lblY) > 0.1) {
        curFrame = requestAnimationFrame(followCursor)
      } else {
        curTime = 0
      }
    }

    const updateHover = () => {
      if (
        !ptrKnown ||
        !fine.matches ||
        document.body.style.overflow === 'hidden' ||
        document.hidden ||
        ptrX < 0 ||
        ptrY < 0 ||
        ptrX >= window.innerWidth ||
        ptrY >= window.innerHeight
      ) {
        hideCursor()
        return
      }
      const el = document.elementFromPoint(ptrX, ptrY)
      if (!el || el.closest('.actions, header, .island-bar, .modal-backdrop')) {
        hideCursor()
        return
      }
      const item = el.closest('.item') as HTMLElement | null
      if (!item || !grid.contains(item)) {
        hideCursor()
        return
      }
      hovered = item
      if (lblX === null) followCursor(0)
      else if (!curFrame) curFrame = requestAnimationFrame(followCursor)
      cursor.classList.add('is-visible')
    }

    const updateChrome = () => {
      const bounds = grid.getBoundingClientRect()
      const mid = window.innerHeight / 2
      const reached = bounds.height > 0 && bounds.top <= mid
      const inside = reached && bounds.bottom >= mid
      const frac = Math.max(0, Math.min(1, (mid - bounds.top) / Math.max(1, bounds.height)))
      progress.classList.toggle('show', inside)
      progress.style.setProperty('--home-scroll-progress', frac.toFixed(5))
      progress.setAttribute('aria-valuenow', String(Math.round(frac * 100)))

      const pastHero = window.scrollY > window.innerHeight * 0.62
      setIslandVisible(pastHero)
      if (!pastHero) setIslandOpen(false)
      setShowTop(window.scrollY > window.innerHeight * 1.1)
    }

    const schedule = () => {
      if (!lensFrame) lensFrame = requestAnimationFrame(render)
    }

    const render = () => {
      lensFrame = 0
      updateChrome()
      const featured = view === 'featured' && !lensOff && !reduced.matches
      if (!featured) {
        cards.forEach(releaseCard)
        updateHover()
        return
      }
      const mobile = window.innerWidth <= 760
      const measured = cards.map((c) => ({
        c,
        rect: {
          top: layoutTop(c.item) - window.scrollY,
          width: c.item.offsetWidth,
          height: c.item.offsetHeight,
          mediaBox: localBox(c.media, c.item),
          captionBox: localBox(c.cap, c.item),
        },
      }))

      measured.forEach((m) => {
        const margin = Math.max(120, m.rect.height * verticalGutter + 36)
        const retain =
          !document.hidden &&
          m.rect.top < window.innerHeight + margin &&
          m.rect.top + m.rect.height > -margin
        if (!retain) {
          releaseCard(m.c)
          m.c.failed = false
        }
        ;(m as typeof m & { retain: boolean }).retain = retain
      })

      measured.forEach((m) => {
        const retain = (m as typeof m & { retain?: boolean }).retain
        const { c, rect } = m
        if (!retain || !rect.width || !rect.height) return
        const st = lensState(rect.top, rect.height, window.innerHeight)
        const active =
          (mobile || st.edge > 0.0002) &&
          rect.top < window.innerHeight + 100 &&
          rect.top + rect.height > -100
        if (!active) {
          resetCard(c)
          return
        }
        if (!c.surface && !c.failed) {
          c.surface = createCaseSurface(c.item, c.media, schedule, () => {
            c.failed = true
            releaseCard(c)
          })
          if (!c.surface) c.failed = true
        }
        if (!c.surface) {
          resetCard(c)
          return
        }
        const bounds = {
          x: -rect.width * sideGutter,
          y: -rect.height * verticalGutter,
          width: rect.width * (1 + 2 * sideGutter),
          height: rect.height * (1 + 2 * verticalGutter),
        }
        if (
          !c.surface.draw({
            ...rect,
            ...st,
            viewport: window.innerHeight,
            bounds,
            langKey: lang,
          })
        ) {
          resetCard(c)
          return
        }
        c.item.classList.add('case-gpu-active')
        c.hit.style.display = 'block'
      })
      updateHover()
    }

    const invalidate = () => {
      cards.forEach((c) => c.surface?.invalidate())
      schedule()
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType === 'touch') {
        ptrKnown = false
        hideCursor()
        return
      }
      ptrKnown = true
      ptrX = e.clientX
      ptrY = e.clientY
      updateHover()
    }
    const onPointerLeave = () => {
      ptrKnown = false
      hideCursor()
    }

    document.addEventListener('pointermove', onPointerMove, {
      passive: true,
      capture: true,
    })
    document.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', invalidate, { passive: true })
    document.fonts?.ready.then(invalidate)
    schedule()

    return () => {
      if (lensFrame) cancelAnimationFrame(lensFrame)
      hideCursor()
      cards.forEach((c) => {
        releaseCard(c)
        c.hit.remove()
      })
      document.removeEventListener('pointermove', onPointerMove, true)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', invalidate)
    }
  }, [lang, cat, view, lensOff])

  const stepSlide = (delta: number) => {
    setSlideIdx((n) => (n + delta + HERO_SLIDES.length) % HERO_SLIDES.length)
    if (
      deviceRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      deviceRef.current.animate(
        [
          { opacity: 0.38, filter: 'blur(16px)', scale: '0.88' },
          { opacity: 1, filter: 'blur(0px)', scale: '1' },
        ],
        { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' },
      )
    }
  }

  return (
    <>
      {/* Floating Cursor Pill */}
      <div className="case-project-cursor" ref={cursorRef} aria-hidden="true">
        <span className="case-project-cursor-label">{t.cursorView}</span>
      </div>

      {/* Top Dynamic Island Curtain */}
      <div className="island-bar">
        <div
          ref={islandRef}
          className={`home-curtain ${islandVisible ? 'show' : ''} ${islandOpen ? 'is-open' : ''}`}
        >
          <button
            type="button"
            className="curtain-tab"
            onClick={() => setIslandOpen(true)}
            aria-expanded={islandOpen}
          >
            <i />
            <span>{t.menu}</span>
          </button>
          <nav className="home-curtain-nav" aria-label="Quick menu">
            <div className="home-curtain-links">
              <span className="home-curtain-brand">MYDANCHIK</span>
              <a href="#works" onClick={() => setIslandOpen(false)}>
                {t.navWorks}
              </a>
              <a href="#services" onClick={() => setIslandOpen(false)}>
                {t.navServices}
              </a>
              <a href="#faq" onClick={() => setIslandOpen(false)}>
                FAQ
              </a>
              <div className="home-curtain-utilities">
                <div className="lang-switch light" role="group" aria-label="Language">
                  {LANGS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={lang === l.id}
                      onClick={() => switchLang(l.id)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="home-curtain-icon home-curtain-optimize"
                  aria-pressed={lensOff}
                  title="Toggle WebGL lens"
                  onClick={() => setLensOff((v) => !v)}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  >
                    <path d="M4.2 18a9 9 0 1 1 15.6 0ZM12 15l3.5-4.5M7 12h.01M12 8h.01M17 12h.01" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="home-curtain-icon"
                  aria-label="Back to top"
                  onClick={() => {
                    setIslandOpen(false)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="home-curtain-identity">
              <time className="home-curtain-clock">{clock}</time>
              <span className="home-curtain-specialty">{t.specialty}</span>
              <span className="home-curtain-status">{t.openStatus}</span>
            </div>
            <div className="home-curtain-actions">
              <a
                className="home-curtain-request"
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m21 3-7 18-4-7-7-4L21 3ZM10 14 21 3" />
                </svg>
                <span>{t.writeTg}</span>
              </a>
              <button
                type="button"
                className="home-curtain-close"
                onClick={() => setIslandOpen(false)}
              >
                {t.closeMenu}
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Top Header with UK / EN Switcher */}
      <header className={`topbar ${islandVisible ? 'is-hidden' : ''}`}>
        <a className="who" href="#top-anchor">
          <i />
          <span>MYDANCHIK</span>
        </a>
        <nav className="topnav" aria-label="Primary">
          <a href="#works">{t.navWorks}</a>
          <a href="#services">{t.navServices}</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">{t.navContact}</a>
          <div className="lang-switch" role="group" aria-label="Language switch">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={lang === l.id}
                onClick={() => switchLang(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <a
            className="nav-cta"
            href="https://t.me/mydanchik_o"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.navCta}
          </a>
        </nav>
      </header>

      {/* Left-edge Case Scroll Progress Rail */}
      <div
        className="home-progress"
        ref={progressRef}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <span className="home-progress-thumb" />
      </div>

      <div id="top-anchor" />

      <main>
        {/* Hero Section */}
        <section className="home-hero pad">
          <div className="hero-copy">
            <h1 key={`h1-${heroAnimKey}`} className="motion-hero-reveal">
              {t.heroTitleBefore}
              <mark>{t.heroMark}</mark>.
              <br />
              {t.heroTitleAfter}
            </h1>
            <p key={`lead-${heroAnimKey}`} className="hero-lead motion-hero-reveal">
              {t.heroLead}
            </p>
            <div className="experience">
              <span>
                <b>5+</b> {t.expYears}
              </span>
              <span>
                <b>20+</b> {t.expProjects}
              </span>
            </div>
            <div className="hero-pills">
              <a href="#works" className="pill-scroll">
                {t.heroWorks}
              </a>
              <a
                href="https://t.me/mydanchik_o"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram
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
                className="pill-ghost"
              >
                Fiverr
              </a>
              <a
                href="https://freelancehunt.com/freelancer/mydanchik.html#portfolio-rozrobka-botiv"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-ghost"
              >
                Freelancehunt
              </a>
            </div>
            <svg className="sign" viewBox="0 0 189 56" aria-label="Misha" role="img">
              <path
                pathLength={1}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2 39 Q17 15 35 3 L16 44 Q43 8 53 5 L37 41 Q57 18 74 6 Q46 57 79 29 Q68 48 91 29 M82 21l2 -3 M102 25 Q91 24 90 30 Q102 40 84 41 Q105 34 119 6 Q125 -7 103 40 Q127 16 116 38 Q119 42 132 31 Q141 21 145 27 Q133 22 128 38 Q131 43 145 27 Q131 48 178 24 M17 54 Q83 42 186 42"
              />
            </svg>
          </div>

          <div
            className="stage"
            ref={stageRef}
            style={{ '--ink': activeSlide.ink } as React.CSSProperties}
            onPointerMove={(e) => {
              if (e.pointerType === 'touch' || !stageRef.current) return
              const r = stageRef.current.getBoundingClientRect()
              stageRef.current.style.setProperty(
                '--dx',
                ((e.clientX - r.left) / r.width - 0.5) * 22 + 'deg',
              )
              stageRef.current.style.setProperty(
                '--dy',
                (0.5 - (e.clientY - r.top) / r.height) * 16 + 'deg',
              )
            }}
            onPointerLeave={() => {
              stageRef.current?.style.removeProperty('--dx')
              stageRef.current?.style.removeProperty('--dy')
            }}
          >
            <button
              type="button"
              className="reel-badge"
              onClick={() => stepSlide(1)}
            >
              <i />
              <span>{t.showcaseBadge}</span>
            </button>
            <div className="device" ref={deviceRef}>
              <button
                type="button"
                className="screen"
                onClick={() => setModalProject(activeSlide.mainProj)}
              >
                <img
                  src={activeSlide.mainProj.preview}
                  alt={activeSlide.mainProj.title}
                />
              </button>
              {activeSlide.sideProj && (
                <img
                  className="mini"
                  src={activeSlide.sideProj.preview}
                  alt=""
                  style={{ pointerEvents: 'none' }}
                />
              )}
            </div>
            <div className="switch">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => stepSlide(-1)}
              >
                ‹
              </button>
              <span aria-live="polite">{activeSlide.mainProj.title}</span>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => stepSlide(1)}
              >
                ›
              </button>
            </div>
          </div>
        </section>

        {/* Tech Stack Marquee */}
        <section id="stack" aria-label="Tech Stack">
          <div className="track">
            <div className="tech">
              {STACK_ITEMS.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="tech" aria-hidden="true">
              {STACK_ITEMS.map((item) => (
                <span key={`dup-${item}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Works */}
        <section id="works" className="pad">
          <div className="works-head">
            <div className="works-title-wrap">
              <span className="kicker">{t.worksKicker}</span>
              <h2>{t.worksTitle}</h2>
            </div>
            <div className="works-controls">
              <div className="filters" role="group" aria-label="Categories">
                {(
                  [
                    ['all', t.catAll],
                    ['bots', t.catBots],
                    ['web', t.catWeb],
                    ['ext', t.catExt],
                    ['app', t.catApp],
                  ] as [FilterCat, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={cat === id}
                    onClick={() => setCat(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  aria-pressed={view === 'featured'}
                  onClick={() => setView('featured')}
                >
                  {t.viewLens}
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'grid'}
                  onClick={() => setView('grid')}
                >
                  {t.viewGrid}
                </button>
              </div>
            </div>
          </div>

          <div id="grid" ref={gridRef} data-view={view}>
            {visibleProjects.map((p) => {
              const tech = lang === 'en' ? p.techEn : p.techUk
              const desc = lang === 'en' ? p.descEn : p.descUk
              return (
                <article
                  key={p.id}
                  className="item"
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button')) return
                    setModalProject(p)
                  }}
                >
                  <div className="media">
                    <img src={p.preview} alt={p.title} />
                  </div>
                  <div className="cap">
                    <span className="cap-meta">{tech}</span>
                    <h3>{p.title}</h3>
                    <p>{desc}</p>
                    <div className="actions">
                      <button type="button" onClick={() => setModalProject(p)}>
                        {t.btnOverview}
                      </button>
                      {p.links.map((lnk) => {
                        const url = lnk.href.startsWith('/demos/')
                          ? lnk.href +
                            (lnk.href.includes('?') ? '&' : '?') +
                            `lang=${lang}`
                          : lnk.href
                        return (
                          <a
                            key={lnk.href}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Services Section */}
        <section className="home-services pad" id="services">
          <div className="sec-center">
            <span className="kicker">{t.servicesKicker}</span>
            <h2>{t.servicesTitle}</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-symbol symbol-bot" aria-hidden="true">
                <svg viewBox="0 0 100 100" focusable="false">
                  <path className="si-ground" d="M14 88h72" />
                  <ellipse className="si-shadow" cx="50" cy="88" rx="15" ry="3.2" />
                  <g className="si-drop">
                    <ellipse className="si-ball" cx="50" cy="0" rx="13" ry="13" />
                  </g>
                </svg>
              </span>
              <h3>{t.services[0].title}</h3>
              <p>{t.services[0].desc}</p>
            </article>
            <article className="service-card">
              <span className="service-symbol" aria-hidden="true">
                <svg viewBox="0 0 100 100" focusable="false">
                  <path className="si-axes" d="M10 12v78h82" />
                  <path className="si-curve" d="M16 82C52 82 48 18 86 18" />
                  <path className="si-handle" d="M16 82h28M86 18H58" />
                  <circle className="si-hdot" cx="44" cy="82" r="3.4" />
                  <circle className="si-hdot" cx="58" cy="18" r="3.4" />
                  <circle className="si-key" cx="16" cy="82" r="4.5" />
                  <circle className="si-key" cx="86" cy="18" r="4.5" />
                  <circle className="si-runner" cx="0" cy="0" r="6.5" />
                </svg>
              </span>
              <h3>{t.services[1].title}</h3>
              <p>{t.services[1].desc}</p>
            </article>
            <article className="service-card">
              <span className="service-symbol symbol-3d" aria-hidden="true">
                <svg viewBox="0 0 100 100" focusable="false">
                  <g className="si-cube">
                    <path d="M50 18 77 33.5V64.5L50 80 23 64.5V33.5Z" />
                    <path className="si-edges" d="M50 49 23 33.5M50 49 77 33.5M50 49V80" />
                  </g>
                  <g className="si-ring">
                    <ellipse className="si-orbit" cx="50" cy="49" rx="44" ry="13" />
                    <circle className="si-sat" cx="0" cy="0" r="5" />
                  </g>
                </svg>
              </span>
              <h3>{t.services[2].title}</h3>
              <p>{t.services[2].desc}</p>
            </article>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="home-faq pad" id="faq">
          <div className="faq-head">
            <span className="kicker">FAQ</span>
            <h2>{t.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {t.faqs.map((f, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={f.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    {f.q}
                  </button>
                  <div className="faq-a-wrap">
                    <div className="faq-a-inner">
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Interactive Pixel Pile Stage */}
        <PixelPile hint={t.pixelHint} />

        {/* Contact & Footer */}
        <section className="contact pad" id="contact">
          <div className="contact-cta">
            <span className="kicker">{t.contactKicker}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDesc}</p>
          </div>
          <a
            className="big-tg"
            href="https://t.me/mydanchik_o"
            target="_blank"
            rel="noopener noreferrer"
          >
            t.me/mydanchik_o ↗
          </a>
          <div className="social-links">
            <a
              href="https://github.com/mishashish"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://github.com/mishashish/mydanchik-portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.repoLink}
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
          <footer>
            <span>© 2026 MYDANCHIK</span>
            <span>{t.footerTag}</span>
          </footer>
        </section>
      </main>

      {/* Back to top */}
      <button
        id="top"
        type="button"
        className={showTop ? 'show' : ''}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      {/* Project Overview Modal */}
      {modalProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalProject(null)
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <h3 id="modal-title">{modalProject.title}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalProject(null)}
              >
                {t.modalClose}
              </button>
            </div>
            <img src={modalProject.preview} alt={modalProject.title} />
            <small>
              {lang === 'en' ? modalProject.techEn : modalProject.techUk}
            </small>
            <p>{lang === 'en' ? modalProject.descEn : modalProject.descUk}</p>
            <div className="actions">
              {modalProject.links.map((lnk) => {
                const url = lnk.href.startsWith('/demos/')
                  ? lnk.href +
                    (lnk.href.includes('?') ? '&' : '?') +
                    `lang=${lang}`
                  : lnk.href
                return (
                  <a
                    key={lnk.href}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {lang === 'en' ? lnk.labelEn : lnk.labelUk}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

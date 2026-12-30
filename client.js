/** Blupy — generated Client artifact. Edit src/client/*.js and run scripts/build-client.mjs. */
window.__ModuleLoader__.load({
  id: 'dsh-blupy',
  factory(require) {
    'use strict';
    const React = require('react');
    const h = React.createElement;
/* data.js */
const NS = 'blupy'
const STORAGE_KEY = 'dsh-blupy.wardrobe.v1'
const LEGACY_STORAGE_KEY = 'dsh-busy-deepy.wardrobe.v1'
const API_BASE = '/api/dsh-blupy'
// Lets a page that already had the previous development name open keep
// talking to an older Host half until DSH is restarted. Fresh installs only
// ever use API_BASE.
const LEGACY_API_BASE = '/api/dsh-busy-deepy'

const PALETTES = {
  cobalt: {
    body: '#4d6bfe', dark: '#2b46c9', light: '#8aa8ff', fin: '#6d8dff',
    belly: '#eaf4ff', bellyShade: '#b9d7ff', bellyLine: '#9dc4ff', blush: '#ff9ab9',
  },
  midnight: {
    body: '#263e9c', dark: '#142563', light: '#4965d9', fin: '#3654bd',
    belly: '#d9e8ff', bellyShade: '#a6c0f2', bellyLine: '#8daef0', blush: '#ee8fb5',
  },
  aurora: {
    body: '#16a9c7', dark: '#0b7899', light: '#6ee6f4', fin: '#34c6df',
    belly: '#eaffff', bellyShade: '#a9eaf3', bellyLine: '#8edcef', blush: '#ff9dbb',
  },
  violet: {
    body: '#805bff', dark: '#5735c6', light: '#c0a4ff', fin: '#a082ff',
    belly: '#f4edff', bellyShade: '#d3c2ff', bellyLine: '#bca7ff', blush: '#ff9acb',
  },
  coral: {
    body: '#ff708b', dark: '#c9446a', light: '#ffb0c2', fin: '#ff8fa7',
    belly: '#fff1f2', bellyShade: '#ffc8d2', bellyLine: '#ffb2c1', blush: '#ffcc56',
  },
  esmeralda: {
    body: '#23bd91', dark: '#0e8a72', light: '#81f1cf', fin: '#46d4ae',
    belly: '#effff8', bellyShade: '#afe9d8', bellyLine: '#93e0cb', blush: '#ff9fb2',
  },
  solar: {
    body: '#f5a623', dark: '#c7780c', light: '#ffd776', fin: '#ffbb45',
    belly: '#fff8e3', bellyShade: '#ffdd9c', bellyLine: '#ffd184', blush: '#ff8f7a',
  },
  gelo: {
    body: '#78c8ff', dark: '#4192d8', light: '#d2efff', fin: '#9edbff',
    belly: '#f5fbff', bellyShade: '#c0e1fa', bellyLine: '#a7d3f7', blush: '#ffadc7',
  },
}

const PALETTE_LIST = ['cobalt', 'midnight', 'aurora', 'violet', 'coral', 'esmeralda', 'solar', 'gelo']

const HAT_LIST = ['sailor', 'captain', 'wizard', 'crown', 'flower', 'nightcap', 'chef', 'space', 'bandana', 'graduation', 'beret', 'party', 'halo', 'headphones', 'bow']
const FACE_LIST = ['glasses', 'goggles', 'sunglasses', 'eyepatch', 'monocle', 'visor']
const BODY_LIST = ['cape', 'scarf', 'bowtie', 'mochila', 'wings', 'star', 'floatie', 'medal', 'pearl']

const PRESETS = [
  { id: 'cobalto', palette: 'cobalt', hat: 'none', face: 'none', body: 'none' },
  { id: 'marinheira', palette: 'cobalt', hat: 'sailor', face: 'none', body: 'none' },
  { id: 'capita', palette: 'midnight', hat: 'captain', face: 'none', body: 'bowtie' },
  { id: 'mergulhadora', palette: 'aurora', hat: 'none', face: 'goggles', body: 'mochila' },
  { id: 'estudiosa', palette: 'cobalt', hat: 'graduation', face: 'glasses', body: 'none' },
  { id: 'maga', palette: 'violet', hat: 'wizard', face: 'none', body: 'star' },
  { id: 'noturna', palette: 'midnight', hat: 'nightcap', face: 'none', body: 'scarf' },
  { id: 'astronauta', palette: 'gelo', hat: 'space', face: 'none', body: 'mochila' },
  { id: 'rainha', palette: 'aurora', hat: 'crown', face: 'none', body: 'cape' },
  { id: 'chef', palette: 'coral', hat: 'chef', face: 'none', body: 'bowtie' },
  { id: 'pirata', palette: 'midnight', hat: 'bandana', face: 'eyepatch', body: 'scarf' },
  { id: 'anjinha', palette: 'gelo', hat: 'halo', face: 'none', body: 'wings' },
  { id: 'programadora', palette: 'aurora', hat: 'headphones', face: 'visor', body: 'none' },
  { id: 'artista', palette: 'coral', hat: 'beret', face: 'none', body: 'bowtie' },
  { id: 'festeira', palette: 'violet', hat: 'party', face: 'sunglasses', body: 'star' },
  { id: 'heroina', palette: 'cobalt', hat: 'none', face: 'visor', body: 'cape' },
  { id: 'jardineira', palette: 'esmeralda', hat: 'flower', face: 'none', body: 'medal' },
  { id: 'praiana', palette: 'solar', hat: 'bow', face: 'sunglasses', body: 'floatie' },
  { id: 'inventora', palette: 'gelo', hat: 'beret', face: 'monocle', body: 'medal' },
  { id: 'estilosa', palette: 'coral', hat: 'bow', face: 'glasses', body: 'pearl' },
  { id: 'sonhadora', palette: 'violet', hat: 'nightcap', face: 'none', body: 'wings' },
  { id: 'aventureira', palette: 'esmeralda', hat: 'bandana', face: 'goggles', body: 'mochila' },
  { id: 'carnaval', palette: 'solar', hat: 'party', face: 'visor', body: 'cape' },
]

const WORK_ANIMS = [
  ['thinking', 'thinking'], ['reasoning', 'reasoning'], ['reply', 'reply'],
  ['command', 'command'], ['edit', 'edit'], ['read', 'read'], ['web', 'web'],
  ['computer', 'computer'], ['mail', 'mail'], ['schedule', 'schedule'],
  ['plan', 'plan'], ['agent', 'agent'], ['wait', 'wait'], ['tool', 'tool'],
  ['done', 'done'], ['error', 'error'], ['greet', 'greet'], ['arrive', 'arrive'],
]

// 29 small things to do while waiting. Durations are in ms.
const IDLES = [
  { id: 'bolhas', dur: 3600 },
  { id: 'espirro', dur: 3000 },
  { id: 'bocejo', dur: 3800 },
  { id: 'alongamento', dur: 3600 },
  { id: 'dancinha', dur: 4200 },
  { id: 'cantarola', dur: 3800 },
  { id: 'olha_lados', dur: 3400 },
  { id: 'piscadinha', dur: 2600 },
  { id: 'careta', dur: 3000 },
  { id: 'peixinho', dur: 4600 },
  { id: 'agua_viva', dur: 4200 },
  { id: 'arco_iris', dur: 4200 },
  { id: 'estrela', dur: 4200 },
  { id: 'esconde', dur: 3600 },
  { id: 'espreguica', dur: 4000 },
  { id: 'bolha_gigante', dur: 4200 },
  { id: 'coceira', dur: 3200 },
  { id: 'pulinhos', dur: 3000 },
  { id: 'pirueta', dur: 3600 },
  { id: 'soluco', dur: 3000 },
  { id: 'hipnose', dur: 3800 },
  { id: 'cochicho', dur: 3600 },
  { id: 'soninho', dur: 4200 },
  { id: 'montinho', dur: 3600 },
  { id: 'carinho', dur: 3600 },
  { id: 'arruma', dur: 3400 },
  { id: 'aceno', dur: 3400 },
  { id: 'escovar_dentes', dur: 4800 },
  { id: 'do_a_barrel_roll', dur: 5600 },
]

const DEFAULT_SETTINGS = {
  preset: 'cobalto',
  palette: 'cobalt',
  hat: 'none',
  face: 'none',
  body: 'none',
  placement: 'below',
  overlayAlign: 'right',
  language: 'auto',
  minimized: false,
  size: 'md',
  maxMinis: 5,
  idleRate: 'normal',
  napMinutes: 5,
  motion: 'auto',
  autoOutfit: false,
  enabled: {},
}

const SIZE_PX = { sm: 760, md: 980, lg: 1120 }
// The docked strip shares its row with DSH's statistics. A narrower, right-
// pinned stage keeps the mascot near the chat's right edge while leaving every
// reading on the left untouched and still fitting all artwork inside the pane.
const DOCK_SIZE_PX = { sm: 570, md: 620, lg: 670 }
const IDLE_EVERY = { frequent: 25_000, normal: 60_000, rare: 150_000 }
// Languages the user can force in Settings → Language. To add a new one:
// add its full dictionary to MESSAGES (i18n.js), add its code here, add its
// `language.<id>` label keys, and add locale/<id>.json for the plugin manager.
// See docs/TRANSLATIONS.md.
const SELECTABLE_LANGUAGES = ['pt', 'en']

// Overlay geometry, in CSS pixels, shared by the Client and the render tests.
// "Right" pins the mascot's body to the calm right-hand corner above the
// composer instead of centring the wide stage near the pane edge.
const OVERLAY_LAYOUT = {
  defaultBottomGap: 4,
  rightInsetRatio: 0.158,
  rightInsetMin: 190,
  rightInsetMax: 288,
  rightCenterRaise: 232,
  petCenterFromTop: 37,
  logicalHeight: 60,
  logicalWidth: 448,
}

function computeOverlayLayout(anchor, settings) {
  const vw = anchor.viewportW
  const vh = anchor.viewportH
  const sizeWidth = SIZE_PX[settings.size] || SIZE_PX.md
  const available = Math.max(320, anchor.width - 12)
  const width = Math.max(320, Math.min(sizeWidth, available, vw - 16))
  let left = anchor.left + 10
  let bottom = Math.max(8, vh - anchor.top + OVERLAY_LAYOUT.defaultBottomGap)
  const align = settings.overlayAlign
  if (align === 'right') {
    const inset = Math.max(OVERLAY_LAYOUT.rightInsetMin, Math.min(OVERLAY_LAYOUT.rightInsetMax, anchor.width * OVERLAY_LAYOUT.rightInsetRatio))
    const centerX = anchor.left + anchor.width - inset
    left = centerX - width / 2
    const stageHeight = width * OVERLAY_LAYOUT.logicalHeight / OVERLAY_LAYOUT.logicalWidth
    const petCenterFromBottom = stageHeight * (OVERLAY_LAYOUT.logicalHeight - OVERLAY_LAYOUT.petCenterFromTop) / OVERLAY_LAYOUT.logicalHeight
    const baseBottom = vh - anchor.top + OVERLAY_LAYOUT.defaultBottomGap
    const raise = Math.max(0, OVERLAY_LAYOUT.rightCenterRaise - OVERLAY_LAYOUT.defaultBottomGap - petCenterFromBottom)
    bottom = Math.max(8, baseBottom + raise)
  } else if (align === 'center') {
    left = anchor.left + (anchor.width - width) / 2
  }
  left = Math.max(8, Math.min(vw - width - 8, left))
  // The compact restore pill for right alignment sits where the mascot itself
  // sits, not at the overhanging right edge of the wide stage.
  const justify = align === 'left' ? 'flex-start' : 'center'
  return { left, bottom, width, justify }
}

const CATEGORY_PRIORITY = ['command', 'edit', 'reply', 'reasoning', 'web', 'computer', 'mail', 'plan', 'read', 'schedule', 'agent', 'wait', 'tool', 'thinking']
const TOOL_CATS = ['command', 'edit', 'read', 'web', 'computer', 'mail', 'schedule', 'plan', 'agent', 'wait', 'tool', 'present']

const C = {
  ink: '#071735',
  inkSoft: '#10265b',
  white: '#ffffff',
  eye: '#061431',
  tongue: '#ff7f9e',
  gold: '#ffd166',
  goldDark: '#d78a22',
  coral: '#ff6f7d',
  coralDark: '#c8405e',
  mint: '#64e6c2',
  aqua: '#7be8ff',
  cyan: '#43cfff',
  sky: '#a9e9ff',
  red: '#ff5f70',
  green: '#53e39d',
  leaf: '#22b985',
  leafDark: '#117a65',
  pink: '#ff9cc8',
  rose: '#ff6fa5',
  purple: '#8b63ff',
  purpleDark: '#5535b8',
  orange: '#ff9f43',
  orangeDark: '#cf6b17',
  yellow: '#ffe36e',
  brown: '#8a5631',
  brownDark: '#5b351d',
  gray: '#a9bad7',
  grayDark: '#50648c',
  navy: '#162c71',
  navyLight: '#2949a6',
  cloud: '#eef4ff',
  shadow: 'rgba(4, 12, 38, 0.32)',
  bubble: 'rgba(150, 226, 255, 0.72)',
  bubbleDark: 'rgba(48, 134, 214, 0.9)',
  glass: 'rgba(166, 232, 255, 0.26)',
}

/* art.js */
/* Pixel painter: every shape lands on integer canvas pixels, then CSS scales
 * the low-resolution canvas with nearest-neighbour filtering. */
function makePainter(ctx) {
  const g = {
    ctx,
    rect(x, y, w, h, color) {
      w = Math.round(w); h = Math.round(h)
      if (w <= 0 || h <= 0) return
      ctx.fillStyle = color
      ctx.fillRect(Math.round(x), Math.round(y), w, h)
    },
    ellipse(cx, cy, rx, ry, color) {
      if (rx <= 0 || ry <= 0) return
      ctx.fillStyle = color
      const x0 = Math.floor(cx - rx), x1 = Math.ceil(cx + rx)
      const y0 = Math.floor(cy - ry), y1 = Math.ceil(cy + ry)
      for (let py = y0; py <= y1; py++) {
        const dy = (py + 0.5 - cy) / ry
        if (Math.abs(dy) >= 1) continue
        const half = rx * Math.sqrt(1 - dy * dy)
        const a = Math.ceil(cx - half - 0.5)
        const b = Math.floor(cx + half - 0.5)
        if (b >= a) ctx.fillRect(a, py, b - a + 1, 1)
      }
    },
    rotEllipse(cx, cy, rx, ry, angle, color) {
      if (rx <= 0 || ry <= 0) return
      ctx.fillStyle = color
      const cos = Math.cos(angle), sin = Math.sin(angle)
      const bound = Math.max(rx, ry) + 1
      for (let py = Math.floor(cy - bound); py <= Math.ceil(cy + bound); py++) {
        for (let px = Math.floor(cx - bound); px <= Math.ceil(cx + bound); px++) {
          const dx = px + 0.5 - cx, dy = py + 0.5 - cy
          const u = dx * cos + dy * sin, v = -dx * sin + dy * cos
          if ((u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1) ctx.fillRect(px, py, 1, 1)
        }
      }
    },
    ring(cx, cy, rx, ry, thick, color, from = -Math.PI, to = Math.PI) {
      ctx.fillStyle = color
      const bound = Math.max(rx, ry) + thick + 1
      for (let py = Math.floor(cy - bound); py <= Math.ceil(cy + bound); py++) {
        for (let px = Math.floor(cx - bound); px <= Math.ceil(cx + bound); px++) {
          const dx = (px + 0.5 - cx) / rx, dy = (py + 0.5 - cy) / ry
          const d = Math.sqrt(dx * dx + dy * dy)
          const inner = 1 - thick / Math.min(rx, ry)
          if (d > 1 || d < inner) continue
          const angle = Math.atan2(dy, dx)
          if (angle >= from && angle <= to) ctx.fillRect(px, py, 1, 1)
        }
      }
    },
    polygon(points, color) {
      ctx.fillStyle = color
      let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity
      for (const [px, py] of points) {
        minX = Math.min(minX, px); maxX = Math.max(maxX, px)
        minY = Math.min(minY, py); maxY = Math.max(maxY, py)
      }
      for (let y = Math.floor(minY); y <= Math.ceil(maxY); y++) {
        const sy = y + 0.5
        const xs = []
        for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
          const [xi, yi] = points[i], [xj, yj] = points[j]
          if ((yi > sy) !== (yj > sy)) xs.push(xi + (sy - yi) * (xj - xi) / (yj - yi))
        }
        xs.sort((a, b) => a - b)
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const a = Math.ceil(xs[k] - 0.5), b = Math.floor(xs[k + 1] - 0.5)
          if (b >= a) ctx.fillRect(a, y, b - a + 1, 1)
        }
      }
    },
    line(x0, y0, x1, y1, color, thick = 1) {
      const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)
      for (let i = 0; i <= steps; i++) {
        const x = Math.round(x0 + (x1 - x0) * i / steps)
        const y = Math.round(y0 + (y1 - y0) * i / steps)
        this.rect(x, y, thick, thick, color)
      }
    },
    clear() { ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height) },
  }
  return g
}

/* Painter that rotates and uniformly scales every primitive around a pivot.
 * Rectangles and polygons are re-rasterised as crisp pixels rather than being
 * blurred by a canvas transform, which keeps Blupy's pixel-art edges sharp
 * during the full vertical barrel roll in the pirouette. */
function rotatedPainter(g, cx, cy, angle, scale = 1) {
  const c = Math.cos(angle), s = Math.sin(angle)
  const tp = (x, y) => [
    cx + ((x - cx) * c - (y - cy) * s) * scale,
    cy + ((x - cx) * s + (y - cy) * c) * scale,
  ]
  return {
    ctx: g.ctx,
    rect(x, y, w, h, color) {
      w = Math.round(w); h = Math.round(h)
      if (w <= 0 || h <= 0) return
      x = Math.round(x); y = Math.round(y)
      g.polygon([tp(x, y), tp(x + w, y), tp(x + w, y + h), tp(x, y + h)], color)
    },
    ellipse(x, y, rx, ry, color) {
      if (rx <= 0 || ry <= 0) return
      const p = tp(x, y)
      g.rotEllipse(p[0], p[1], rx * scale, ry * scale, angle, color)
    },
    rotEllipse(x, y, rx, ry, a, color) {
      if (rx <= 0 || ry <= 0) return
      const p = tp(x, y)
      g.rotEllipse(p[0], p[1], rx * scale, ry * scale, a + angle, color)
    },
    ring(x, y, rx, ry, thick, color, from = -Math.PI, to = Math.PI) {
      if (rx <= 0 || ry <= 0) return
      const p = tp(x, y)
      const rX = rx * scale, rY = ry * scale, th = thick * scale
      const inner = 1 - th / Math.min(rX, rY)
      if (inner >= 1) return
      const bound = Math.max(rX, rY) + th + 1
      const full = from <= -Math.PI && to >= Math.PI
      for (let py = Math.floor(p[1] - bound); py <= Math.ceil(p[1] + bound); py++) {
        for (let px = Math.floor(p[0] - bound); px <= Math.ceil(p[0] + bound); px++) {
          const dx = (px + 0.5 - p[0]) / rX, dy = (py + 0.5 - p[1]) / rY
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d > 1 || d < inner) continue
          if (!full) {
            const rel = Math.atan2(Math.sin(Math.atan2(dy, dx) - angle), Math.cos(Math.atan2(dy, dx) - angle))
            if (rel < from || rel > to) continue
          }
          g.rect(px, py, 1, 1, color)
        }
      }
    },
    polygon(points, color) { g.polygon(points.map(([x, y]) => tp(x, y)), color) },
    line(x0, y0, x1, y1, color, thick = 1) {
      const a = tp(x0, y0), b = tp(x1, y1)
      g.line(a[0], a[1], b[0], b[1], color, Math.max(1, thick * scale))
    },
  }
}

function clamp01(v) { return Math.max(0, Math.min(1, v)) }
function easeOut(t) { t = clamp01(t); return 1 - (1 - t) * (1 - t) }
function easeInOut(t) { t = clamp01(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 }
function wave(t, speed = 1, phase = 0) { return Math.sin(t * speed + phase) }
function burst(t, center = 0.5, width = 0.25) { return Math.max(0, 1 - Math.abs(t - center) / width) }

function starPath(g, cx, cy, outer, inner, points, angle, color) {
  const pts = []
  for (let i = 0; i < points * 2; i++) {
    const a = angle + i * Math.PI / points
    const rr = i % 2 === 0 ? outer : inner
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr])
  }
  g.polygon(pts, color)
}

function drawSpark(g, x, y, size, color, alpha = 1) {
  if (alpha <= 0.02) return
  const s = Math.max(1, Math.round(size))
  g.rect(x - s, y, s * 2 + 1, 1, color)
  g.rect(x, y - s, 1, s * 2 + 1, color)
  if (s >= 2) {
    g.rect(x - 1, y - 1, 2, 2, color)
  }
}

function drawBubble(g, x, y, r, alpha = 0.8, color = C.bubble, rim = C.bubbleDark) {
  if (r < 0.7 || alpha <= 0.03) return
  g.ellipse(x, y, r, r, color)
  g.ring(x, y, r, r, Math.max(0.9, r * 0.24), rim)
  if (r >= 2) {
    g.rect(x - r * 0.45, y - r * 0.45, Math.max(1, r * 0.28), Math.max(1, r * 0.28), 'rgba(255,255,255,0.93)')
  }
}

function drawHeart(g, x, y, s, color, outline = C.ink) {
  const u = Math.max(1, s)
  g.rect(x - 2 * u, y - u, u, u, outline)
  g.rect(x + u, y - u, u, u, outline)
  g.rect(x - 3 * u, y, 6 * u, u, outline)
  g.rect(x - 2 * u, y + u, 4 * u, u, outline)
  g.rect(x - u, y + 2 * u, 2 * u, u, outline)
  g.rect(x - 2 * u, y - u, u, u, color)
  g.rect(x + u, y - u, u, u, color)
  g.rect(x - 2 * u, y, 4 * u, u, color)
  g.rect(x - u, y + u, 2 * u, u, color)
  if (u >= 1) g.rect(x - 2 * u, y - u, u, u, color)
}

function drawNote(g, x, y, color, kind = 0) {
  g.rect(x, y, 2, 2, color)
  g.rect(x + 1, y - 7, 2, 8, color)
  g.rect(x + 3, y - 7, 4, 2, color)
  if (kind === 1) {
    g.rect(x + 9, y - 2, 2, 2, color)
    g.rect(x + 10, y - 9, 2, 8, color)
    g.rect(x + 10, y - 9, 7, 2, color)
  }
}

/* Tiny 3x5 lowercase font used by speech bubbles. Only the letters needed for
 * onomatopoeic whispers are included, keeping the generated bitmap small. */
const PIXEL_FONT = {
  D: ['###.', '#..#', '#..#', '#..#', '###.'],
  a: ['.#.', '#.#', '###', '#.#', '#.#'],
  b: ['##.', '#.#', '##.', '#.#', '##.'],
  c: ['.##', '#..', '#..', '#..', '.##'],
  e: ['###', '#..', '##.', '#..', '###'],
  f: ['###', '#..', '##.', '#..', '#..'],
  h: ['#.#', '#.#', '###', '#.#', '#.#'],
  i: ['###', '.#.', '.#.', '.#.', '###'],
  l: ['#..', '#..', '#..', '#..', '###'],
  n: ['##.', '#.#', '#.#', '#.#', '#.#'],
  o: ['.#.', '#.#', '#.#', '#.#', '.#.'],
  p: ['##.', '#.#', '##.', '#..', '#..'],
  r: ['##.', '#.#', '##.', '#.#', '#.#'],
  s: ['.##', '#..', '.#.', '..#', '##.'],
  t: ['###', '.#.', '.#.', '.#.', '.#.'],
  u: ['#.#', '#.#', '#.#', '#.#', '.##'],
  x: ['#.#', '#.#', '.#.', '#.#', '#.#'],
  z: ['###', '..#', '.#.', '#..', '###'],
  '-': ['...', '...', '###', '...', '...'],
  '.': ['.', '.', '.', '.', '#'],
  '!': ['#', '#', '#', '.', '#'],
}

function pixelTextWidth(text, scale = 1, tracking = 0) {
  let w = 0
  for (const ch of String(text)) {
    const rows = PIXEL_FONT[ch]
    if (ch === ' ') { w += 3 * scale + tracking; continue }
    if (!rows) { w += 4 * scale + tracking; continue }
    w += (rows[0].length + 1) * scale + tracking
  }
  return Math.max(0, w - scale - tracking)
}

function drawPixelText(g, text, x, y, color, scale = 1, tracking = 0) {
  let cx = x
  for (const ch of String(text)) {
    if (ch === ' ') { cx += 3 * scale + tracking; continue }
    const rows = PIXEL_FONT[ch]
    if (!rows) { cx += 4 * scale + tracking; continue }
    const w = rows[0].length
    for (let r = 0; r < rows.length; r++) for (let c = 0; c < w; c++) {
      if (rows[r][c] === '#') g.rect(cx + c * scale, y + r * scale, scale, scale, color)
    }
    cx += (w + 1) * scale + tracking
  }
  return cx - x - scale - tracking
}

/* Hand-tuned pixel notation: readable at the 448x60 canvas resolution. */
const MUSIC_GLYPHS = {
  quarter: [
    '...#', '...#', '...#', '...#', '...#', '...#', '...#', '...#', '...#', '..##', '.###', '####', '.###',
  ],
  eighth: [
    '...#...', '...##..', '...###.', '...#..#', '...#..#', '...#..#', '...#..#', '...#...', '...#...', '..##...', '.###...', '####...', '.###...',
  ],
  beamed: [
    '...#.......', '...#####...', '...#...####', '...#......#', '...#......#', '...#......#', '...#......#', '...#......#', '...#......#', '..##......#', '.###......#', '####...####', '.###...####', '.......###.', '.......###.',
  ],
  sixteenth: [
    '...#########', '...#########', '...#.......#', '...#########', '...#########', '...#.......#', '...#.......#', '...#.......#', '...#.......#', '..##.....###', '.###....####', '####....####', '.###....###.',
  ],
  treble: [
    '...###..', '...#.#..', '...#.#..', '...#.#..', '....#...', '..##....', '.##.#...', '##..#...', '#..####.', '#..##.##', '#.#.#..#', '#...#..#', '#....#.#', '.###.##.', '....##..', '.....#..', '..##.#..', '..####..',
  ],
  bass: [
    '..####.....', '##...##....', '##....##.##', '#.....##.##', '###....#...', '####..##...', '.##...##.##', '......#..##', '.....##....', '...###.....', '####.......',
  ],
  half: [
    '.......#.', '.......#.', '.......#.', '.......#.', '.......#.', '.......#.', '.......#.', '.......#.', '..######.', '.#.....#.', '#......#.', '#......#.', '.#.....#.', '..#####..',
  ],
}

function drawMusicGlyph(g, kind, x, y, color, scale = 1) {
  const rows = MUSIC_GLYPHS[kind] || MUSIC_GLYPHS.eighth
  const px = Math.round(x), py = Math.round(y)
  for (let r = 0; r < rows.length; r++) for (let c = 0; c < rows[r].length; c++) {
    if (rows[r][c] === '#') g.rect(px + c * scale, py + r * scale, scale, scale, color)
  }
}

/* ----------------------------- accessories ----------------------------- */

function accessoryAnchor(cx, cy, rx, ry) {
  return { x: cx, cy, rx, ry, by: cy - ry * 0.78, r: rx }
}

function drawHat(g, id, cx, cy, rx, ry, phase = 0) {
  const { x, by, r } = accessoryAnchor(cx, cy, rx, ry)
  const sway = Math.sin(phase) * 0.4
  if (!id || id === 'none') return
  if (id === 'sailor') {
    g.ellipse(x, by + 1, rx * 0.98, ry * 0.22, C.ink)
    g.ellipse(x, by, rx * 0.94, ry * 0.18, C.cloud)
    g.ellipse(x, by - r * 0.18, rx * 0.70, ry * 0.44, C.ink)
    g.ellipse(x, by - r * 0.20, rx * 0.64, ry * 0.39, C.cloud)
    g.ellipse(x - rx * 0.20, by - r * 0.33, rx * 0.30, ry * 0.16, C.white)
    g.ellipse(x, by + r * 0.02, rx * 0.66, ry * 0.10, C.navyLight)
    g.ellipse(x, by + r * 0.02, rx * 0.44, ry * 0.055, C.cloud)
    g.rect(x - 1, by - r * 0.05, 2, 3, C.gold)
    if (r >= 10) g.rect(x - 3, by - r * 0.16, 1, 1, C.gold)
  } else if (id === 'captain') {
    g.ellipse(x + rx * 0.12, by + 1, rx * 1.02, ry * 0.20, C.ink)
    g.ellipse(x + rx * 0.1, by, rx * 0.96, ry * 0.16, '#111b35')
    g.ellipse(x, by - r * 0.14, rx * 0.72, ry * 0.48, C.ink)
    g.ellipse(x, by - r * 0.16, rx * 0.65, ry * 0.42, C.navy)
    g.rect(x - rx * 0.64, by - r * 0.02, rx * 1.28, Math.max(2, Math.round(r * 0.14)), C.gold)
    g.rect(x - rx * 0.56, by + r * 0.11, rx * 1.12, 1, C.goldDark)
    g.ellipse(x, by - r * 0.22, Math.max(1.5, r * 0.12), Math.max(1.5, r * 0.12), C.gold)
    if (r >= 10) {
      g.rect(x - 1, by - r * 0.36, 2, 2, C.gold)
      g.rect(x - 4, by - r * 0.27, 1, 1, C.yellow)
      g.rect(x + 3, by - r * 0.27, 1, 1, C.yellow)
      g.rect(x, by - r * 0.35, 1, 1, C.yellow)
    }
  } else if (id === 'wizard') {
    g.ellipse(x, by + 1, rx * 1.02, ry * 0.24, C.ink)
    g.ellipse(x, by, rx * 0.96, ry * 0.19, C.purpleDark)
    g.polygon([[x - rx * 0.13, by - r * 1.62], [x - rx * 0.60, by - r * 0.02], [x + rx * 0.62, by - r * 0.02], [x + rx * 0.27, by - r * 1.55 - sway], [x + rx * 0.12, by - r * 1.72 + sway]], C.ink)
    g.polygon([[x - rx * 0.02, by - r * 1.52], [x - rx * 0.50, by - r * 0.09], [x + rx * 0.52, by - r * 0.09], [x + rx * 0.27, by - r * 1.40 - sway], [x + rx * 0.15, by - r * 1.58 + sway]], C.purple)
    g.polygon([[x - rx * 0.27, by - r * 0.72], [x - rx * 0.46, by - r * 0.15], [x + rx * 0.45, by - r * 0.15], [x + rx * 0.23, by - r * 0.72 - sway]], '#6945df')
    g.rect(x - rx * 0.36, by - r * 0.16, rx * 0.72, Math.max(1, Math.round(r * 0.09)), C.gold)
    if (r >= 10) {
      drawSpark(g, x + 1, by - r * 0.85, 2, C.yellow)
      drawSpark(g, x - 4, by - r * 0.42, 1, C.gold)
      drawSpark(g, x + 5, by - r * 0.58, 1, C.gold)
      drawSpark(g, x - 2, by - r * 1.22, 1, C.sky)
    }
  } else if (id === 'crown') {
    const pts = [[x - rx * 0.66, by + r * 0.02], [x - rx * 0.74, by - r * 0.46], [x - rx * 0.34, by - r * 0.22], [x, by - r * 0.62], [x + rx * 0.34, by - r * 0.22], [x + rx * 0.74, by - r * 0.46], [x + rx * 0.66, by + r * 0.02]]
    const outline = pts.map(([px, py]) => [x + (px - x) * 1.12, by + (py - by) * 1.15])
    g.polygon(outline, C.ink)
    g.polygon(pts, C.gold)
    g.rect(x - rx * 0.59, by - r * 0.05, rx * 1.18, Math.max(2, Math.round(r * 0.14)), C.goldDark)
    g.ellipse(x - rx * 0.66, by - r * 0.46, 1.6, 1.6, C.gold)
    g.ellipse(x, by - r * 0.62, 1.8, 1.8, C.gold)
    g.ellipse(x + rx * 0.66, by - r * 0.46, 1.6, 1.6, C.gold)
    g.ellipse(x, by - r * 0.09, Math.max(1.3, r * 0.10), Math.max(1.3, r * 0.10), C.coral)
    if (r >= 10) {
      g.rect(x - rx * 0.36, by - r * 0.08, 2, 2, C.aqua)
      g.rect(x + rx * 0.27, by - r * 0.08, 2, 2, C.aqua)
    }
  } else if (id === 'flower') {
    g.ellipse(x - rx * 0.55, by - r * 0.03, rx * 0.23, ry * 0.12, C.ink)
    g.ellipse(x - rx * 0.55, by - r * 0.04, rx * 0.20, ry * 0.09, C.leaf)
    g.ellipse(x + rx * 0.55, by - r * 0.03, rx * 0.23, ry * 0.12, C.ink)
    g.ellipse(x + rx * 0.55, by - r * 0.04, rx * 0.20, ry * 0.09, C.leaf)
    for (const [dx, dy, col] of [[-rx * 0.62, -r * 0.17, C.pink], [0, -r * 0.30, C.yellow], [rx * 0.62, -r * 0.17, C.rose]]) {
      const sz = Math.max(1.3, r * 0.115)
      g.ellipse(x + dx - sz, by + dy, sz, sz, col)
      g.ellipse(x + dx + sz, by + dy, sz, sz, col)
      g.ellipse(x + dx, by + dy - sz, sz, sz, col)
      g.ellipse(x + dx, by + dy + sz, sz, sz, col)
      g.ellipse(x + dx, by + dy, sz * 0.75, sz * 0.75, col === C.yellow ? C.orange : C.white)
    }
  } else if (id === 'nightcap') {
    g.ellipse(x, by + 1, rx * 0.78, ry * 0.22, C.ink)
    g.ellipse(x, by, rx * 0.73, ry * 0.18, C.cloud)
    g.ellipse(x - rx * 0.28, by - r * 0.18, rx * 0.42, ry * 0.34, C.ink)
    g.ellipse(x - rx * 0.28, by - r * 0.20, rx * 0.38, ry * 0.30, '#8674e8')
    g.rotEllipse(x + rx * 0.20, by - r * 0.65, rx * 0.55, ry * 0.25, 0.5, C.ink)
    g.rotEllipse(x + rx * 0.20, by - r * 0.67, rx * 0.50, ry * 0.21, 0.5, '#9b8cff')
    g.rotEllipse(x + rx * 0.76 + sway, by - r * 0.72, rx * 0.37, ry * 0.24, 0.95, C.ink)
    g.rotEllipse(x + rx * 0.76 + sway, by - r * 0.73, rx * 0.32, ry * 0.20, 0.95, '#a99cff')
    g.ellipse(x + rx * 1.08 + sway, by - r * 0.45, Math.max(2, r * 0.16), Math.max(2, r * 0.16), C.ink)
    g.ellipse(x + rx * 1.08 + sway, by - r * 0.46, Math.max(1.3, r * 0.12), Math.max(1.3, r * 0.12), C.cloud)
    if (r >= 10) {
      drawSpark(g, x - rx * 0.35, by - r * 0.40, 1, C.yellow)
      drawSpark(g, x + rx * 0.15, by - r * 0.78, 1, C.yellow)
      drawSpark(g, x + rx * 0.55, by - r * 0.88, 1, C.sky)
    }
  } else if (id === 'chef') {
    g.ellipse(x, by + 1, rx * 0.76, ry * 0.19, C.ink)
    g.ellipse(x, by, rx * 0.70, ry * 0.15, C.cloud)
    g.ellipse(x - rx * 0.34, by - r * 0.33, rx * 0.40, ry * 0.42, C.ink)
    g.ellipse(x + rx * 0.34, by - r * 0.33, rx * 0.40, ry * 0.42, C.ink)
    g.ellipse(x, by - r * 0.57, rx * 0.48, ry * 0.48, C.ink)
    g.ellipse(x - rx * 0.33, by - r * 0.32, rx * 0.35, ry * 0.37, C.cloud)
    g.ellipse(x + rx * 0.33, by - r * 0.32, rx * 0.35, ry * 0.37, C.cloud)
    g.ellipse(x, by - r * 0.56, rx * 0.42, ry * 0.43, C.white)
    g.rect(x - rx * 0.56, by - r * 0.10, rx * 1.12, Math.max(2, Math.round(r * 0.17)), C.cloud)
    if (r >= 10) {
      g.ellipse(x - rx * 0.18, by - r * 0.75, rx * 0.20, ry * 0.16, C.white)
      g.rect(x - rx * 0.44, by - r * 0.03, rx * 0.88, 1, '#c5d8f7')
    }
  } else if (id === 'space') {
    const hx = x, hy = cy - ry * 0.24
    g.ellipse(hx, hy, rx * 1.44, ry * 1.24, C.ink)
    g.ring(hx, hy, rx * 1.38, ry * 1.18, Math.max(2.2, r * 0.17), '#bfeaff')
    g.ring(hx, hy, rx * 1.30, ry * 1.10, Math.max(1.2, r * 0.08), '#eefaff', -2.9, -0.4)
    g.ellipse(hx, hy, rx * 1.23, ry * 1.04, 'rgba(137, 215, 255, 0.16)')
    g.ellipse(hx, hy + ry * 0.95, rx * 0.72, ry * 0.20, C.ink)
    g.ellipse(hx, hy + ry * 0.92, rx * 0.67, ry * 0.16, C.sky)
    g.rect(hx - rx * 0.16, hy + ry * 0.88, rx * 0.32, 3, C.cyan)
    if (rx >= 9) {
      g.ring(hx, hy, rx * 1.29, ry * 1.09, 2.1, 'rgba(255,255,255,0.72)', -2.55, -1.55)
      g.rect(hx - rx * 1.08, hy - ry * 0.14, 2, 2, C.white)
      g.rect(hx + rx * 1.1, hy + ry * 0.32, 2, 2, C.aqua)
      g.rect(hx - rx * 0.92, hy + ry * 0.46, 1, 1, C.white)
    }
  } else if (id === 'bandana') {
    g.ellipse(x, by - r * 0.02, rx * 0.94, ry * 0.33, C.ink)
    g.ellipse(x, by - r * 0.05, rx * 0.88, ry * 0.27, C.coral)
    g.rect(x - rx * 0.72, by - r * 0.09, rx * 1.44, 1, C.coralDark)
    g.ellipse(x + rx * 0.96, by - r * 0.12, rx * 0.20, ry * 0.20, C.ink)
    g.ellipse(x + rx * 0.96, by - r * 0.12, rx * 0.15, ry * 0.15, C.coral)
    g.polygon([[x + rx * 1.04, by - r * 0.08], [x + rx * 1.48 + sway, by + r * 0.08], [x + rx * 1.30 + sway, by + r * 0.30], [x + rx * 0.94, by + r * 0.02]], C.ink)
    g.polygon([[x + rx * 1.06, by - r * 0.02], [x + rx * 1.38 + sway, by + r * 0.12], [x + rx * 1.24 + sway, by + r * 0.24], [x + rx * 0.98, by + r * 0.02]], C.coral)
    if (r >= 10) {
      for (let i = -2; i <= 2; i++) g.rect(x + i * rx * 0.32, by - r * 0.15, 2, 2, 'rgba(255,255,255,0.55)')
    }
  } else if (id === 'graduation') {
    g.ellipse(x, by - r * 0.04, rx * 0.72, ry * 0.34, C.ink)
    g.ellipse(x, by - r * 0.06, rx * 0.66, ry * 0.28, C.navy)
    g.polygon([[x, by - r * 1.02], [x + rx * 1.02, by - r * 0.56], [x, by - r * 0.26], [x - rx * 1.02, by - r * 0.56]], C.ink)
    g.polygon([[x, by - r * 0.92], [x + rx * 0.89, by - r * 0.55], [x, by - r * 0.33], [x - rx * 0.89, by - r * 0.55]], '#1b2b55')
    g.line(x + rx * 0.68, by - r * 0.51, x + rx * 0.76 + sway, by + r * 0.18, C.gold, 1)
    g.ellipse(x + rx * 0.78 + sway, by + r * 0.24, Math.max(1.4, r * 0.11), Math.max(2, r * 0.19), C.gold)
    g.rect(x - rx * 0.07, by - r * 0.66, rx * 0.14, 1, C.navyLight)
  } else if (id === 'beret') {
    g.ellipse(x - rx * 0.12, by - r * 0.26, rx * 0.78, ry * 0.42, C.ink)
    g.ellipse(x - rx * 0.12, by - r * 0.29, rx * 0.72, ry * 0.37, C.coral)
    g.ellipse(x - rx * 0.40, by - r * 0.48, rx * 0.35, ry * 0.16, '#ff9eb0')
    g.rect(x - rx * 0.05, by - r * 0.67, 2, 4, C.coralDark)
    g.ellipse(x + rx * 0.52, by - r * 0.10, rx * 0.19, ry * 0.12, C.coralDark)
  } else if (id === 'party') {
    const tipX = x + rx * 0.24 + sway, tipY = by - r * 1.58
    g.polygon([[tipX, tipY], [x - rx * 0.58, by + 2], [x + rx * 0.62, by + 2]], C.ink)
    g.polygon([[tipX, tipY + r * 0.14], [x - rx * 0.48, by - r * 0.04], [x + rx * 0.52, by - r * 0.04]], C.coral)
    for (let i = 0; i < 5; i++) {
      const yy = by - r * (0.12 + i * 0.26)
      const hw = rx * (0.10 + (by - yy) / r * 0.43)
      g.rect(tipX - hw, yy, hw * 2, Math.max(1, r * 0.10), i % 2 === 0 ? C.pink : C.aqua)
    }
    g.ellipse(tipX, tipY - 1, Math.max(1.8, r * 0.17), Math.max(1.8, r * 0.17), C.ink)
    g.ellipse(tipX, tipY - 1, Math.max(1.3, r * 0.12), Math.max(1.3, r * 0.12), C.gold)
    g.rect(x - rx * 0.58, by, rx * 1.20, Math.max(1, r * 0.1), C.purpleDark)
  } else if (id === 'halo') {
    const hy = by - r * 0.84 + Math.sin(phase * 1.3) * 0.5
    g.ring(x, hy, rx * 0.62, ry * 0.22, Math.max(1.6, r * 0.115), C.ink)
    g.ring(x, hy, rx * 0.62, ry * 0.22, Math.max(1.0, r * 0.07), C.gold)
    if (r >= 10) {
      g.ring(x, hy, rx * 0.57, ry * 0.19, 1, C.yellow, -2.5, -1.4)
      drawSpark(g, x - rx * 0.85, hy - 2, 1, C.yellow)
      drawSpark(g, x + rx * 0.88, hy + 2, 1, C.yellow)
    }
  } else if (id === 'headphones') {
    const hy = cy - ry * 0.16
    g.ring(x, hy, rx * 1.16, ry * 1.06, Math.max(2.2, r * 0.19), C.ink, Math.PI, Math.PI * 2)
    g.ring(x, hy, rx * 1.16, ry * 1.06, Math.max(1.4, r * 0.11), C.aqua, Math.PI, Math.PI * 2)
    for (const side of [-1, 1]) {
      const ex = x + side * rx * 1.06, ey = cy - ry * 0.06
      g.ellipse(ex, ey, rx * 0.31, ry * 0.48, C.ink)
      g.ellipse(ex, ey, rx * 0.25, ry * 0.42, C.aqua)
      g.ellipse(ex, ey, rx * 0.14, ry * 0.27, C.navy)
      g.rect(ex - 1, ey - ry * 0.25, Math.max(1, rx * 0.08), ry * 0.2, C.sky)
    }
  } else if (id === 'bow') {
    const bx = x + rx * 0.10, byy = by - r * 0.05
    g.rotEllipse(bx - rx * 0.34, byy, rx * 0.40, ry * 0.27, -0.35, C.ink)
    g.rotEllipse(bx + rx * 0.34, byy, rx * 0.40, ry * 0.27, 0.35, C.ink)
    g.rotEllipse(bx - rx * 0.34, byy, rx * 0.35, ry * 0.21, -0.35, C.pink)
    g.rotEllipse(bx + rx * 0.34, byy, rx * 0.35, ry * 0.21, 0.35, C.pink)
    g.ellipse(bx, byy, rx * 0.17, ry * 0.22, C.ink)
    g.ellipse(bx, byy, rx * 0.12, ry * 0.16, C.rose)
    g.ellipse(bx, byy, rx * 0.06, ry * 0.08, C.gold)
  }
}

function drawFaceAccessory(g, id, cx, cy, rx, ry) {
  if (!id || id === 'none') return
  const ex = rx * 0.43, ey = cy - ry * 0.13
  const erx = rx * 0.27, ery = ry * 0.31
  if (id === 'glasses') {
    for (const side of [-1, 1]) {
      const x = cx + side * ex
      g.ring(x, ey, erx + 1.0, ery + 1.4, 1.4, C.ink)
      g.ring(x, ey, erx + 0.2, ery + 0.6, 1.2, C.gold)
      if (rx >= 10) g.rect(x - erx * 0.5, ey - ery * 0.5, 2, 1, 'rgba(255,255,255,0.75)')
    }
    g.rect(cx - rx * 0.16, ey - 1, rx * 0.32, 2, C.gold)
    g.line(cx - ex - erx, ey, cx - rx * 0.98, ey - 1, C.ink, 1)
    g.line(cx + ex + erx, ey, cx + rx * 0.98, ey - 1, C.ink, 1)
  } else if (id === 'goggles') {
    g.rect(cx - rx * 1.02, ey - ry * 0.15, rx * 2.04, Math.max(2, ry * 0.26), C.ink)
    g.rect(cx - rx * 0.98, ey - ry * 0.10, rx * 1.96, 1, C.orange)
    for (const side of [-1, 1]) {
      const x = cx + side * ex
      g.ellipse(x, ey, erx + 1.7, ery + 1.7, C.ink)
      g.ellipse(x, ey, erx + 0.9, ery + 0.9, C.orange)
      g.ellipse(x, ey, erx + 0.1, ery + 0.1, 'rgba(106, 233, 255, 0.46)')
      if (rx >= 10) g.rect(x - erx * 0.65, ey - ery * 0.75, 2, 1, 'rgba(255,255,255,0.9)')
    }
    g.ellipse(cx, ey, rx * 0.26, ry * 0.09, C.ink)
    g.ellipse(cx, ey, rx * 0.18, ry * 0.045, C.orange)
  } else if (id === 'sunglasses') {
    for (const side of [-1, 1]) {
      const x = cx + side * ex
      g.ellipse(x, ey, erx + 1.3, ery + 1.2, C.ink)
      g.ellipse(x, ey, erx + 0.5, ery + 0.6, '#162137')
      g.ellipse(x, ey - 0.3, erx * 0.72, ery * 0.64, '#0a1326')
      if (rx >= 10) {
        g.rect(x - erx * 0.8, ey - ery * 0.45, 2, 1, C.sky)
        g.rect(x - erx * 0.35, ey - ery * 0.45, 1, 1, C.white)
      }
    }
    g.rect(cx - rx * 0.17, ey - 1, rx * 0.34, 2, C.ink)
    g.rect(cx - rx * 0.13, ey - 1, rx * 0.26, 1, C.gold)
    g.line(cx - ex - erx, ey - 0.5, cx - rx * 1.0, ey - 1.4, C.ink, 1)
    g.line(cx + ex + erx, ey - 0.5, cx + rx * 1.0, ey - 1.4, C.ink, 1)
  } else if (id === 'eyepatch') {
    g.line(cx - rx * 0.96, ey - ry * 0.30, cx + rx * 0.96, ey - ry * 0.02, C.ink, Math.max(1, Math.round(ry * 0.10)))
    g.ellipse(cx + ex, ey, erx + 1.3, ery + 1.4, C.ink)
    g.ellipse(cx + ex, ey, erx + 0.3, ery + 0.5, '#0a1530')
    if (rx >= 10) g.rect(cx + ex - 1, ey - 1, 1, 1, C.grayDark)
  } else if (id === 'monocle') {
    const x = cx + ex
    g.ring(x, ey, erx + 1.4, ery + 1.6, 1.5, C.ink)
    g.ring(x, ey, erx + 0.35, ery + 0.55, 1.35, C.gold)
    g.ellipse(x, ey, erx + 0.1, ery + 0.3, 'rgba(190, 238, 255, 0.22)')
    g.rect(x - erx * 0.5, ey - ery * 0.5, 2, 1, 'rgba(255,255,255,0.85)')
    g.line(x + erx + 1, ey + ery * 0.75, x + erx + 3, ey + ery + 2, C.gold, 1)
    g.line(x + erx + 3, ey + ery + 2, x + erx + 1, ey + ery + 5, C.gold, 1)
    g.line(x + erx + 1, ey + ery + 5, x + erx + 2, ey + ery + 8, C.goldDark, 1)
  } else if (id === 'visor') {
    const vx = cx, vy = ey
    g.ellipse(vx, vy, rx * 0.93, ry * 0.33, C.ink)
    g.rect(cx - rx, vy - ry * 0.12, rx * 2, ry * 0.12, C.ink)
    g.ellipse(vx, vy, rx * 0.87, ry * 0.26, '#113b62')
    g.ellipse(vx, vy - 0.5, rx * 0.82, ry * 0.20, 'rgba(71, 212, 255, 0.42)')
    g.rect(cx - rx * 0.74, vy - ry * 0.18, rx * 0.62, 1, 'rgba(201, 247, 255, 0.88)')
    g.rect(cx + rx * 0.2, vy - ry * 0.12, rx * 0.45, 1, 'rgba(84, 236, 255, 0.8)')
    g.rect(cx - rx * 0.72, vy + ry * 0.20, rx * 1.44, 1, C.aqua)
    g.rect(cx - rx * 0.9, vy - ry * 0.05, rx * 0.12, ry * 0.2, C.ink)
    g.rect(cx + rx * 0.78, vy - ry * 0.05, rx * 0.12, ry * 0.2, C.ink)
  }
}

function drawBackAccessory(g, id, cx, cy, rx, ry, phase) {
  const sway = Math.sin(phase * 1.4) * rx * 0.16
  if (id === 'cape') {
    for (const side of [-1, 1]) {
      const dir = side
      const pts = [
        [cx + dir * rx * 0.52, cy + ry * 0.06],
        [cx + dir * rx * 1.32 + sway * 1.8, cy + ry * 0.58],
        [cx + dir * rx * 1.22 + sway * 2.5, cy + ry * 1.18],
        [cx + dir * rx * 0.72 + sway, cy + ry * 0.88],
        [cx + dir * rx * 0.50, cy + ry * 0.55],
      ]
      g.polygon(pts.map(([x, y]) => [x + dir * 1.4, y + 1.4]), C.ink)
    }
    for (const side of [-1, 1]) {
      const dir = side
      const pts = [
        [cx + dir * rx * 0.52, cy + ry * 0.04],
        [cx + dir * rx * 1.32 + sway * 1.8, cy + ry * 0.54],
        [cx + dir * rx * 1.22 + sway * 2.5, cy + ry * 1.14],
        [cx + dir * rx * 0.72 + sway, cy + ry * 0.84],
        [cx + dir * rx * 0.50, cy + ry * 0.52],
      ]
      g.polygon(pts, dir < 0 ? C.coralDark : C.coral)
      g.polygon([
        [cx + dir * rx * 0.62, cy + ry * 0.42],
        [cx + dir * rx * 1.1 + sway * 1.5, cy + ry * 0.67],
        [cx + dir * rx * 1.06 + sway * 1.9, cy + ry * 0.94],
        [cx + dir * rx * 0.76 + sway * 0.8, cy + ry * 0.78],
      ], dir < 0 ? '#a42f55' : '#ff8d99')
    }
  } else if (id === 'wings') {
    for (const side of [-1, 1]) {
      const dir = side
      for (let layer = 2; layer >= 0; layer--) {
        const a = dir === 1 ? -0.66 - layer * 0.22 : Math.PI + 0.66 + layer * 0.22
        const dist = rx * (1.12 + layer * 0.12)
        const wx = cx + Math.cos(a) * dist
        const wy = cy + Math.sin(a) * dist * 1.02 - ry * 0.08
        g.rotEllipse(wx, wy, rx * 0.55, ry * 0.20, a, C.ink)
        g.rotEllipse(wx, wy, rx * 0.50, ry * 0.15, a, layer === 2 ? C.sky : C.white)
        if (rx >= 10) g.rotEllipse(wx, wy + 0.5, rx * 0.34, ry * 0.08, a, '#d9f2ff')
      }
    }
  } else if (id === 'mochila') {
    const px = cx - rx * 1.02, py = cy + ry * 0.22
    g.ellipse(px, py, rx * 0.45, ry * 0.68, C.ink)
    g.ellipse(px, py, rx * 0.38, ry * 0.61, C.orange)
    g.ellipse(px - rx * 0.10, py - ry * 0.12, rx * 0.22, ry * 0.37, '#ffc069')
    g.ellipse(px, py - ry * 0.63, rx * 0.26, ry * 0.15, C.ink)
    g.ellipse(px, py - ry * 0.63, rx * 0.20, ry * 0.10, C.cyan)
    g.rect(px - rx * 0.24, py - ry * 0.03, rx * 0.48, 2, C.orangeDark)
    g.rect(px - rx * 0.30, py + ry * 0.24, rx * 0.16, ry * 0.20, '#ffd166')
  }
}

function drawBodyAccessory(g, id, cx, cy, rx, ry, phase, pal) {
  const sway = Math.sin(phase * 1.4)
  if (!id || id === 'none') return
  if (id === 'scarf') {
    const y = cy + ry * 0.47
    g.ellipse(cx, y, rx * 0.73, ry * 0.20, C.ink)
    g.ellipse(cx, y - 0.5, rx * 0.67, ry * 0.15, C.coral)
    g.rect(cx - rx * 0.58, y - ry * 0.10, rx * 1.16, 1, '#ff9aa5')
    for (let i = -2; i <= 2; i++) g.rect(cx + i * rx * 0.25, y - 1, 1, 3, C.coralDark)
    const tailX = cx + rx * 0.50, tailY = y + ry * 0.09
    g.polygon([[tailX - rx * 0.14, tailY], [tailX + rx * 0.22, tailY + ry * 0.1], [tailX + rx * 0.28 + sway, tailY + ry * 0.72], [tailX - rx * 0.14 + sway, tailY + ry * 0.68]], C.ink)
    g.polygon([[tailX - rx * 0.06, tailY + 1], [tailX + rx * 0.16, tailY + ry * 0.10], [tailX + rx * 0.20 + sway, tailY + ry * 0.65], [tailX - rx * 0.08 + sway, tailY + ry * 0.62]], C.coral)
    for (let i = 0; i < 3; i++) g.rect(tailX - rx * 0.03 + sway * (i + 1) * 0.3, tailY + ry * (0.25 + i * 0.12), rx * 0.17, 1, C.coralDark)
  } else if (id === 'bowtie') {
    const y = cy + ry * 0.53
    for (const side of [-1, 1]) {
      g.polygon([[cx, y], [cx + side * rx * 0.48, y - ry * 0.24], [cx + side * rx * 0.50, y + ry * 0.22]], C.ink)
      g.polygon([[cx + side * 2, y], [cx + side * rx * 0.41, y - ry * 0.16], [cx + side * rx * 0.42, y + ry * 0.15]], side < 0 ? C.coralDark : C.coral)
      g.line(cx + side * rx * 0.32, y - ry * 0.07, cx + side * rx * 0.19, y, '#ff9aa5', 1)
    }
    g.ellipse(cx, y, rx * 0.15, ry * 0.20, C.ink)
    g.ellipse(cx, y, rx * 0.10, ry * 0.14, C.gold)
    if (rx >= 10) g.rect(cx - rx * 0.04, y - ry * 0.08, 1, 2, '#fff3b8')
  } else if (id === 'floatie') {
    const y = cy + ry * 0.42
    const frx = rx * 1.10, fry = ry * 0.37
    g.ring(cx, y, frx, fry, Math.max(3.4, rx * 0.29) + 1.4, C.ink)
    g.ring(cx, y, frx, fry, Math.max(2.6, rx * 0.23) + 0.4, C.coral)
    for (const [a0, a1] of [[-2.8, -2.18], [-1.42, -0.8], [-0.05, 0.55]]) {
      g.ring(cx, y, frx, fry, Math.max(2.6, rx * 0.23), C.cloud, a0, a1)
    }
    g.ring(cx, y, frx, fry, 1, '#ff9aa5', -3.1, -2.9)
    if (rx >= 10) {
      g.ellipse(cx - frx * 0.58, y - fry * 0.28, 2, 1.5, C.white)
      g.ellipse(cx + frx * 0.52, y + fry * 0.2, 1.6, 1.2, C.yellow)
    }
  } else if (id === 'medal') {
    const mx = cx - rx * 0.24, my = cy + ry * 0.62
    g.polygon([[cx - rx * 0.38, cy + ry * 0.18], [cx - rx * 0.10, cy + ry * 0.44], [cx - rx * 0.27, cy + ry * 0.55], [cx - rx * 0.55, cy + ry * 0.30]], C.ink)
    g.polygon([[cx - rx * 0.36, cy + ry * 0.22], [cx - rx * 0.15, cy + ry * 0.42], [cx - rx * 0.25, cy + ry * 0.48], [cx - rx * 0.48, cy + ry * 0.32]], C.aqua)
    g.polygon([[cx + rx * 0.02, cy + ry * 0.28], [cx + rx * 0.26, cy + ry * 0.30], [cx + rx * 0.05, cy + ry * 0.58], [cx - rx * 0.12, cy + ry * 0.46]], C.ink)
    g.polygon([[cx + rx * 0.02, cy + ry * 0.32], [cx + rx * 0.19, cy + ry * 0.34], [cx + rx * 0.04, cy + ry * 0.51], [cx - rx * 0.07, cy + ry * 0.44]], C.rose)
    g.ellipse(mx, my, Math.max(3, rx * 0.34) + 1, Math.max(3, rx * 0.34) + 1, C.ink)
    g.ellipse(mx, my, Math.max(2.4, rx * 0.34), Math.max(2.4, rx * 0.34), C.gold)
    g.ellipse(mx, my, rx * 0.24, rx * 0.24, C.yellow)
    g.rect(mx - 1, my - 2, 2, 4, C.goldDark)
    if (rx >= 10) g.rect(mx - 2, my - 1, 1, 2, '#fff2b2')
  } else if (id === 'pearl') {
    const y = cy + ry * 0.45
    const n = 7
    for (let i = 0; i < n; i++) {
      const u = (i / (n - 1) - 0.5) * 2
      const px = cx + u * rx * 0.62
      const py = y + u * u * ry * 0.19
      const rr = Math.max(1.5, rx * 0.10)
      g.ellipse(px, py, rr + 0.7, rr + 0.7, C.ink)
      g.ellipse(px, py, rr, rr, i === Math.floor(n / 2) ? C.pink : C.cloud)
      if (rx >= 10) g.rect(px - rr * 0.55, py - rr * 0.55, 1, 1, C.white)
    }
  }
}

function drawStarCompanion(g, cx, cy, rx, ry, phase) {
  const sx = cx + rx * 1.55 + Math.sin(phase * 0.9) * 2.4
  const sy = cy - ry * 0.48 + Math.cos(phase * 1.2) * 2.2
  starPath(g, sx + 0.7, sy + 0.7, rx * 0.36 + 1.2, rx * 0.18 + 0.7, 5, -Math.PI / 2 + Math.sin(phase) * 0.25, C.ink)
  starPath(g, sx, sy, rx * 0.36, rx * 0.18, 5, -Math.PI / 2 + Math.sin(phase) * 0.25, C.yellow)
  g.ellipse(sx, sy, rx * 0.10, rx * 0.10, C.gold)
  if (rx >= 10) {
    g.rect(sx - rx * 0.40, sy - ry * 0.15, 1, 1, C.gold)
    drawSpark(g, sx + rx * 0.52, sy - ry * 0.42, 1, C.sky)
    drawSpark(g, sx - rx * 0.48, sy + ry * 0.38, 1, C.gold)
  }
}

/* A large, detailed thumbs-up in the mini's own palette. The icy highlight on
 * the thumb uses the belly colour, the body of the hand uses the light flipper
 * tone, the deeper cobalt shadows use the body colour, and near-black navy
 * creases keep the four folded fingers unmistakable. The thumb is a real
 * slender digit: it grows out of the left shoulder of the palm, leans gently
 * right as it rises, and ends in a rounded tip that curls right. The palm and
 * the four curled-finger rolls below are unchanged; only the thumb is tall.
 *
 * Legend: . transparent  L icy highlight  Y light blue  A cobalt shade
 *         C strong navy crease (vertical palm/fingers divider + finger folds)
 * A navy outline is derived around the silhouette automatically. */
const THUMBS_UP_ART = [
  '...........LLYY...',
  '..........LLLYY...',
  '..........LLLYY...',
  '.........LLLYY....',
  '.........LLLYY....',
  '........LLLYY.....',
  '........LLLYY.....',
  '........LLLYA.....',
  '.......LLLYYA.....',
  '.......LLLYAA.....',
  '......LLAAAAA.....',
  '.....LAAAAAAA.....',
  '....LLYYACLLLLLLLA',
  '...LLYYYACLYYYYYYA',
  '..LLYYYYACYYYYYYYA',
  '.LLYYYYYACAAAAAAAA',
  'LLYYYYYYACCCCCCCCC',
  'LLYYYYYYACLLLLLLLA',
  'LLYYYYYYACLYYYYYY.',
  'LLYYYYYYACAAAAAAAA',
  'LLYYYYYYACCCCCCCCC',
  'LLYYYYYYACLLLLLLLA',
  'LLYYYYYYACLYYYYYY.',
  'LLYYYYYYACAAAAAAAA',
  'LLYYYYYYACCCCCCCCC',
  'LLAAAAAAACLLLLLLLA',
  '.LLAAAAAACLYYYYYY.',
  '...LLAAAACAAAAA...',
]
function drawThumbsUpHand(g, x, y, pal) {
  const h = THUMBS_UP_ART.length, w = THUMBS_UP_ART[0].length
  const on = (r, c) => r >= 0 && r < h && c >= 0 && c < w && THUMBS_UP_ART[r][c] !== '.'
  const tones = { L: pal.belly, Y: pal.light, A: pal.body, C: C.ink }
  // Same navy outline as Blupy and the mini, derived around the silhouette.
  for (let r = -1; r <= h; r++) {
    for (let c = -1; c <= w; c++) {
      if (on(r, c)) continue
      if (on(r - 1, c) || on(r + 1, c) || on(r, c - 1) || on(r, c + 1)) g.rect(x + c, y + r, 1, 1, C.ink)
    }
  }
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      const tone = THUMBS_UP_ART[r][c]
      if (tone === '.') continue
      g.rect(x + c, y + r, 1, 1, tones[tone])
    }
  }
}

/* ------------------------------- the whale ------------------------------- */

function drawEyes(g, x, cy, rx, ry, style, pal, lookX = 0, lookY = 0) {
  const ex = rx * 0.43
  const ey = cy - ry * 0.13
  const eye = C.eye
  const big = rx >= 10
  const drawOpen = (side, scale = 1) => {
    const cx = x + side * ex + lookX * rx * 0.08
    const cyy = ey + lookY * ry * 0.07
    const erx = Math.max(0.85, rx * 0.112 * scale)
    const ery = Math.max(1.25, ry * 0.19 * scale)
    g.ellipse(cx, cyy, erx, ery, eye)
    if (big) {
      g.rect(cx - erx * 0.75, cyy - ery * 0.68, 1.4, 1.5, C.white)
      g.rect(cx + erx * 0.22, cyy + ery * 0.25, 1, 1, '#8fc0ff')
    }
  }
  const drawClosed = (side, kind = 'line') => {
    const cx = x + side * ex
    const cyy = ey
    const w = big ? 4 : 3
    if (kind === 'happy') {
      g.rect(cx - w * 0.5, cyy + 1, w * 0.5, 1, eye)
      g.rect(cx - w * 0.5 + 1, cyy, w * 0.5, 1, eye)
      g.rect(cx, cyy, w * 0.5, 1, eye)
      g.rect(cx + w * 0.5 - 1, cyy + 1, w * 0.5, 1, eye)
    } else if (kind === 'sleepy') {
      g.rect(cx - w * 0.5, cyy, w, 1, eye)
      g.rect(cx - w * 0.5, cyy + 1, 1, 1, eye)
      g.rect(cx + w * 0.5 - 1, cyy + 1, 1, 1, eye)
    } else if (kind === 'wink') {
      g.rect(cx - w * 0.5, cyy, w, 1, eye)
      g.rect(cx - w * 0.5, cyy - 1, 1, 1, eye)
      g.rect(cx + w * 0.5 - 1, cyy - 1, 1, 1, eye)
    } else {
      g.rect(cx - w * 0.5, cyy, w, Math.max(1, Math.round(rx * 0.09)), eye)
    }
  }
  if (style === 'blink' || style === 'closed' || style === 'sleepy') {
    drawClosed(-1, style === 'sleepy' ? 'sleepy' : 'line')
    drawClosed(1, style === 'sleepy' ? 'sleepy' : 'line')
  } else if (style === 'happy') {
    drawClosed(-1, 'happy'); drawClosed(1, 'happy')
  } else if (style === 'wink') {
    drawOpen(-1); drawClosed(1, 'wink')
  } else if (style === 'happyWink') {
    drawClosed(-1, 'happy'); drawOpen(1)
  } else if (style === 'wide' || style === 'sparkle') {
    drawOpen(-1, style === 'sparkle' ? 1.22 : 1.16); drawOpen(1, style === 'sparkle' ? 1.22 : 1.16)
    if (style === 'sparkle') {
      drawSpark(g, x - ex - 1, ey - 1, big ? 1 : 0, C.yellow)
      drawSpark(g, x + ex + 1, ey - 1, big ? 1 : 0, C.yellow)
    }
  } else if (style === 'swirl') {
    const spiral = [
      '..#####..',
      '.#.....#.',
      '#..###..#',
      '#.#...#.#',
      '#.#.#.#.#',
      '#.#..##.#',
      '#.#.....#',
      '.#.....#.',
      '..#####..',
    ]
    for (const side of [-1, 1]) {
      const cx = x + side * ex
      g.ellipse(cx, ey, rx * 0.30, ry * 0.31, C.white)
      const sx = Math.round(cx) - 4, sy = Math.round(ey) - 4
      for (let r = 0; r < spiral.length; r++) for (let c = 0; c < spiral[r].length; c++) {
        if (spiral[r][c] === '#') g.rect(sx + c, sy + r, 1, 1, eye)
      }
    }
  } else if (style === 'heart') {
    for (const side of [-1, 1]) {
      const cx = x + side * ex
      g.ellipse(cx, ey, rx * 0.15, ry * 0.20, eye)
      drawHeart(g, cx, ey - ry * 0.02, big ? 1 : 1, C.rose, C.ink)
      g.rect(cx - (big ? 2 : 1), ey - 1, 1, 1, C.white)
    }
  } else if (style === 'focus') {
    drawOpen(-1); drawOpen(1)
    g.line(x - ex - 2, ey - ry * 0.34, x - ex + 1, ey - ry * 0.24, eye, 1)
    g.line(x + ex + 2, ey - ry * 0.34, x + ex - 1, ey - ry * 0.24, eye, 1)
  } else if (style === 'sad') {
    drawOpen(-1, 1.06); drawOpen(1, 1.06)
    g.line(x - ex - 2, ey - ry * 0.24, x - ex + 1, ey - ry * 0.34, eye, 1)
    g.line(x + ex + 2, ey - ry * 0.24, x + ex - 1, ey - ry * 0.34, eye, 1)
  } else {
    drawOpen(-1); drawOpen(1)
  }
}

function drawMouth(g, x, cy, rx, ry, style) {
  const mx = x
  const my = cy + ry * 0.36
  const big = rx >= 10
  const d = C.mouth || '#0a1b3d'
  const ink = '#0a1b3d'
  if (style === 'happy' || style === 'open') {
    const w = big ? rx * 0.24 : rx * 0.22
    g.ellipse(mx, my + 1, w, ry * 0.16, ink)
    g.ellipse(mx, my + 1.5, w * 0.64, ry * 0.10, C.tongue)
    g.rect(mx - w + 1, my, w * 2 - 2, 1, ink)
  } else if (style === 'smile') {
    g.rect(mx - 2, my, 1, 1, ink)
    g.rect(mx + 1, my, 1, 1, ink)
    g.rect(mx - 1, my + 1, 2, 1, ink)
    if (big) { g.rect(mx - 2, my - 1, 1, 1, ink); g.rect(mx + 1, my - 1, 1, 1, ink) }
  } else if (style === 'flat') {
    g.rect(mx - 1, my, 3, 1, ink)
  } else if (style === 'frown') {
    g.rect(mx - 1, my - 1, 2, 1, ink)
    g.rect(mx - 2, my, 1, 1, ink)
    g.rect(mx + 1, my, 1, 1, ink)
  } else if (style === 'o' || style === 'whistle') {
    g.ellipse(mx, my, big ? 1.7 : 1.2, big ? 1.8 : 1.3, ink)
    if (big) g.rect(mx - 1, my, 2, 1, C.tongue)
  } else if (style === 'yawn') {
    g.ellipse(mx, my + 1, rx * 0.24, ry * 0.24, ink)
    g.ellipse(mx, my + 2, rx * 0.15, ry * 0.13, C.tongue)
  } else if (style === 'wavy') {
    for (let i = 0; i < 5; i++) g.rect(mx - 2 + i, my + (i % 2 === 0 ? 0 : 1), 1, 1, ink)
  } else if (style === 'tongue') {
    g.rect(mx - 2, my - 1, 1, 1, ink)
    g.rect(mx - 1, my, 3, 1, ink)
    g.rect(mx + 1, my - 1, 1, 1, ink)
    g.rect(mx, my + 1, 2, 2, C.tongue)
    g.rect(mx, my + 1, 1, 1, '#ffadc4')
  } else if (style === 'giggle') {
    g.ellipse(mx, my, rx * 0.16, ry * 0.1, ink)
    g.rect(mx - rx * 0.11, my - 1, rx * 0.22, 1, ink)
    g.rect(mx - 1, my, 2, 1, C.tongue)
  } else if (style === 'kiss') {
    g.rect(mx - 1, my, 2, 1, C.rose)
    g.rect(mx, my - 1, 1, 2, C.rose)
  } else {
    g.rect(mx - 1, my, 2, 1, ink)
  }
}

function flipperGeom(side, mode, cx, cy, rx, ry, phase) {
  const dir = side
  let ox = rx * 0.95, oy = ry * 0.35, frx = rx * 0.27, fry = ry * 0.40
  let angle = 0
  if (mode === 'up') { ox = rx * 1.02; oy = -ry * 0.08 + Math.sin(phase * 6) * 0.8; frx = rx * 0.24; fry = ry * 0.50 }
  else if (mode === 'wave') { ox = rx * 1.08; oy = -ry * 0.12 + Math.sin(phase * 10) * 1.6; frx = rx * 0.24; fry = ry * 0.50 }
  else if (mode === 'mid') { ox = rx * 1.08; oy = ry * 0.12; frx = rx * 0.30; fry = ry * 0.32 }
  else if (mode === 'cover') { ox = rx * 0.395; oy = ry * 0.08; frx = rx * 0.41; fry = ry * 0.56 }
  else if (mode === 'cheek') { ox = rx * 0.86; oy = ry * 0.10 + Math.sin(phase * 18) * 0.7; frx = rx * 0.25; fry = ry * 0.30 }
  else if (mode === 'head') { ox = rx * 0.62; oy = -ry * 0.66; frx = rx * 0.27; fry = ry * 0.29 }
  else if (mode === 'holdL') { ox = rx * 0.98; oy = ry * 0.04; frx = rx * 0.30; fry = ry * 0.33 }
  else if (mode === 'stretchBack') { ox = rx * 1.72; oy = ry * 0.22; frx = rx * 0.21; fry = ry * 0.62; angle = 1.38 }
  else if (mode === 'nearMouth') { ox = rx * 0.60; oy = ry * 0.30; frx = rx * 0.20; fry = ry * 0.30; angle = -dir * 0.70 }
  return { x: cx + dir * ox, y: cy + oy, rx: frx, ry: fry, angle }
}

function drawFlipper(g, geom, pal) {
  if (geom.angle) {
    g.rotEllipse(geom.x, geom.y, geom.rx + 1.1, geom.ry + 1.2, geom.angle, C.ink)
    g.rotEllipse(geom.x, geom.y, geom.rx, geom.ry, geom.angle, pal.fin)
    g.rotEllipse(geom.x - geom.rx * 0.18, geom.y - geom.ry * 0.2, geom.rx * 0.58, geom.ry * 0.56, geom.angle, pal.light)
    return
  }
  g.ellipse(geom.x, geom.y, geom.rx + 1.1, geom.ry + 1.2, C.ink)
  g.ellipse(geom.x, geom.y, geom.rx, geom.ry, pal.fin)
  g.ellipse(geom.x - geom.rx * 0.18, geom.y - geom.ry * 0.2, geom.rx * 0.58, geom.ry * 0.56, pal.light)
}

function drawTail(g, x, y, rx, ry, pal, phase) {
  const sway = Math.sin(phase * 2.2) * rx * 0.10
  const p0x = x + rx * 0.60, p0y = y - ry * 0.18
  const p1x = x + rx * 1.00 + sway * 0.4, p1y = y - ry * 0.38
  const p2x = x + rx * 1.22 + sway * 1.4, p2y = y - ry * 0.82
  // stem behind the body
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    const px = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x
    const py = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y
    const rr = rx * (0.34 - t * 0.12)
    g.ellipse(px, py, rr + 1.2, rr + 1.2, C.ink)
  }
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    const px = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x
    const py = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y
    const rr = rx * (0.34 - t * 0.12)
    g.ellipse(px, py, rr, rr, pal.fin)
  }
  // fluke: two rounded leaves, the right one a touch larger
  g.rotEllipse(p2x - rx * 0.24, p2y - rx * 0.15, rx * 0.44 + 1.2, rx * 0.21 + 1.2, -0.55, C.ink)
  g.rotEllipse(p2x + rx * 0.24 + sway * 0.3, p2y - rx * 0.24, rx * 0.48 + 1.2, rx * 0.23 + 1.2, 0.38, C.ink)
  g.rotEllipse(p2x - rx * 0.24, p2y - rx * 0.15, rx * 0.44, rx * 0.21, -0.55, pal.fin)
  g.rotEllipse(p2x + rx * 0.24 + sway * 0.3, p2y - rx * 0.24, rx * 0.48, rx * 0.23, 0.38, pal.body)
  g.ellipse(p2x + rx * 0.34 + sway * 0.3, p2y - rx * 0.23, rx * 0.15, rx * 0.09, pal.light)
}

/**
 * Paint one Blupy (main, mini or thumbnail).
 * options: pal, hat, face, body, eye, mouth, lookX, lookY, armL, armR,
 *          phase, sx, sy, coverEyes, blink, accessoriesOn
 */
function paintBlupy(g, x, y, r, o = {}) {
  const pal = o.pal || PALETTES.cobalt
  const sx = o.sx ?? 1, sy = o.sy ?? 1
  const rx = r * sx, ry = r * sy
  const cy = y - ry - 1
  const phase = o.phase ?? 0
  const hat = o.hat ?? 'none', face = o.face ?? 'none', body = o.body ?? 'none'
  const accessoriesOn = o.accessoriesOn !== false
  const back = !!o.back
  const turn = o.turn ?? 0
  const fx = x + turn * rx * 0.30

  if (accessoriesOn) drawBackAccessory(g, body, x, cy, rx, ry, phase)
  drawTail(g, x, y, rx, ry, pal, phase)

  // body silhouette, shaded right/bottom and lit from upper left
  g.ellipse(x, cy + 0.4, rx + 1.3, ry + 1.9, C.ink)
  g.ellipse(x, cy + 0.3, rx, ry, pal.dark)
  g.ellipse(x - rx * 0.08, cy - ry * 0.05, rx * 0.92, ry * 0.95, pal.body)
  // soft top highlight
  g.ellipse(x - rx * 0.46, cy - ry * 0.55, rx * 0.30, ry * 0.16, pal.light)
  g.ellipse(x - rx * 0.58, cy - ry * 0.57, rx * 0.12, ry * 0.06, 'rgba(255,255,255,0.34)')
  if (!back) {
    // belly
    g.ellipse(x - rx * 0.03, cy + ry * 0.44, rx * 0.57, ry * 0.48, pal.belly)
    g.ellipse(x - rx * 0.29, cy + ry * 0.26, rx * 0.16, ry * 0.10, 'rgba(255,255,255,0.72)')
    const groove = Math.max(1, Math.round(r * 0.07))
    g.rect(x - rx * 0.34, cy + ry * 0.38, rx * 0.68, groove, pal.bellyLine)
    g.rect(x - rx * 0.27, cy + ry * 0.56, rx * 0.54, groove, pal.bellyLine)
    g.rect(x - rx * 0.18, cy + ry * 0.72, rx * 0.36, groove, pal.bellyShade)
    // blush
    g.ellipse(x - rx * 0.62, cy + ry * 0.25, rx * 0.15, ry * 0.075, pal.blush)
    g.ellipse(x + rx * 0.62, cy + ry * 0.25, rx * 0.15, ry * 0.075, pal.blush)
  }
  // blowhole
  g.ellipse(x + rx * 0.02, cy - ry * 0.84, rx * 0.14, ry * 0.065, pal.dark)
  g.ellipse(x + rx * 0.02, cy - ry * 0.84, rx * 0.08, ry * 0.035, C.ink)

  if (accessoriesOn) drawBodyAccessory(g, body, x, cy, rx, ry, phase, pal)

  // flippers
  const armL = o.armL ?? 'rest', armR = o.armR ?? 'rest'
  if (armL !== 'none') drawFlipper(g, flipperGeom(-1, armL, x, cy, rx, ry, phase), pal)
  if (armR !== 'none') drawFlipper(g, flipperGeom(1, armR, x, cy, rx, ry, phase), pal)

  // face (hidden while showing the back of the head in the pirouette)
  if (!back) {
    if (o.blink) drawEyes(g, fx, cy, rx, ry, 'blink', pal, o.lookX ?? 0, o.lookY ?? 0)
    else drawEyes(g, fx, cy, rx, ry, o.eye || 'normal', pal, o.lookX ?? 0, o.lookY ?? 0)
    drawMouth(g, fx, cy, rx, ry, o.mouth || 'smile')
  }

  if (accessoriesOn) {
    if (!back) drawFaceAccessory(g, face, fx, cy, rx, ry)
    const ax = x + turn * rx * 0.08
    drawHat(g, hat, ax, cy, rx, ry, phase)
    if (body === 'star') drawStarCompanion(g, ax, cy, rx, ry, phase)
  }
  // Both flippers close over the whole face (peekaboo/counting), hiding even
  // glasses or a visor until he peeks again.
  if (o.coverEyes) {
    drawFlipper(g, flipperGeom(-1, 'cover', x, cy, rx, ry, phase), pal)
    drawFlipper(g, flipperGeom(1, 'cover', x, cy, rx, ry, phase), pal)
  }
}

/* ------------------------------ small props ------------------------------ */

function drawTinyLaptop(g, x, y, open = 1, color = C.grayDark, screen = C.aqua, glow = true) {
  // open laptop viewed from behind/side; open 0..1
  const h = Math.max(4, Math.round(10 * open))
  g.rect(x - 10, y - h, 20, h + 2, C.ink)
  g.rect(x - 8, y - h + 2, 16, h - 2, color)
  if (open > 0.25) {
    g.rect(x - 6, y - h + 4, 12, Math.max(2, h - 5), screen)
    if (glow) g.rect(x - 4, y - h + 5, 4, 1, 'rgba(255,255,255,0.75)')
  }
  g.rect(x - 12, y + 1, 24, 3, C.ink)
  g.rect(x - 10, y + 1, 20, 1, color)
}

function drawTerminal(g, x, y, phase, accent = C.mint, progress = null) {
  g.rect(x - 22, y - 34, 44, 33, C.ink)
  g.rect(x - 20, y - 32, 40, 29, '#13284a')
  for (let i = 0; i < 3; i++) g.rect(x - 17 + i * 4, y - 29, 2, 2, [C.coral, C.gold, C.mint][i])
  g.rect(x - 17, y - 24, 27, 1, '#2d4d75')
  const lines = 4
  for (let i = 0; i < lines; i++) {
    const t = (phase * 1.8 + i * 0.8) % 5
    const w = Math.max(2, Math.round(6 + 18 * (0.5 + 0.5 * Math.sin(i * 2.2 + Math.floor(phase * 1.8 + i) * 0.4))))
    g.rect(x - 17, y - 21 + i * 5, w, 2, i === lines - 1 ? accent : '#6f95c9')
  }
  g.rect(x - 17 + Math.round(6 + 4 * Math.sin(phase * 8)), y - 1 - 0, 2, 2, accent)
  // stand
  g.rect(x - 4, y - 1, 8, 3, C.ink)
  g.rect(x - 11, y + 2, 22, 3, C.ink)
  g.rect(x - 9, y + 2, 18, 1, C.grayDark)
  if (progress !== null) {
    g.rect(x - 17, y - 6, 34, 2, '#0c1b33')
    g.rect(x - 17, y - 6, Math.round(34 * clamp01(progress)), 2, accent)
  }
}

function drawMagnifier(g, x, y, r, phase) {
  const dx = Math.sin(phase * 1.5) * r * 0.45
  const lensX = x + dx, lensY = y - r * 0.4
  g.ring(lensX, lensY, r * 0.55, r * 0.55, r * 0.20, C.ink)
  g.ring(lensX, lensY, r * 0.55, r * 0.55, r * 0.12, C.gold)
  g.rotEllipse(lensX - r * 0.15, lensY - r * 0.12, r * 0.24, r * 0.12, -0.6, 'rgba(190,240,255,0.52)')
  g.line(lensX + r * 0.38, lensY + r * 0.44, lensX + r * 0.86, lensY + r * 0.95, C.ink, Math.max(2, Math.round(r * 0.2)))
  g.line(lensX + r * 0.40, lensY + r * 0.44, lensX + r * 0.82, lensY + r * 0.88, C.orange, Math.max(1, Math.round(r * 0.1)))
}

function drawBrowserCard(g, x, y, phase, r) {
  const w = r * 4.0, h = r * 2.6
  const bob = Math.sin(phase * 1.4) * 1
  g.rect(x - w / 2 + 1, y - h - 6 + bob + 1, w, h + 6, C.ink)
  g.rect(x - w / 2, y - h - 6 + bob, w, h + 6, C.cloud)
  g.rect(x - w / 2, y - h - 6 + bob, w, 6, C.coralDark)
  g.rect(x - w / 2 + 3, y - h - 4 + bob, 2, 2, C.yellow)
  g.rect(x - w / 2 + 7, y - h - 4 + bob, 2, 2, C.mint)
  g.rect(x - w / 2 + 3, y - h + 3 + bob, w * 0.55, max2(2, r * 0.18), C.navy)
  const scroll = Math.floor(phase * 0.8) % 3
  for (let i = 0; i < 4; i++) {
    const len = w * (0.35 + 0.3 * Math.sin(i * 1.9 + phase * 0.5) ** 2 + 0.15)
    g.rect(x - w / 2 + 3, y - h + 8 + i * 4 + bob - scroll * 0.5, Math.min(w - 6, len), 2, i === 1 ? C.aqua : '#94aacc')
    if (i === 1) g.rect(x - w / 2 + 3, y - h + 8 + i * 4 + bob - scroll * 0.5, Math.min(w - 6, len), 1, C.cyan)
  }
  // little globe tab peeking above
  g.ellipse(x + w * 0.22, y - h - 9 + bob, r * 0.34, r * 0.34, C.ink)
  g.ellipse(x + w * 0.22, y - h - 9 + bob, r * 0.27, r * 0.27, C.aqua)
  g.rect(x + w * 0.22 - 1, y - h - 9 + bob - r * 0.26, 2, r * 0.52, C.ink)
  g.rect(x + w * 0.22 - r * 0.26, y - h - 9 + bob, r * 0.52, 1, C.ink)
}

function max2(v, min) { return Math.max(min, v) }

function drawPage(g, x, y, w, h, phase, accent = C.gold, speed = 1) {
  g.rect(x - w / 2 + 1, y + 1, w, h, 'rgba(4,12,38,0.22)')
  g.rect(x - w / 2, y, w, h, C.ink)
  g.rect(x - w / 2 + 1, y + 1, w - 2, h - 2, '#f9fbff')
  const rows = Math.floor((h - 8) / 5)
  const progress = (phase * 0.55 * speed) % (rows + 1)
  for (let i = 0; i < rows; i++) {
    const reveal = clamp01(progress - i)
    if (reveal <= 0) continue
    const full = w * (0.38 + 0.42 * (0.5 + 0.5 * Math.sin(i * 2.4 + 1.2)))
    g.rect(x - w / 2 + 4, y + 5 + i * 5, Math.max(2, Math.round(full * reveal)), 2, i === 0 ? accent : '#8ca2c4')
  }
}

function drawCodePage(g, x, y, phase, editing = false) {
  const w = 50, h = 34
  g.rect(x - w / 2 + 1, y + 1, w, h, 'rgba(4,12,38,0.25)')
  g.rect(x - w / 2, y, w, h, C.ink)
  g.rect(x - w / 2 + 1, y + 1, w - 2, h - 2, '#0d2143')
  for (let i = 0; i < 5; i++) {
    g.rect(x - w / 2 + 4, y + 5 + i * 5, 3, Math.max(1, (i % 2) + 1), '#496ba8')
  }
  const rows = editing ? 4 : 5
  for (let i = 0; i < rows; i++) {
    let len = Math.round(10 + 20 * (0.5 + 0.5 * Math.sin(i * 1.76 + 0.7)))
    let color = i === 0 ? C.pink : i === 1 ? C.aqua : i === 2 ? C.gold : i === 3 ? C.mint : '#a6c5f5'
    g.rect(x - w / 2 + 10 + (i % 2) * 3, y + 5 + i * 5, len, 2, color)
    if (i === 3 && len > 14) g.rect(x - w / 2 + 10 + 3 + 9, y + 5 + i * 5, Math.max(4, len - 12), 2, C.pink)
  }
  if (editing) {
    const blink = Math.sin(phase * 10) > 0
    g.rect(x - w / 2 + 39, y + 20, 1, 4, blink ? C.yellow : 'transparent')
    // red old line out / green new line in floats near a pencil
    const t = (phase * 0.8) % 2
    g.rect(x + w / 2 + 5, y + 6 + Math.round(Math.sin(phase * 3) * 1), 18, 2, t < 1 ? C.red : C.green)
    g.rect(x + w / 2 + 6, y + 11, 13, 2, t < 1 ? C.green : C.gold)
    g.rect(x + w / 2 + 5, y + 17, 20, 2, C.gold)
  }
}

function paintRoundRect(g, x, y, w, h, radius, color) {
  g.rect(x + radius, y, w - 2 * radius, h, color)
  g.rect(x, y + radius, w, h - 2 * radius, color)
}

/* Rectangular dialogue bubble with a pixel-stepped outline and a tail on its
 * lower-left side, pointing toward the speaker. (x, y) is the top-left. */
function drawSpeechBubble(g, x, y, w, h, tipX, tipY, tailDx = 14, fill = C.cloud, outline = C.ink) {
  const r = 4
  const baseX = x + tailDx
  g.polygon([[baseX - 6, y + h - 6], [baseX + 5, y + h - 6], [tipX, tipY]], outline)
  paintRoundRect(g, x, y, w, h, r, outline)
  paintRoundRect(g, x + 1, y + 1, w - 2, h - 2, r, fill)
  g.polygon([[baseX - 4, y + h - 5], [baseX + 3, y + h - 5], [tipX + 1.3, tipY - 1.2]], fill)
}

function drawThoughtBubble(g, x, y, r, t, dots = 3, color = C.cloud, side = 'right') {
  const appear = easeOut(clamp01(t * 3))
  if (appear <= 0) return
  const bx = x, by = y
  const scale = appear
  // `side` mirrors the cloud and its trail around the anchor point. Scenes
  // with a monitor/page to the right use 'left' so the bubble never collides
  // with the computer while the mascot is thinking.
  const dir = side === 'left' ? -1 : 1
  g.ellipse(bx + dir * r * 0.9, by + r * 0.55, r * 0.16 * scale + 0.6, r * 0.12 * scale + 0.6, C.ink)
  g.ellipse(bx + dir * r * 0.9, by + r * 0.55, r * 0.16 * scale, r * 0.12 * scale, color)
  g.ellipse(bx + dir * r * 1.5, by + r * 0.12, r * 0.24 * scale + 0.7, r * 0.18 * scale + 0.7, C.ink)
  g.ellipse(bx + dir * r * 1.5, by + r * 0.12, r * 0.24 * scale, r * 0.18 * scale, color)
  g.ellipse(bx + dir * r * 2.55, by - r * 0.50, r * 0.98 * scale + 1.2, r * 0.62 * scale + 1.2, C.ink)
  g.ellipse(bx + dir * r * 2.55, by - r * 0.50, r * 0.98 * scale, r * 0.62 * scale, color)
  const count = dots || 3
  for (let i = 0; i < count; i++) {
    const on = Math.sin((t * 5.2 - i * 0.9)) > -0.1
    const dx = (i - (count - 1) / 2) * r * 0.55
    g.ellipse(bx + dir * r * 2.55 + dir * dx, by - r * 0.50, r * 0.13 * scale, r * 0.13 * scale, on ? '#365680' : '#b4c8e8')
  }
}

function drawZzz(g, x, y, t) {
  for (let i = 0; i < 3; i++) {
    const k = ((t * 0.55 + i / 3) % 1)
    const alpha = Math.sin(k * Math.PI)
    if (alpha <= 0.08) continue
    const px = x + i * 9 + k * 18
    const py = y - k * 28
    const s = 2 + i
    g.rect(px, py, s * 3, 1.5, 'rgba(205, 233, 255, ' + (alpha * 0.95) + ')')
    g.line(px + s * 3 - 1, py + 1, px + 1, py + s * 3, 'rgba(205, 233, 255, ' + (alpha * 0.95) + ')', 2)
    g.rect(px + 1, py + s * 3, s * 3, 1.5, 'rgba(205, 233, 255, ' + (alpha * 0.95) + ')')
  }
}

/* engine.js */
function normalizeSettings(raw) {
  const s = { ...DEFAULT_SETTINGS, ...(raw || {}) }
  if (!PALETTES[s.palette]) s.palette = 'cobalt'
  if (!PRESETS.some(p => p.id === s.preset)) s.preset = 'custom'
  if (!HAT_LIST.includes(s.hat) && s.hat !== 'none') s.hat = 'none'
  if (!FACE_LIST.includes(s.face) && s.face !== 'none') s.face = 'none'
  if (!BODY_LIST.includes(s.body) && s.body !== 'none') s.body = 'none'
  if (!SIZE_PX[s.size]) s.size = 'md'
  if (!IDLE_EVERY[s.idleRate]) s.idleRate = 'normal'
  if (!['below', 'above'].includes(s.placement)) s.placement = 'below'
  if (!['left', 'center', 'right'].includes(s.overlayAlign)) s.overlayAlign = 'right'
  if (s.language !== 'auto' && !SELECTABLE_LANGUAGES.includes(s.language)) s.language = 'auto'
  s.minimized = s.minimized === true
  s.maxMinis = Math.max(0, Math.min(5, Number.isFinite(Number(s.maxMinis)) ? Number(s.maxMinis) : 5))
  s.napMinutes = [0, 2, 5, 10].includes(Number(s.napMinutes)) ? Number(s.napMinutes) : 5
  s.motion = ['auto', 'always', 'reduced'].includes(s.motion) ? s.motion : 'auto'
  s.enabled = { ...(raw && raw.enabled && typeof raw.enabled === 'object' ? raw.enabled : {}) }
  return s
}

function loadSettings() {
  try {
    const raw = typeof localStorage !== 'undefined' ? (localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)) : null
    if (raw) return normalizeSettings(JSON.parse(raw))
  } catch {}
  return normalizeSettings(null)
}

function saveSettings(settings) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      localStorage.removeItem(LEGACY_STORAGE_KEY)
    }
  } catch {}
}

// Mini helpers always line up on the left side, nearest the main star first.
// The main mascot moves to MAIN_RIGHT_X whenever any of them is on stage.
const MINI_SLOT_X = [200, 164, 128, 92, 56]
const MAIN_RIGHT_X = 300
const W = 448, H = 60, BASE_Y = 55, MAIN_R = 15, MINI_R = 6

class BlupyEngine {
  constructor(settings, options = {}) {
    this.settings = normalizeSettings(settings)
    this.canvas = options.canvas || null
    this.g = null
    this.reducedQuery = options.reducedQuery || null
    this.nowFn = options.now || (() => Date.now())
    const now = this.nowFn()
    this.phase = 'idle'
    this.running = false
    this.activeTools = new Map()
    this.minis = new Map()
    this.slots = [null, null, null, null, null]
    this.extraMiniCount = 0
    this.lastActivityAt = now
    this.lastOutcome = null
    this.transient = null
    this.idleGag = null
    this.asleep = false
    this.nextIdleAt = now + this.idleBaseMs()
    this.nextBlinkAt = now + 2400 + Math.random() * 2400
    this.blinkUntil = 0
    this.lastIdle = null
    this.arrivalVariant = Math.floor(Math.random() * 4)
    this.greetAt = 0
    this.swarmPulseAt = 0
    this.initialized = false
    if (this.animationOn('arrive')) this.transient = { id: 'arrive', start: now, dur: 1900, variant: this.arrivalVariant }
    if (this.canvas) this.attach(this.canvas)
  }

  attach(canvas) {
    this.canvas = canvas || null
    this.g = canvas ? makePainter(canvas.getContext('2d')) : null
  }

  now() { return this.nowFn() }

  motionAllowed() {
    if (this.settings.motion === 'always') return true
    if (this.settings.motion === 'reduced') return false
    return !(this.reducedQuery && this.reducedQuery.matches)
  }

  animationOn(id) {
    if (id !== 'greet' && id !== 'arrive' && id !== 'done' && id !== 'error' && !TOOL_CATS.includes(id) && !['thinking', 'reasoning', 'reply'].includes(id)) {
      return this.settings.enabled[id] !== false
    }
    return this.settings.enabled[id] !== false
  }

  idleBaseMs() {
    return IDLE_EVERY[this.settings.idleRate] || IDLE_EVERY.normal
  }

  scheduleIdle(now, reset = false) {
    const base = this.idleBaseMs()
    this.nextIdleAt = now + Math.round(base * (0.78 + Math.random() * 0.44))
  }

  noteActivity(now = this.now()) {
    this.lastActivityAt = now
    this.asleep = false
    this.idleGag = null
    this.scheduleIdle(now)
  }

  wake(now = this.now()) {
    const wasAsleep = this.asleep
    this.asleep = false
    this.lastActivityAt = now
    this.scheduleIdle(now)
    return wasAsleep
  }

  setSettings(next) {
    const prev = this.settings
    this.settings = normalizeSettings({ ...prev, ...next })
    const now = this.now()
    if (!this.motionAllowed()) {
      this.idleGag = null
      this.asleep = false
    }
    if (prev.idleRate !== this.settings.idleRate) this.scheduleIdle(now, true)
    if (prev.maxMinis !== this.settings.maxMinis) this.reflowSlots()
    return this.settings
  }

  reflowSlots() {
    // Slots are stable while agents work. If an unslotted mini can take a
    // newly available slot, give it one.
    for (const m of this.minis.values()) {
      if (m.leaving || m.slot >= 0) continue
      const idx = this.slots.findIndex((s, i) => i < this.settings.maxMinis && !s)
      if (idx >= 0) { m.slot = idx; this.slots[idx] = m.id }
    }
  }

  visibleMiniCount() { return [...this.minis.values()].filter(m => !m.leaving).length }

  /** True while at least one mini Blupy is actually drawn on the left. */
  hasMiniOnStage() {
    const limit = this.settings.maxMinis
    for (const m of this.minis.values()) if (m.slot >= 0 && m.slot < limit) return true
    return false
  }

  /** Where the main mascot stands: right while mini helpers are on stage. */
  mainX(defaultX = 224) {
    return this.hasMiniOnStage() ? MAIN_RIGHT_X : defaultX
  }

  activeTransient(now) {
    const tr = this.transient
    if (!tr) return null
    if (now >= tr.start + tr.dur) { this.transient = null; return null }
    return tr
  }

  activeIdleGag(now) {
    const gag = this.idleGag
    if (!gag) return null
    if (now >= gag.start + gag.dur) { this.idleGag = null; this.scheduleIdle(now); return null }
    return gag
  }

  /** Reconcile with the Host snapshot after mount or a dropped event window. */
  hydrate(snapshot, serverNow) {
    if (!snapshot) return
    const now = this.now()
    const skew = Number.isFinite(serverNow) ? serverNow - now : 0
    this.running = !!snapshot.running
    this.phase = snapshot.phase || (this.running ? 'thinking' : 'idle')
    this.activeTools.clear()
    for (const t of snapshot.activeTools || []) {
      const at = now - Math.max(0, (serverNow - t.since) || 0)
      this.activeTools.set(t.id, { id: t.id, name: t.name, cat: t.cat, start: at })
    }
    if (this.activeTools.size > 0) this.phase = 'tool'
    this.lastOutcome = snapshot.lastOutcome || null

    const known = new Set((snapshot.minis || []).map(m => m.id))
    for (const m of [...this.minis.values()]) {
      if (!known.has(m.id) && !m.leaving) { m.leaving = true; m.leaveAt = now }
    }
    for (const m of snapshot.minis || []) {
      if (this.minis.has(m.id)) continue
      this.addMini(m.id, now - Math.max(0, (serverNow - m.since) || 0))
    }
    if (snapshot.lastAt) this.lastActivityAt = now - Math.min(86_400_000, Math.max(0, serverNow - snapshot.lastAt))
    if (this.running || this.activeTools.size > 0 || this.visibleMiniCount() > 0) {
      if (this.transient && ['done', 'error', 'stopped'].includes(this.transient.id)) this.transient = null
      this.asleep = false
    }
    if (!this.initialized) {
      this.initialized = true
      this.nextIdleAt = now + this.idleBaseMs()
    }
  }

  handleEvents(events) {
    if (!Array.isArray(events)) return
    for (const ev of events) this.handleEvent(ev)
  }

  handleEvent(ev) {
    const now = this.now()
    if (!ev || !ev.kind) return
    if (ev.kind === 'turn') {
      if (ev.action === 'start') {
        this.running = true
        this.phase = 'thinking'
        this.activeTools.clear()
        if (this.transient && ['done', 'error', 'stopped'].includes(this.transient.id)) this.transient = null
        this.noteActivity(now)
      } else if (ev.action === 'end') {
        this.running = false
        this.phase = 'idle'
        for (const id of [...this.activeTools.keys()]) this.activeTools.delete(id)
        this.noteActivity(now)
        if (ev.how === 'done' && this.animationOn('done')) {
          this.transient = { id: 'done', start: now, dur: 2300, soft: false }
        } else if (ev.how === 'max-tokens' && this.animationOn('done')) {
          this.transient = { id: 'done', start: now, dur: 2100, soft: true }
        } else if (ev.how === 'error' && this.animationOn('error')) {
          this.transient = { id: 'error', start: now, dur: 3300, failure: ev.failure || 'other' }
        } else if (ev.how === 'stopped' && this.animationOn('done')) {
          this.transient = { id: 'stopped', start: now, dur: 1600, by: ev.by }
        } else if (ev.how === 'blocked' && this.animationOn('error')) {
          this.transient = { id: 'error', start: now, dur: 2600, failure: 'auth' }
        }
      }
    } else if (ev.kind === 'phase') {
      if (ev.phase === 'thinking' || ev.phase === 'reasoning' || ev.phase === 'reply') {
        this.phase = ev.phase
        if (this.running) this.noteActivity(now)
      }
    } else if (ev.kind === 'tool') {
      if (ev.action === 'start') {
        this.activeTools.set(ev.id, { id: ev.id, name: ev.name, cat: ev.cat, start: now })
        this.phase = 'tool'
        if (this.transient && ['done', 'error', 'stopped'].includes(this.transient.id)) this.transient = null
        this.noteActivity(now)
      } else if (ev.action === 'end') {
        this.activeTools.delete(ev.id)
        if (!ev.ok) this.lastOopsAt = now
        if (this.activeTools.size === 0 && this.running) this.phase = 'thinking'
        this.noteActivity(now)
      }
    } else if (ev.kind === 'error') {
      if (this.animationOn('error') && (!this.transient || this.transient.id !== 'error')) {
        this.transient = { id: 'error', start: now, dur: 3300, failure: ev.failure || 'other' }
      }
      this.lastActivityAt = now
    } else if (ev.kind === 'mini') {
      if (ev.action === 'start') {
        this.addMini(ev.id, now)
        if (this.transient && ['done', 'stopped'].includes(this.transient.id)) this.transient = null
        this.noteActivity(now)
      } else if (ev.action === 'end') {
        const m = this.findMini(ev.id)
        if (m && !m.leaving) {
          m.leaving = true
          m.leaveAt = now
          m.ok = ev.ok === true
          m.stopReason = ev.stopReason || (m.ok ? 'completed' : 'error')
        }
        this.noteActivity(now)
      }
    }
  }

  findMini(id) {
    if (this.minis.has(id)) return this.minis.get(id)
    for (const m of this.minis.values()) if (m.id === id) return m
    return null
  }

  addMini(id, startAt = this.now()) {
    let m = this.findMini(id)
    if (m) { m.leaving = false; m.ok = true; return m }
    const idx = this.slots.findIndex((s, i) => i < this.settings.maxMinis && !s)
    m = { id, slot: idx, start: startAt, phase: Math.random() * 6, leaving: false, leaveAt: 0, ok: true, greetAt: 0 }
    if (idx >= 0) this.slots[idx] = id
    else this.extraMiniCount++
    this.minis.set(id, m)
    return m
  }

  removeMini(m) {
    if (!m) return
    this.minis.delete(m.id)
    if (m.slot >= 0 && this.slots[m.slot] === m.id) this.slots[m.slot] = null
    this.reflowSlots()
  }

  /** Click handling: minis first, then the main star. Coordinates are CSS pixels inside the canvas. */
  pokeAt(clientX, clientY, rect) {
    const now = this.now()
    if (!rect || !rect.width || !rect.height) return this.greet(null)
    const lx = (clientX - rect.left) / rect.width * W
    const ly = (clientY - rect.top) / rect.height * H
    for (const m of this.minis.values()) {
      if (m.leaving || m.slot < 0 || m.slot >= this.settings.maxMinis) continue
      const mx = MINI_SLOT_X[m.slot], my = BASE_Y - 9
      if (Math.abs(lx - mx) <= 13 && Math.abs(ly - my) <= 12) {
        m.greetAt = now
        this.wake(now)
        this.lastActivityAt = now
        return { target: 'mini', id: m.id }
      }
    }
    return this.greet(now)
  }

  greet(now = this.now()) {
    const wasAsleep = this.wake(now)
    this.noteActivity(now)
    if (this.animationOn('greet')) this.transient = { id: 'greet', start: now, dur: 2000, woke: wasAsleep }
    this.greetAt = now
    return { target: 'main', woke: wasAsleep }
  }

  /** Start a specific idle now (from the wardrobe preview), even under reduced motion. */
  playIdle(id, ignoreMotion = true) {
    const item = IDLES.find(i => i.id === id)
    if (!item) return false
    const now = this.now()
    this.asleep = false
    this.lastActivityAt = now
    if (this.transient && ['done', 'error', 'stopped', 'greet'].includes(this.transient.id)) this.transient = null
    this.idleGag = { id: item.id, start: now, dur: item.dur }
    this.lastIdle = item.id
    this.nextIdleAt = now + this.idleBaseMs()
    return true
  }

  pickIdle(now) {
    const options = IDLES.filter(i => this.animationOn(i.id) && i.id !== this.lastIdle)
    if (!options.length) {
      const fallback = IDLES.filter(i => this.animationOn(i.id))
      if (!fallback.length) return
      this.lastIdle = fallback[Math.floor(Math.random() * fallback.length)].id
    } else {
      this.lastIdle = options[Math.floor(Math.random() * options.length)].id
    }
    const item = IDLES.find(i => i.id === this.lastIdle)
    this.idleGag = { id: item.id, start: now, dur: item.dur }
  }

  /** Drive time-based behaviour, expiration and idle scheduling. Called every frame. */
  update(now) {
    // Expire minis after their farewell hop / fade.
    for (const m of [...this.minis.values()]) {
      if (m.leaving && now >= m.leaveAt + 1250) this.removeMini(m)
    }
    if (now >= this.nextBlinkAt) {
      this.blinkUntil = now + 130
      this.nextBlinkAt = now + 2600 + Math.random() * 3200
    }
    if (this.transient && now >= this.transient.start + this.transient.dur) this.transient = null
    if (this.idleGag && now >= this.idleGag.start + this.idleGag.dur) {
      this.idleGag = null
      this.scheduleIdle(now)
    }
    const calm = !this.running && this.activeTools.size === 0 && this.visibleMiniCount() === 0 && !this.transient && !this.idleGag
    if (calm && this.motionAllowed() && !this.asleep && this.settings.napMinutes > 0 && now - this.lastActivityAt >= this.settings.napMinutes * 60_000) {
      this.asleep = true
    }
    if (calm && !this.asleep && this.motionAllowed() && !this.idleGag && !this.transient && now >= this.nextIdleAt) {
      this.pickIdle(now)
    }
  }

  /** What to draw right now. Exposed for the ARIA live caption. */
  activity(now = this.now()) {
    const tr = this.activeTransient(now)
    if (tr) return { kind: 'transient', id: tr.id, failure: tr.failure }
    if (this.asleep) return { kind: 'sleep', id: 'sleep' }
    const gag = this.activeIdleGag(now)
    if (gag) return { kind: 'gag', id: gag.id }
    if (this.activeTools.size > 0) {
      const cats = [...this.activeTools.values()].map(t => t.cat)
      const cat = CATEGORY_PRIORITY.find(c => cats.includes(c)) || 'tool'
      return { kind: 'work', id: this.animationOn(cat) ? cat : 'idle' }
    }
    if (this.running) {
      const id = ['reasoning', 'reply'].includes(this.phase) ? this.phase : 'thinking'
      return { kind: 'work', id: this.animationOn(id) ? id : 'idle' }
    }
    if (this.hasMiniOnStage()) return { kind: 'work', id: this.animationOn('agent') ? 'agent' : 'idle' }
    return { kind: 'idle', id: 'idle' }
  }

  render(now = this.now()) {
    if (!this.g) return
    this.update(now)
    this.g.clear()
    renderEngine(this, this.g, now)
  }
}

/* scenes-a.js */
/* Scene helpers and action animations for Blupy. */

const DIGITS = {
  '0': ['111', '101', '101', '101', '111'], '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'], '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'], '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'], '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'], '9': ['111', '101', '111', '001', '111'],
}
function drawDigits(g, text, x, y, color) {
  let cx = x
  for (const ch of String(text)) {
    const rows = DIGITS[ch]
    if (rows) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (rows[r][c] === '1') g.rect(cx + c, y + r, 1, 1, color)
    cx += 4
  }
}

function drawKeyboard(g, cx, y, phase, r = 10) {
  g.rect(cx - r - 2, y - 4, r * 2 + 4, 8, C.ink)
  g.rect(cx - r, y - 3, r * 2, 5, '#243b68')
  const cols = Math.floor(r / 2)
  for (let row = 0; row < 2; row++) for (let c = 0; c < cols; c++) {
    const active = (Math.floor(phase * 7) + c + row * 2) % 5 === 0
    g.rect(cx - r + 2 + c * (r * 2 - 4) / cols, y - 2 + row * 2, Math.max(1, (r * 2 - 4) / cols - 1), 1, active ? C.aqua : '#6786b9')
  }
}

function drawReadPage(g, x, y, phase, w = 52, h = 38) {
  g.rect(x - w / 2 + 1, y + 1, w, h, 'rgba(4,12,38,0.23)')
  g.rect(x - w / 2, y, w, h, C.ink)
  g.rect(x - w / 2 + 1, y + 1, w - 2, h - 2, '#f7faff')
  g.rect(x - w / 2 + 4, y + 4, w * 0.38, 2, '#496087')
  const hi = (phase * 0.55) % 6
  for (let i = 0; i < 6; i++) {
    const yy = y + 9 + i * 4
    if (Math.abs(i - hi) < 0.62) g.rect(x - w / 2 + 3, yy - 1, w - 6, 4, 'rgba(255,209,102,0.65)')
    g.rect(x - w / 2 + 4, yy, Math.round(w * (0.35 + 0.48 * (0.5 + 0.5 * Math.sin(i * 1.8 + 0.4)))), 2, i % 3 === 0 ? '#6a80a8' : '#9aacc9')
  }
  g.rect(x - w / 2, y, Math.max(2, Math.round(w * 0.12)), h, 'rgba(77,107,254,0.22)')
  g.rect(x + w / 2 - 6, y + 6 + Math.round(hi * 4), 2, 4, C.gold)
}

function drawBlueprint(g, x, y, phase) {
  const w = 56, h = 38
  g.rect(x - w / 2 + 1, y + 1, w, h, 'rgba(4,12,38,0.25)')
  g.rect(x - w / 2, y, w, h, C.ink)
  g.rect(x - w / 2 + 1, y + 1, w - 2, h - 2, '#0d3c75')
  for (let i = 1; i < 6; i++) g.rect(x - w / 2 + i * 8, y + 2, 1, h - 4, 'rgba(140,200,255,0.14)')
  for (let i = 1; i < 4; i++) g.rect(x - w / 2 + 2, y + i * 9, w - 4, 1, 'rgba(140,200,255,0.14)')
  const nodes = [[x - 18, y + 11], [x + 4, y + 8], [x + 15, y + 24], [x - 8, y + 25]]
  const pulse = Math.floor(phase * 1.4) % 4
  g.line(...nodes[0], ...nodes[1], C.aqua, 1); g.line(...nodes[1], ...nodes[2], C.aqua, 1)
  g.line(...nodes[0], ...nodes[3], '#6db5ff', 1); g.line(...nodes[3], ...nodes[2], '#6db5ff', 1)
  nodes.forEach((n, i) => {
    g.rect(n[0] - 3, n[1] - 2, 7, 5, C.ink)
    g.rect(n[0] - 2, n[1] - 1, 5, 3, i === pulse ? C.yellow : C.sky)
  })
}

function drawComputer(g, x, y, phase) {
  const w = 62, h = 36
  g.rect(x - w / 2 + 1, y + 1, w, h, 'rgba(4,12,38,0.24)')
  g.rect(x - w / 2, y, w, h, C.ink)
  g.rect(x - w / 2 + 2, y + 2, w - 4, h - 4, '#102243')
  g.rect(x - w / 2 + 5, y + 5, w - 10, 6, '#1e3760')
  for (let i = 0; i < 3; i++) g.rect(x - w / 2 + 8 + i * 4, y + 7, 2, 2, [C.coral, C.gold, C.mint][i])
  const boxes = [[x - 19, y + 16, C.aqua], [x - 3, y + 16, C.pink], [x + 13, y + 16, C.gold], [x - 11, y + 25, C.mint], [x + 8, y + 25, C.sky]]
  boxes.forEach(([bx, by, col], i) => {
    const clicked = Math.floor(phase * 1.3) % boxes.length === i && (phase * 1.3) % 1 < 0.28
    g.rect(bx - 1, by - 1, 12, 9, C.ink)
    g.rect(bx, by, 10, 6, clicked ? C.yellow : col)
    if (clicked) g.rect(bx - 2, by - 2, 14, 10, 'rgba(255,227,110,0.35)')
  })
  const route = [[-18, 19], [-2, 19], [13, 19], [-10, 28], [9, 28]]
  const k = (phase * 1.3) % route.length
  const i0 = Math.floor(k), u = easeInOut(k - i0)
  const p0 = route[i0], p1 = route[(i0 + 1) % route.length]
  const px = Math.round(x + p0[0] + (p1[0] - p0[0]) * u), py = Math.round(y + p0[1] + (p1[1] - p0[1]) * u)
  g.rect(px + 1, py + 1, 6, 6, C.ink); g.rect(px + 1, py + 1, 4, 3, C.white); g.rect(px + 1, py + 3, 3, 2, C.white); g.rect(px + 1, py + 5, 2, 3, C.white); g.rect(px + 3, py + 6, 2, 2, C.white)
  g.rect(x - 4, y + h, 8, 3, C.ink); g.rect(x - 11, y + h + 2, 22, 2, C.ink)
}

// The computer scene is composed around the centre of the canvas. Moving both
// the mascot and the monitor inward keeps him right beside the screen instead
// of leaving a wide empty gap in the middle of the strip.
const COMPUTER_PET_X = 204
const COMPUTER_MONITOR_DX = 70
const COMPUTER_BUBBLE_SIDE = 'left'

// The command scene pairs the keyboard and the star companion with the
// terminal on the right. These positions keep the screen right beside the
// mascot instead of leaving the two clusters stranded at opposite ends.
const COMMAND_PET_X = 192
const COMMAND_TERMINAL_DX = 62

function drawNote(g, x, y, phase, scale = 1) {
  const w = 14 * scale, h = 15 * scale
  const rot = Math.sin(phase * 2.6) * 0.08
  g.rotEllipse(x + 1, y + 1, w * 0.62, h * 0.60, rot, C.ink)
  g.rotEllipse(x, y, w * 0.60, h * 0.57, rot, '#ffe678')
  g.rect(x - w * 0.34, y - h * 0.24, w * 0.64, scale, '#a9852f')
  g.rect(x - w * 0.34, y, w * 0.48, scale, '#a9852f')
  g.rect(x - w * 0.34, y + h * 0.18, w * 0.55, scale, '#a9852f')
  g.rect(x + w * 0.15, y - h * 0.42, w * 0.32, h * 0.32, 'rgba(255,255,255,0.28)')
}

function drawPlane(g, x, y, size, angle = 0) {
  g.rotEllipse(x + 1, y + 1, size * 1.4, size * 0.65, angle, 'rgba(4,12,38,0.25)')
  g.polygon([[x + size * 1.5, y], [x - size * 1.2, y - size * 0.72], [x - size * 0.55, y + size * 0.05]], C.ink)
  g.polygon([[x + size * 1.5, y], [x - size * 1.2, y + size * 0.85], [x - size * 0.55, y + size * 0.05]], C.ink)
  g.polygon([[x + size * 1.3, y], [x - size * 1.05, y - size * 0.52], [x - size * 0.48, y + size * 0.02]], C.cloud)
  g.polygon([[x + size * 1.3, y], [x - size * 1.05, y + size * 0.62], [x - size * 0.48, y + size * 0.02]], '#b9d8ff')
  g.polygon([[x - size * 0.48, y + size * 0.02], [x - size * 0.24, y - size * 0.18], [x - size * 0.16, y + size * 0.12]], '#76b7f2')
}

function drawHourglass(g, x, y, phase, scale = 1) {
  const w = 12 * scale, h = 16 * scale
  g.rect(x - w / 2 - 1, y - h / 2 - 1, w + 2, h + 2, C.ink)
  g.rect(x - w / 2 + 1, y - h / 2 + 1, w - 2, h - 2, 'rgba(207,236,255,0.3)')
  g.rect(x - w / 2 - 1, y - h / 2 - 2, w + 2, 2, C.gold)
  g.rect(x - w / 2 - 1, y + h / 2, w + 2, 2, C.gold)
  if (Math.floor(phase * 0.7) % 2 === 0) {
    g.polygon([[x - w * 0.3, y - h * 0.25], [x + w * 0.3, y - h * 0.25], [x, y + 1]], C.gold)
    g.rect(x - w * 0.28, y + h * 0.32, w * 0.56, Math.max(1, h * 0.08), C.gold)
  } else g.polygon([[x - w * 0.3, y + h * 0.32], [x + w * 0.3, y + h * 0.32], [x, y + 1]], C.gold)
  g.rect(x, y - 1, 1, 4, C.yellow)
}

function drawClock(g, x, y, r, phase) {
  g.ellipse(x, y, r + 1, r + 1, C.ink); g.ellipse(x, y, r, r, C.cloud); g.ellipse(x, y, r * 0.8, r * 0.8, '#e6f3ff')
  const a = phase * 0.8
  g.line(x, y, x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56, C.ink, 1)
  g.line(x, y, x + Math.cos(a * 0.25 - 1.2) * r * 0.4, y + Math.sin(a * 0.25 - 1.2) * r * 0.4, C.ink, 1)
  g.rect(x - 1, y - 1, 2, 2, C.coral)
  for (const side of [-1, 1]) { g.ellipse(x + side * r * 0.62, y - r * 0.82, r * 0.26, r * 0.2, C.ink); g.ellipse(x + side * r * 0.62, y - r * 0.82, r * 0.18, r * 0.12, C.gold) }
}

function drawWarning(g, x, y, phase, color = C.coral) {
  const bob = Math.round(Math.sin(phase * 2.2))
  g.polygon([[x, y - 10 + bob], [x + 11, y + 8 + bob], [x - 11, y + 8 + bob]], C.ink)
  g.polygon([[x, y - 7 + bob], [x + 8, y + 6 + bob], [x - 8, y + 6 + bob]], color)
  g.rect(x - 1, y - 3 + bob, 2, 6, C.ink); g.rect(x - 1, y + 4 + bob, 2, 2, C.ink)
}

function drawLock(g, x, y, phase) {
  y += Math.round(Math.sin(phase * 1.8))
  g.ring(x, y - 6, 6, 7, 2.2, C.ink, Math.PI, Math.PI * 2)
  g.rect(x - 8, y - 6, 3, 6, C.ink); g.rect(x + 5, y - 6, 3, 6, C.ink)
  g.ring(x, y - 6, 6, 7, 1.2, C.gray, Math.PI, Math.PI * 2)
  g.rect(x - 8, y - 1, 16, 12, C.ink); g.rect(x - 6, y + 1, 12, 8, C.gold); g.rect(x - 4, y + 2, 8, 2, C.yellow)
  g.ellipse(x, y + 4, 1.4, 1.8, C.ink); g.rect(x - 1, y + 5, 2, 2, C.ink)
}

function drawSignal(g, x, y, phase, offline = true) {
  const col = offline ? C.red : C.aqua
  g.ellipse(x, y + 7, 1.7, 1.7, col)
  for (let i = 1; i <= 3; i++) {
    const rr = i * 4.2
    const on = offline ? i === 1 : Math.floor(phase * 2.2) % 3 + 1 >= i
    g.ring(x, y + 7, rr, rr, 1.7, on ? col : 'rgba(109,135,180,0.4)', Math.PI, Math.PI * 2)
  }
  if (offline) { g.line(x - 8, y - 6, x + 8, y + 13, C.ink, 3); g.line(x - 7, y - 6, x + 7, y + 11, C.red, 1.5) }
}

function drawGear(g, x, y, phase, color = C.aqua) {
  const rot = phase * 1.2
  g.ellipse(x, y, 7, 7, C.ink)
  for (let i = 0; i < 8; i++) {
    const a = rot + i * Math.PI / 4
    g.rect(x + Math.cos(a) * 6.2 - 1, y + Math.sin(a) * 6.2 - 1, 2, 2, color)
  }
  g.ellipse(x, y, 5.6, 5.6, C.ink); g.ellipse(x, y, 4.8, 4.8, color); g.ellipse(x, y, 2.1, 2.1, C.ink)
  g.ring(x, y, 3.7, 3.7, 0.8, 'rgba(255,255,255,0.36)', -2.2, -0.6)
}

function drawFireworks(g, cx, cy, t) {
  const colors = [C.gold, C.aqua, C.pink, C.mint, C.coral, C.yellow]
  for (let i = 0; i < 10; i++) {
    const ang = i / 10 * Math.PI * 2 + 0.22
    const dist = 8 + easeOut(t) * 27 + (i % 3) * 3
    const alpha = clamp01(1.25 - t * 1.15)
    if (alpha <= 0.02) continue
    g.ctx.globalAlpha = alpha
    const x = cx + Math.cos(ang) * dist, y = cy + Math.sin(ang) * dist * 0.62
    if (i % 2 === 0) drawSpark(g, x, y, i % 4 === 0 ? 2 : 1, colors[i % colors.length])
    else { g.ellipse(x, y, 1.5, 1.5, colors[i % colors.length]); g.ellipse(x, y, 0.7, 0.7, C.white) }
    g.ctx.globalAlpha = 1
  }
}

/* ------------------------------ subagents -------------------------------- */

function drawMiniLaptop(g, mx, now, phase, m) {
  const leaving = m.leaving
  g.rect(mx - 9, 53, 18, 3, C.ink)
  g.rect(mx - 8, 49, 16, 6, C.ink)
  g.rect(mx - 7, 48, 14, 6, leaving ? (m.ok ? '#0d4a3d' : '#50162e') : '#102e52')
  if (leaving) {
    if (m.ok) {
      g.rect(mx - 4, 49, 2, 2, C.green); g.rect(mx - 2, 51, 2, 1, C.green); g.rect(mx, 49, 2, 3, C.green); g.rect(mx + 2, 48, 2, 2, C.green)
    } else {
      g.line(mx - 4, 49, mx + 4, 53, C.red, 2); g.line(mx + 4, 49, mx - 4, 53, C.red, 2)
    }
  } else {
    g.rect(mx - 6, 50, 3 + Math.round(2 + 2 * Math.sin(phase * 2.1)), 1, C.aqua)
    g.rect(mx - 6, 51, 4 + Math.round(3 + 2 * Math.sin(phase * 1.4 + 1)), 1, C.mint)
    g.rect(mx + 2 + Math.sin(phase * 3) * 2, 50, 2, 2, C.yellow)
  }
}

function drawMini(g, m, now, pal, settings) {
  const enter = clamp01((m.start === undefined ? 1 : (now - m.start) / 330))
  const leave = m.leaving ? clamp01((now - m.leaveAt) / 1250) : 0
  if (m.leaving && leave >= 1) return
  const mx = MINI_SLOT_X[m.slot]
  let y = BASE_Y + (1 - easeOut(enter)) * 13
  let alpha = easeOut(enter)
  const phase = now * 0.003 + m.phase
  const greet = m.greetAt && now - m.greetAt < 950
  let eye = 'normal', mouth = 'smile', armL = 'mid', armR = 'mid', shake = 0
  let thumbs = 0
  if (m.leaving) {
    if (m.ok) {
      // Job well done: stay by the laptop (which now shows a green check),
      // pop a clear thumbs-up with the right flipper, savour a tiny proud
      // bounce, and only then float away.
      const exit = easeInOut(clamp01((leave - 0.42) / 0.30))
      const bounce = Math.sin(clamp01(leave / 0.42) * Math.PI) * 1.1
      y -= exit * 13 + bounce
      alpha = 1 - clamp01((leave - 0.58) / 0.36)
      thumbs = easeOut(clamp01(leave / 0.16))
      eye = leave < 0.72 ? 'happy' : 'closed'
      mouth = leave < 0.72 ? 'happy' : 'smile'
      armL = leave < 0.46 ? 'up' : 'rest'
      armR = 'up'
    } else {
      const out = easeInOut(clamp01(leave / 0.58))
      y -= out * 12
      alpha = 1 - clamp01((leave - 0.42) / 0.48)
      if (m.stopReason === 'aborted') { eye = 'closed'; mouth = 'flat'; armL = 'rest'; armR = 'rest' }
      else { eye = 'sad'; mouth = 'frown'; armL = 'rest'; armR = 'rest'; shake = Math.sin(now * 0.05) * 0.7 }
    }
  } else {
    y += Math.sin(now * 0.005 + m.phase * 2) * 0.6
    if (enter < 1) { armL = 'up'; armR = 'up'; eye = 'happy' }
    else if (greet) { eye = 'happy'; mouth = 'happy'; armR = 'wave'; armL = 'rest' }
    else if (Math.sin(now * 0.0019 + m.phase) > 0.92) eye = 'focus'
  }
  g.ctx.globalAlpha = Math.max(0, Math.min(1, alpha))
  paintBlupy(g, mx + shake, y, MINI_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye, mouth, armL, armR, phase: phase + Math.sin(now * 0.002 + m.phase) * 0.6 })
  drawMiniLaptop(g, mx + shake, now, phase, m)
  if (thumbs > 0.01) {
    // rises from the raised right flipper instead of simply popping into place
    const rise = Math.round((1 - thumbs) * 4)
    drawThumbsUpHand(g, mx + shake + 2, Math.round(y) - 35 + rise, pal)
  }
  if (m.leaving && m.ok && leave < 0.9) {
    drawSpark(g, mx - 12 - leave * 5, y - 10 - leave * 4, 1, C.gold)
    drawSpark(g, mx + 16 + leave * 4, y - 22 - leave * 4, 1, C.aqua)
  }
  g.ctx.globalAlpha = 1
}

function renderMiniLayer(engine, g, now, pal) {
  const settings = engine.settings
  if (settings.maxMinis <= 0) return
  for (const m of engine.minis.values()) if (m.slot >= 0 && m.slot < settings.maxMinis) drawMini(g, m, now, pal, settings)
}

function drawSwarm(engine, g, now) {
  const active = [...engine.minis.values()].filter(m => !m.leaving)
  const settings = engine.settings
  if (settings.maxMinis <= 0 || active.length <= settings.maxMinis) return
  const text = String(active.length)
  // Sits above the mini team on the left, clear of the main star and of the
  // controls in the top-left corner.
  const cx = 160, cy = 10
  g.ellipse(cx + 1, cy + 1, 16, 9, 'rgba(4,12,38,0.35)'); g.ellipse(cx, cy, 16, 9, C.ink); g.ellipse(cx, cy, 14.3, 7.4, '#10284b')
  g.rect(cx - 16, cy - 9, 32, 2, C.cyan)
  drawDigits(g, text, cx - (text.length * 4 - 1) / 2 - 3, cy - 4, C.aqua)
  for (let i = 0; i < active.length; i++) {
    const a = now * 0.003 + i / active.length * Math.PI * 2
    const ox = cx + Math.cos(a) * 25, oy = cy + Math.sin(a) * 12
    g.ellipse(ox, oy, 2.1, 2.1, C.ink); g.ellipse(ox, oy, 1.3, 1.3, i % 2 ? C.aqua : C.gold)
  }
}

/* ---------------------------- calm and action ----------------------------- */

function drawIdle(engine, g, now, pal) {
  const settings = engine.settings
  const moving = engine.motionAllowed()
  const x = engine.mainX(224)
  const y = BASE_Y + (moving ? Math.sin(now * 0.0024) * 0.5 : 0)
  paintBlupy(g, x, y, MAIN_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye: now < engine.blinkUntil ? 'blink' : 'normal', mouth: 'smile', armL: 'rest', armR: 'rest', phase: now * 0.0018, lookX: Math.sin(now * 0.0008) * 0.15 })
  if (moving) {
    const k = (now % 5600) / 5600
    if (k < 0.62) drawBubble(g, x + 1 + Math.sin(k * 8) * 2.5, y - 32 - k * 16, 1.2 + k * 1.4, 0.82 * (1 - k * 0.7))
  }
}

function drawSleep(engine, g, now, pal) {
  const settings = engine.settings
  const moving = engine.motionAllowed()
  const x = engine.mainX(224)
  const y = BASE_Y + 1 + (moving ? Math.sin(now * 0.0015) * 0.45 : 0)
  paintBlupy(g, x, y, MAIN_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye: 'sleepy', mouth: 'o', armL: 'rest', armR: 'rest', phase: now * 0.0006 })
  if (moving) drawZzz(g, x + 28, 31, now * 0.00055)
  const k = moving ? (now % 4000) / 4000 : 0.4
  const br = Math.sin(k * Math.PI) * 3.8
  if (br > 0.5) drawBubble(g, x + 4 + br * 0.8, 26 - br * 0.6, br, 0.74)
}

function drawWork(engine, g, now, pal, kind) {
  const settings = engine.settings
  const phase = now * 0.0018
  const a = { pal, hat: settings.hat, face: settings.face, body: settings.body }
  switch (kind) {
    case 'thinking': {
      // An unmistakable "I am thinking" beat: bobbing weight shifts, a
      // tapping flipper under the chin and a pulsing thought cloud with
      // orbiting ideas. All motion is driven by `now`, so it never stalls.
      const beat = now * 0.006
      const bob = Math.abs(Math.sin(beat * 1.7)) * 2.4
      const tilt = Math.sin(beat * 0.85) * 2.2
      const base = engine.mainX(214)
      const shift = base - 214
      const x = base + tilt
      const y = BASE_Y - bob + Math.sin(beat * 0.7) * 0.7
      paintBlupy(g, x, y, MAIN_R, {
        ...a, eye: 'normal', mouth: 'flat',
        armL: 'rest', armR: Math.sin(beat * 3.2) > 0 ? 'head' : 'mid',
        lookX: 0.7, lookY: -0.9, phase: phase + beat * 0.5,
      })
      const thinkT = (now % 3600) / 1000
      drawThoughtBubble(g, x + 20, y - 26, MAIN_R, thinkT, 3 + (Math.floor(now / 600) % 2 === 0 ? 1 : 0), C.cloud)
      // Three idea sparks orbit the cloud; a small gear keeps turning nearby.
      for (let i = 0; i < 3; i++) {
        const ang = now * 0.0034 + i * (Math.PI * 2 / 3)
        const sx = 270 + shift + Math.cos(ang) * 21
        const sy = 21 + Math.sin(ang) * 8
        const pulse = 0.55 + 0.45 * Math.abs(Math.sin(now * 0.006 + i * 1.3))
        const col = i === 0 ? C.gold : i === 1 ? C.aqua : C.pink
        drawSpark(g, sx, sy, pulse > 0.78 ? 2 : 1, col, pulse)
        if (pulse > 0.72) drawSpark(g, sx, sy, 0, C.white, 1)
      }
      drawGear(g, 246 + shift + Math.sin(now * 0.0021) * 1.5, 42, phase * 2.4, C.aqua)
      // tiny thought bubbles drifting up from his blowhole
      for (let i = 0; i < 2; i++) {
        const k = ((now % 2600) / 2600 + i * 0.46) % 1
        drawBubble(g, x + 1 + Math.sin(k * 7 + i) * 5, y - 36 - k * 12, 1.3 + k * 1.2, (1 - k) * 0.7)
      }
      break
    }
    case 'reasoning': {
      const x = engine.mainX(192)
      const thinkBeat = now * 0.007
      // Code page and laptop sit to the right: keep the bubble on the left.
      drawThoughtBubble(g, x - 28, 25 + Math.sin(thinkBeat * 0.6) * 1.2, MAIN_R, (now % 4200) / 1050, 4, C.cloud, 'left')
      drawCodePage(g, x + 96, 14, phase, false)
      // scrolling "reading" highlight on the code page
      const scan = (now * 0.018) % 24
      g.rect(x + 73, 14 + scan, 28, 1, 'rgba(255,227,110,0.72)')
      drawTinyLaptop(g, x, 52, 1, '#3f5990', C.aqua)
      const typeBeat = Math.sin(thinkBeat * 2.6) > 0
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.004) * 1.3 - Math.abs(Math.sin(thinkBeat * 0.5)) * 1.3, MAIN_R, {
        ...a, eye: 'focus', mouth: 'flat',
        armL: typeBeat ? 'mid' : 'up', armR: typeBeat ? 'up' : 'mid',
        lookX: 0.6, lookY: -0.7, phase: phase * 1.4,
      })
      for (let i = 0; i < 3; i++) {
        const ang = now * 0.0038 + i * (Math.PI * 2 / 3)
        drawSpark(g, x - 53 + Math.cos(ang) * 17, 20 + Math.sin(ang) * 7, i === 0 ? 1 : 0, i % 2 ? C.aqua : C.gold, 0.6 + 0.4 * Math.sin(now * 0.007 + i))
      }
      drawGear(g, x + 128 + Math.sin(now * 0.0024) * 1.5, 42, phase * 2.8, C.sky)
      break
    }
    case 'reply': {
      const x = engine.mainX(196)
      drawPage(g, x + 98, 11, 60, 42, phase, C.gold, 1.3)
      drawTinyLaptop(g, x, 52, 1, '#3f5990', C.aqua)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.008) * 0.7, MAIN_R, { ...a, eye: 'normal', mouth: 'smile', armL: 'mid', armR: 'mid', lookX: 0.9, phase: phase * 2 })
      break
    }
    case 'command': {
      const x = engine.mainX(COMMAND_PET_X)
      const terminalX = x + COMMAND_TERMINAL_DX
      drawTerminal(g, terminalX, 43, phase, C.mint)
      drawKeyboard(g, x, 53, phase, 11)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.013) * 0.8, MAIN_R, { ...a, eye: 'focus', mouth: 'flat', armL: 'mid', armR: 'mid', lookX: 1, phase: phase * 2.1 })
      const k = (now % 1400) / 1400
      if (k < 0.35) drawSpark(g, terminalX + 10, 18, 1, C.mint, 1 - k * 2.5)
      break
    }
    case 'edit': {
      const x = engine.mainX(184)
      drawCodePage(g, x + 96, 14, phase, true)
      drawTinyLaptop(g, x, 52, 1, '#3f5990', C.aqua)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.006) * 0.7, MAIN_R, { ...a, eye: 'focus', mouth: 'smile', armL: 'mid', armR: 'mid', lookX: 1, phase })
      const px = x + 72, py = 24 + Math.round(Math.sin(phase * 2.5) * 3)
      g.rotEllipse(px + 1, py + 1, 8, 2.2, -0.68, C.ink); g.rotEllipse(px, py, 8, 2.2, -0.68, C.gold)
      g.rotEllipse(px - 6.8, py + 5.7, 2.3, 2.2, -0.68, C.coral); g.rotEllipse(px + 7.8, py - 6.6, 2.2, 2.2, -0.68, C.pink)
      break
    }
    case 'read': {
      const x = engine.mainX(178)
      drawReadPage(g, x + 112, 13, phase, 56, 39)
      drawMagnifier(g, x + 25, 26, 14, phase)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.003) * 0.6, MAIN_R, { ...a, eye: 'focus', mouth: 'smile', armL: 'rest', armR: 'up', lookX: 1, lookY: 0.2, phase })
      break
    }
    case 'web': {
      const x = engine.mainX(176)
      drawBrowserCard(g, x + 112, 34, phase, 15)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.0035) * 0.6, MAIN_R, { ...a, eye: 'normal', mouth: 'o', armL: 'rest', armR: 'up', lookX: 1, lookY: -0.4, phase: phase * 0.7 })
      const dx = Math.round(x + 98 + Math.sin(now * 0.002) * 10), dy = Math.round(28 + Math.cos(now * 0.0026) * 6)
      g.rect(dx + 1, dy + 1, 5, 5, C.ink); g.rect(dx + 1, dy + 1, 3, 3, C.white); g.rect(dx + 1, dy + 4, 2, 2, C.white)
      break
    }
    case 'computer': {
      const x = engine.mainX(COMPUTER_PET_X)
      // A thought bubble may accompany computer work; it lives on the left so
      // it can never collide with the monitor, mouse or their highlights.
      drawThoughtBubble(g, x - 17, BASE_Y - 29 + Math.sin(now * 0.002) * 0.8, MAIN_R, (now % 4200) / 1050, 3, C.cloud, COMPUTER_BUBBLE_SIDE)
      drawComputer(g, x + COMPUTER_MONITOR_DX, 14, now * 0.0012)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.003) * 0.6, MAIN_R, { ...a, eye: 'focus', mouth: 'flat', armL: 'rest', armR: 'mid', lookX: 1, phase })
      const mx = x + 27, my = 46 + Math.round(Math.sin(now * 0.008) * 0.8)
      g.ellipse(mx, my, 4.6, 6.3, C.ink); g.ellipse(mx, my, 3.6, 5.2, C.cloud); g.rect(mx, my - 4, 1, 3, C.ink); g.rect(mx - 1, my - 1, 2, 1, C.aqua)
      break
    }
    case 'mail': {
      const x = engine.mainX(180)
      // With minis the star relocates to the right; shorten the flight path so
      // the letter still takes off beside him and never leaves the stage.
      const flightStart = engine.hasMiniOnStage() ? x + 20 : 260
      const flightSpan = engine.hasMiniOnStage() ? 104 : 150
      const cyc = (now % 1850) / 1850
      for (let i = 1; i <= 5; i++) {
        const k = cyc - i * 0.045
        if (k < 0) continue
        g.ctx.globalAlpha = (1 - i / 6) * 0.7
        drawSpark(g, flightStart + k * flightSpan, 44 - Math.sin(k * Math.PI) * 28 - k * 9, i % 2 ? 1 : 0, i % 2 ? C.cloud : C.aqua)
        g.ctx.globalAlpha = 1
      }
      drawPlane(g, flightStart + cyc * flightSpan, 44 - Math.sin(cyc * Math.PI) * 28 - cyc * 9, 6.2, -0.14 - Math.sin(cyc * Math.PI) * 0.28)
      paintBlupy(g, x, BASE_Y + Math.abs(Math.sin(now * 0.006)) * 1.5, MAIN_R, { ...a, eye: 'happy', mouth: 'happy', armL: 'rest', armR: 'wave', lookX: 1, phase: phase * 2 })
      break
    }
    case 'schedule': {
      const x = engine.mainX(180)
      drawClock(g, x + 112, 20, 11, now * 0.001)
      drawNote(g, x + 12, 29 + Math.sin(now * 0.005) * 0.8, phase, 1)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.004) * 0.6, MAIN_R, { ...a, eye: 'normal', mouth: 'flat', armL: 'rest', armR: 'head', lookX: 0.8, lookY: -0.6, phase })
      break
    }
    case 'plan': {
      const x = engine.mainX(180)
      drawBlueprint(g, x + 112, 12, now * 0.0015)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.004) * 0.6, MAIN_R, { ...a, eye: 'focus', mouth: 'smile', armL: 'rest', armR: 'up', lookX: 1, lookY: -0.2, phase })
      if (Math.sin(now * 0.006) > 0.1) { g.ellipse(x + 22, 20, 4.2, 4.8, C.ink); g.ellipse(x + 22, 20, 3.3, 3.8, C.yellow); g.rect(x + 20, 24, 4, 2, C.grayDark); drawSpark(g, x + 31, 17, 1, C.gold); drawSpark(g, x + 13, 17, 1, C.gold) }
      break
    }
    case 'agent': {
      const x = engine.mainX(224)
      const active = [...engine.minis.values()].filter(m => !m.leaving && m.slot >= 0 && m.slot < settings.maxMinis)
      let look = 0
      if (active.length) look = Math.sign(active.reduce((s, m) => s + MINI_SLOT_X[m.slot], 0) / active.length - x)
      const choose = Math.sin(now * 0.0022) > 0
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.0036) * 0.7, MAIN_R, { ...a, eye: 'normal', mouth: active.length ? 'smile' : 'o', armL: 'rest', armR: active.length && choose ? 'mid' : active.length ? 'up' : 'rest', lookX: look || 0.3, lookY: active.length ? 0.3 : -0.5, phase })
      if (active.length) {
        const bx = x + 31, by = 30
        g.rect(bx - 7, by - 9, 14, 18, C.ink); g.rect(bx - 6, by - 8, 12, 16, '#f7e9bc'); g.rect(bx - 3, by - 10, 6, 3, C.grayDark)
        g.rect(bx - 4, by - 4, 3, 2, C.green); g.rect(bx - 4, by + 1, 3, 2, C.gold); g.rect(bx, by - 4, 6, 1, C.grayDark); g.rect(bx, by + 1, 6, 1, C.grayDark)
        drawSpark(g, bx + 16, by - 12 + Math.sin(now * 0.004) * 1.5, 1, C.gold)
      }
      break
    }
    case 'wait': {
      const x = engine.mainX(196)
      drawHourglass(g, x + 76, 24, phase, 0.9)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.003) * 0.5, MAIN_R, { ...a, eye: 'normal', mouth: 'flat', armL: 'rest', armR: 'rest', lookX: 0.6, lookY: -0.5, phase })
      for (let i = 0; i < 3; i++) { const on = (Math.floor(now / 260) + i) % 3 === 0; g.rect(x + 58 + i * 7, 27, 3, 2, on ? C.gold : 'rgba(134,159,201,0.45)') }
      break
    }
    case 'present': {
      const x = engine.mainX(192), gx = x + 82, gy = 34 + Math.round(Math.sin(now * 0.004) * 1.5)
      g.rect(gx - 11, gy - 8, 22, 20, C.ink); g.rect(gx - 9, gy - 6, 18, 16, C.gold); g.rect(gx - 9, gy - 6, 18, 5, C.yellow); g.rect(gx - 2, gy - 6, 4, 16, C.coral)
      g.rect(gx - 6, gy - 12, 5, 6, C.ink); g.rect(gx + 1, gy - 12, 5, 6, C.ink); g.rect(gx - 5, gy - 11, 4, 4, C.coral); g.rect(gx + 1, gy - 11, 4, 4, C.coral)
      drawSpark(g, gx - 17, gy - 8, 1, C.gold); drawSpark(g, gx + 17, gy + 2, 1, C.aqua)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.004) * 0.6, MAIN_R, { ...a, eye: 'happy', mouth: 'happy', armL: 'rest', armR: 'up', lookX: 0.8, phase })
      break
    }
    default: {
      const x = engine.mainX(192)
      drawGear(g, x + 86, 22, phase, C.aqua)
      paintBlupy(g, x, BASE_Y + Math.sin(now * 0.004) * 0.6, MAIN_R, { ...a, eye: 'focus', mouth: 'smile', armL: 'rest', armR: 'up', lookX: 0.8, lookY: -0.5, phase })
      break
    }
  }
}

/* scenes-b.js */
/* One-shot scenes and the frame dispatcher. */

function drawDone(engine, g, now, pal, tr) {
  const settings = engine.settings
  const p = clamp01((now - tr.start) / tr.dur)
  const soft = tr.soft === true
  const hop = Math.abs(Math.sin(p * Math.PI * (soft ? 1 : 2))) * (soft ? 3.2 : 7.5)
  const x = engine.mainX(224)
  g.ellipse(x, BASE_Y + 1.5, 17 - hop * 0.4, 2.2 - hop * 0.1, `rgba(81,191,255,${0.14 + hop * 0.025})`)
  if (!soft) {
    drawFireworks(g, x, 31, p)
    const cols = [C.aqua, C.gold, C.pink, C.mint, C.coral]
    const alpha = clamp01(1 - Math.max(0, p - 0.65) * 2.5)
    if (alpha > 0.02) {
      g.ctx.globalAlpha = alpha
      for (let i = 0; i < 14; i++) {
        const fx = x + Math.cos(i * 137.5) * (38 + (i % 5) * 6)
        const fy = 6 + ((p * 48 + i * 7) % 44)
        g.rect(fx, fy + Math.sin(now * 0.006 + i) * 2, 2, i % 3 === 0 ? 2 : 3, cols[i % cols.length])
      }
      g.ctx.globalAlpha = 1
    }
  }
  paintBlupy(g, x, BASE_Y - hop, MAIN_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye: soft ? 'sleepy' : 'happy', mouth: soft ? 'yawn' : 'happy', armL: soft ? 'rest' : hop > 1 ? 'up' : 'mid', armR: soft ? 'rest' : hop > 1 ? 'up' : 'mid', phase: now * 0.0028 })
  if (soft) drawZzz(g, x + 25, BASE_Y - 22, (now - tr.start) / 1000 * 0.7)
  else {
    const fade = 1 - Math.max(0, p - 0.55) * 2
    const k = clamp01(p / 0.55)
    drawSpark(g, x - 30 - k * 8, 24 - k * 8, k > 0.2 ? 2 : 1, C.gold, fade)
    drawSpark(g, x + 31 + k * 7, 20 - k * 6, k > 0.2 ? 2 : 1, C.aqua, fade)
    drawSpark(g, x + 18, 18 - k * 9, 1, C.yellow, fade)
    drawSpark(g, x - 18, 17 - k * 8, 1, C.pink, fade)
  }
}

function drawGreet(engine, g, now, pal, tr) {
  const settings = engine.settings
  const p = clamp01((now - tr.start) / tr.dur)
  const bounce = Math.abs(Math.sin(p * Math.PI * 2.4)) * (p < 0.86 ? 2.2 : 0)
  const x = engine.mainX(224)
  paintBlupy(g, x, BASE_Y - bounce, MAIN_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye: p > 0.42 && p < 0.62 ? 'wink' : 'happy', mouth: 'happy', armL: 'rest', armR: p < 0.86 ? 'wave' : 'rest', phase: now * 0.003 })
  for (let i = 0; i < 3; i++) {
    const k = clamp01((p - i * 0.13) / 0.62)
    if (k <= 0 || k >= 1) continue
    g.ctx.globalAlpha = Math.sin(k * Math.PI)
    drawHeart(g, x + 34 + i * 11 + Math.sin(k * 6 + i) * 4, 19 - k * 17 - i * 2, i === 1 ? 2 : 1, i === 1 ? C.rose : C.pink, C.ink)
    g.ctx.globalAlpha = 1
  }
  drawSpark(g, x - 26, 22 - p * 8, 1, C.gold, Math.sin(p * Math.PI))
  if (tr.woke) drawSpark(g, x - 38, 30, 1, C.aqua, Math.sin(p * Math.PI))
}

function drawStopped(engine, g, now, pal, tr) {
  const settings = engine.settings
  const p = clamp01((now - tr.start) / tr.dur)
  const x = engine.mainX(224)
  paintBlupy(g, x, BASE_Y + Math.sin(p * Math.PI * 2) * 0.5, MAIN_R, { pal, hat: settings.hat, face: settings.face, body: settings.body, eye: p < 0.5 ? 'normal' : 'blink', mouth: 'flat', armL: 'rest', armR: 'rest', phase: now * 0.0015 })
  const k = clamp01(p / 0.8)
  g.ctx.globalAlpha = (1 - k) * 0.65
  g.ellipse(x + 24 + k * 12, 37 - k * 8, 4 + k * 2, 2.4 + k, C.cloud)
  g.ellipse(x + 19 + k * 12, 38 - k * 6, 2.3 + k, 1.8 + k, C.cloud)
  g.ctx.globalAlpha = 1
}

function drawError(engine, g, now, pal, tr) {
  const settings = engine.settings
  const p = clamp01((now - tr.start) / tr.dur)
  const failure = tr.failure || 'other'
  const x = engine.mainX(200)
  const a = { pal, hat: settings.hat, face: settings.face, body: settings.body }
  if (failure === 'limit') {
    drawKeyboard(g, x, 55, 0, 13)
    paintBlupy(g, x, BASE_Y + 1, MAIN_R, { ...a, eye: 'sleepy', mouth: 'flat', armL: 'mid', armR: 'mid', phase: now * 0.0005 })
    drawZzz(g, x + 24, 28, p * 2.3)
    drawClock(g, x + 93, 24, 11, now * 0.001)
    return
  }
  if (failure === 'network' || failure === 'timeout' || failure === 'server') {
    drawSignal(g, x + 92, 15, now * 0.002, failure === 'network')
    if (failure !== 'network') {
      g.ellipse(x + 92, 27, 12, 7, C.ink); g.ellipse(x + 88, 25, 6, 5, C.cloud); g.ellipse(x + 96, 24, 7, 6, C.cloud); g.ellipse(x + 94, 28, 10, 4, C.cloud)
      for (let i = 0; i < 3; i++) {
        const ang = now * 0.004 + i * Math.PI * 2 / 3
        g.ellipse(x + 92 + Math.cos(ang) * 17, 27 + Math.sin(ang) * 10, 1.8, 1.8, i === Math.floor((now * 0.004 / (Math.PI * 2 / 3)) % 3) ? C.gold : C.aqua)
      }
    }
    const shake = failure === 'network' ? Math.round(Math.sin(now * 0.02) * 0.6) : 0
    paintBlupy(g, x + shake, BASE_Y + Math.sin(now * 0.005) * 0.8, MAIN_R, { ...a, eye: 'sad', mouth: 'frown', armL: 'rest', armR: 'rest', lookX: failure === 'network' ? -0.5 : 0.6, lookY: -0.4, phase: now * 0.0018 })
    const k = (now % 1200) / 1200
    if (k < 0.6) { g.ctx.globalAlpha = 1 - k / 0.6; g.ellipse(x + 17, 27 + k * 8, 1.5, 2.2, C.aqua); g.rect(x + 16, 24 + k * 8, 1, 2, C.aqua); g.ctx.globalAlpha = 1 }
    return
  }
  if (failure === 'auth' || failure === 'blocked') {
    drawLock(g, x + 88, 24, now * 0.002)
    paintBlupy(g, x, BASE_Y + Math.sin(now * 0.005) * 0.6, MAIN_R, { ...a, eye: 'sad', mouth: 'frown', armL: 'rest', armR: 'rest', lookX: 0.8, lookY: -0.5, phase: now * 0.0018 })
    return
  }
  const shake = Math.round(Math.sin(now * 0.025) * 1.1)
  drawWarning(g, x + 88, 24, now * 0.002)
  paintBlupy(g, x + shake, BASE_Y + Math.abs(Math.sin(now * 0.009)) * 0.7, MAIN_R, { ...a, eye: 'swirl', mouth: 'wavy', armL: 'rest', armR: 'mid', lookX: 0.3, phase: now * 0.0018 })
  for (let i = 0; i < 3; i++) {
    const ang = now * 0.004 + i * Math.PI * 2 / 3
    drawSpark(g, x + Math.cos(ang) * 13, 18 + Math.sin(ang) * 3.5, 1, i === 0 ? C.gold : C.aqua, 0.85)
  }
}

function drawArrive(engine, g, now, pal, tr) {
  const settings = engine.settings
  const p = clamp01((now - tr.start) / tr.dur)
  const v = tr.variant ?? 0
  const x = engine.mainX(224)
  const phase = now * 0.0018
  const a = { pal, hat: settings.hat, face: settings.face, body: settings.body, phase }
  if (v === 0) {
    const y = BASE_Y + (1 - easeOut(clamp01(p / 0.45))) * 18
    paintBlupy(g, x, y, MAIN_R, { ...a, eye: p < 0.42 ? 'wide' : 'happy', mouth: p < 0.42 ? 'o' : 'smile', armL: p < 0.42 ? 'up' : 'rest', armR: p < 0.42 ? 'up' : 'rest' })
    if (p < 0.75) for (let i = 0; i < 4; i++) drawBubble(g, x + Math.cos(i * 1.8 + p * 6) * (22 + p * 18), BASE_Y - 4 - Math.abs(Math.sin(p * 6 + i)) * 18 * (1 - p), 1.5 + (i % 2) * 0.9, (1 - p) * 0.8)
  } else if (v === 1) {
    const xx = x - (1 - easeOut(clamp01(p / 0.42))) * 70
    paintBlupy(g, xx, BASE_Y, MAIN_R, { ...a, eye: p < 0.45 ? 'focus' : 'happy', mouth: p < 0.45 ? 'smile' : 'happy', armL: p < 0.5 ? 'rest' : 'wave', armR: 'rest', lookX: p < 0.45 ? 1 : 0 })
    for (let i = 0; i < 4; i++) { const k = clamp01(p * 1.8 - i * 0.1); g.rect(xx - 22 - k * 30 - i * 4, BASE_Y - 2 - (i % 2) * 3, 9, 1.5, `rgba(123,232,255,${(1 - k) * 0.55})`) }
  } else if (v === 2) {
    paintBlupy(g, x, BASE_Y - (1 - easeOut(clamp01(p / 0.5))) * 26, MAIN_R, { ...a, eye: p < 0.45 ? 'wide' : 'happy', mouth: p < 0.45 ? 'o' : 'happy', armL: 'up', armR: 'up' })
    if (p > 0.42 && p < 0.85) {
      const k = (p - 0.42) / 0.43
      for (let i = -3; i <= 3; i++) if (i) drawSpark(g, x + i * (7 + k * 7), BASE_Y + 2 - Math.abs(i) * k * 5, 1, i % 2 ? C.aqua : C.sky, 1 - k)
    }
  } else {
    if (p < 0.55) {
      for (let i = 0; i < 8; i++) {
        const ang = i / 8 * Math.PI * 2 + p * 2, k = p / 0.55, rr = (1 - k) * 30 + 8
        drawSpark(g, x + Math.cos(ang) * rr * 1.2, 35 + Math.sin(ang) * rr * 0.7, i % 2 ? 1 : 2, [C.aqua, C.gold, C.pink, C.mint][i % 4], Math.sin(k * Math.PI) + 0.2)
      }
    }
    if (p > 0.28) {
      g.ctx.globalAlpha = easeOut(clamp01((p - 0.28) / 0.22))
      paintBlupy(g, x, BASE_Y, MAIN_R, { ...a, eye: 'happy', mouth: 'happy', armL: 'rest', armR: 'wave' })
      g.ctx.globalAlpha = 1
    }
  }
}

function renderEngine(engine, g, now) {
  const settings = engine.settings
  const pal = PALETTES[settings.palette] || PALETTES.cobalt
  renderMiniLayer(engine, g, now, pal)
  const act = engine.activity(now)
  if (act.kind === 'transient') {
    const tr = engine.transient
    if (tr.id === 'done') drawDone(engine, g, now, pal, tr)
    else if (tr.id === 'greet') drawGreet(engine, g, now, pal, tr)
    else if (tr.id === 'error') drawError(engine, g, now, pal, tr)
    else if (tr.id === 'stopped') drawStopped(engine, g, now, pal, tr)
    else drawArrive(engine, g, now, pal, tr)
  } else if (act.kind === 'sleep') drawSleep(engine, g, now, pal)
  else if (act.kind === 'gag') drawIdleGag(engine, g, now, pal, engine.idleGag)
  else if (act.kind === 'work' && act.id !== 'idle') drawWork(engine, g, now, pal, act.id)
  else drawIdle(engine, g, now, pal)
  drawSwarm(engine, g, now)
}

/* gags.js */
/* 29 small things to do while waiting. */
const WHISPER_WORDS = [
  'pshh', 'pshu-pshi', 'xuxu-xixi', 'tchu-tcha', 'nhacu', 'psipsi',
  'fuix-fuix', 'tchibi', 'shh-shu', 'prrr-prrr', 'bzu-bzu', 'xururu',
  'frru-frri', 'puxu-puxu', 'nhururu',
]

// Little Zzz for the yawn: smaller than the sleep ones so they look like they
// are drifting out of the mouth as the yawn stretches.
function drawSleepyZzz(g, x, y, t, amount = 1) {
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.50 + i / 3) % 1
    const a = Math.sin(k * Math.PI) * amount
    if (a <= 0.06) continue
    const px = x + i * 4 + k * 11
    const py = y - k * 17 - i * 2
    const s = 1 + i * 0.28
    const col = `rgba(210,235,255,${a * 0.95})`
    g.rect(px, py, s * 3, 1.2, col)
    g.line(px + s * 3 - 0.8, py + 1, px + 1, py + s * 3, col, 1.2)
    g.rect(px + 1, py + s * 3, s * 3, 1.2, col)
  }
}

function drawPocketWatch(g, pivotX, pivotY, swing, r = 8) {
  const wx = pivotX + Math.sin(swing) * 22
  const wy = pivotY + Math.cos(swing) * 22
  const topY = wy - r - 3
  // chain: a dark thread with small golden links catching the light
  g.line(pivotX, pivotY, wx, topY, C.goldDark, 1)
  for (let i = 1; i <= 8; i++) {
    const k = i / 9
    const lx = pivotX + (wx - pivotX) * k
    const ly = pivotY + (topY - pivotY) * k
    g.rect(lx - 0.6, ly - 0.6, 1.5, 1.5, i % 2 ? C.gold : C.yellow)
  }
  // bow, crown and pendant
  g.ring(wx, topY - 2.4, 2.3, 2.3, 1.1, C.ink)
  g.ring(wx, topY - 2.4, 1.8, 1.8, 0.8, C.gold)
  g.rect(wx - 1, topY - 1, 2, 3, C.goldDark)
  g.rect(wx - 0.4, topY - 0.5, 0.8, 2, C.yellow)
  // golden case, warm rim and creamy dial
  g.ellipse(wx, wy, r + 1.1, r + 1.1, C.ink)
  g.ellipse(wx, wy, r + 0.2, r + 0.2, C.goldDark)
  g.ellipse(wx - 0.3, wy - 0.3, r - 0.4, r - 0.4, C.gold)
  g.ellipse(wx - 2.3, wy - 2.6, r * 0.34, r * 0.16, 'rgba(255,255,255,0.45)')
  g.ellipse(wx, wy, r - 2.1, r - 2.1, '#fff6d6')
  g.ring(wx, wy, r - 2.0, r - 2.0, 0.8, C.goldDark)
  // four cardinal hour marks
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    g.rect(wx + dx * (r - 3.4) - 0.5, wy + dy * (r - 3.4) - 0.5, 1.2, 1.2, C.goldDark)
  }
  // ticking hands; the minute hand follows the swing a little
  const minute = swing * 0.85 + 0.4
  const hour = Math.sin(swing) * 0.7 - 1.1
  g.line(wx, wy, wx + Math.sin(minute) * (r - 3.8), wy - Math.cos(minute) * (r - 3.8), C.ink, 1.0)
  g.line(wx, wy, wx + Math.sin(hour) * (r - 5.1), wy - Math.cos(hour) * (r - 5.1), C.goldDark, 1.2)
  g.ellipse(wx, wy, 1.1, 1.1, C.goldDark)
  g.ellipse(wx, wy, 0.5, 0.5, C.yellow)
}

// Pink toothbrush held by the right flipper: drawn after Blupy so the handle
// overlaps the hand. The head scrubs back and forth over the mouth.
function drawToothbrush(g, scrub, x0) {
  const handX = x0 + 11, handY = 45
  const theta = 0.15 + scrub * 0.07
  const hx = handX - Math.cos(theta) * 11.5
  const hy = handY - Math.sin(theta) * 11.5
  const cx = handX - Math.cos(theta) * 4.1
  const cy = handY - Math.sin(theta) * 4.1
  // handle outline, pink body and a lighter highlight
  g.rotEllipse(cx, cy, 7.9, 1.75, theta, C.ink)
  g.rotEllipse(cx, cy, 7.2, 1.1, theta, C.pink)
  g.rotEllipse(cx - Math.cos(theta) * 2.2, cy - Math.sin(theta) * 2.2, 3.0, 0.45, theta, '#ffd9ef')
  // grip dot near the hand
  g.ellipse(handX, handY, 1.2, 1.2, C.white)
  // brush head: white bristle pad attached to the left end of the handle
  g.rotEllipse(hx, hy, 4.3, 2.45, theta, C.ink)
  g.rotEllipse(hx, hy, 3.6, 1.75, theta, C.cloud)
  for (let i = -1; i <= 1; i++) {
    const bx = hx + Math.cos(theta) * i * 1.5
    const by = hy + Math.sin(theta) * i * 1.5
    g.rotEllipse(bx, by, 0.55, 1.45, theta, '#b7e8ff')
  }
  return { hx, hy }
}

function drawScaledDigits(g, text, x, y, color, scale = 2) {
  let cx = x
  for (const ch of String(text)) {
    const rows = DIGITS[ch]
    if (rows) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (rows[r][c] === '1') g.rect(cx + c * scale, y + r * scale, scale, scale, color)
    cx += 4 * scale
  }
}

/* Pixel-art communications portrait for the "Do a barrel roll" reference:
 * an original lavender hare in Blupy's ink-outlined style, with a little
 * green flight collar and an animated mouth/ears/eyes to lip-sync the line. */
function drawBarrelRollRabbit(g, t, voice, talking, blink, perk = 0) {
  const ink = '#0b1730'
  const fur = '#8e9bd7'
  const furShade = '#6673b1'
  const furLight = '#c3cff8'
  const earPink = '#dc93b6'
  const earLight = '#ffd1df'
  const muzzle = '#ffc4a6'
  const muzzleLight = '#ffe1cf'
  const nose = '#c96b77'
  const noseLight = '#f49aa7'
  const eyeWhite = '#f5ffe9'
  const pupil = '#111b3b'
  const green = '#43ad63'
  const greenDark = '#287a4e'
  const greenLight = '#8ce397'
  const brow = '#e4eaff'

  // faint CRT texture on the portrait background
  for (let y = 10; y < 51; y += 3) g.rect(9, y, 43, 1, 'rgba(124,174,205,0.07)')

  const bob = Math.round(Math.sin(t * 0.0085) * 0.55 + (talking ? Math.sin(t * 0.029) * 0.55 : 0))
  const twitch = Math.sin(t * 0.0042) * 0.035 + (talking ? Math.sin(t * 0.028) * 0.022 : 0) + Math.sin(perk * Math.PI) * 0.11 * (talking ? 0 : 1)

  // long hare ears behind the head
  const earY = 19.2 + bob
  for (const side of [-1, 1]) {
    const ex = 30.5 + side * 12.05
    const angle = side * (0.105 - twitch * 0.8)
    g.rotEllipse(ex, earY, 5.85, 10.8, angle, ink)
    g.rotEllipse(ex, earY, 4.75, 9.75, angle, fur)
    g.rotEllipse(ex - side * 0.6, earY - 2.5, 2.1, 5.2, angle, 'rgba(202,216,255,0.38)')
    g.rotEllipse(ex + side * 0.15, earY + 0.9, 2.25, 6.3, angle, earPink)
    g.rotEllipse(ex - 0.4, earY - 1.6, 0.95, 2.8, angle, 'rgba(255,224,235,0.62)')
  }

  // round fuzzy head, lit from upper left like Blupy
  const hy = 33.7 + bob
  g.ellipse(30.5, hy + 0.3, 16.5, 17.5, ink)
  g.ellipse(30.5, hy, 15.35, 16.35, fur)
  g.ellipse(26.4, hy - 4.4, 9.3, 10.1, 'rgba(205,220,255,0.34)')
  g.ellipse(40.2, hy + 6.5, 6.1, 8.4, 'rgba(64,80,150,0.28)')
  g.ellipse(24.3, hy - 9.6, 3.4, 1.7, 'rgba(240,245,255,0.35)')

  // big peach muzzle
  g.ellipse(30.5, 41.25 + bob, 13.9, 10.8, ink)
  g.ellipse(30.5, 41.05 + bob, 13.0, 9.9, muzzle)
  g.ellipse(25.0, 37.7 + bob, 5.3, 2.7, 'rgba(255,235,220,0.58)')
  g.ellipse(37.5, 40.5 + bob, 4.3, 5.2, 'rgba(228,150,125,0.25)')
  for (const [fx, fy] of [[21.5, 41.9], [19.8, 43.5], [22.4, 44.0], [39.5, 41.9], [41.2, 43.5], [38.6, 44.0]]) {
    g.rect(Math.round(fx), Math.round(fy + bob), 1, 1, 'rgba(181,109,94,0.62)')
  }

  // talking mouth: opens on each typed syllable, closed gentle smile otherwise
  const level = clamp01(voice)
  if (level > 0.08) {
    const mh = 0.75 + level * 2.55
    g.ellipse(30.5, 46.55 + bob, 3.15, mh, ink)
    if (level > 0.22) g.ellipse(30.5, 46.95 + bob + level * 0.55, 1.65, Math.max(0.25, mh * 0.38), '#ff8ca2')
  } else {
    g.rect(30, 44 + bob, 2, 3, ink)
    g.rect(27, 46 + bob, 4, 1, ink)
    g.rect(31, 46 + bob, 4, 1, ink)
    g.rect(26, 45 + bob, 1, 1, ink)
    g.rect(35, 45 + bob, 1, 1, ink)
  }

  // pink nose with a tiny shine, slight sniffing wobble
  const ny = 42.0 + bob + Math.sin(t * 0.0065) * 0.18
  g.ellipse(30.5, ny, 3.8, 2.75, ink)
  g.ellipse(30.5, ny - 0.15, 3.05, 2.05, nose)
  g.ellipse(29.45, ny - 0.65, 1.35, 0.7, noseLight)

  // bright eyes glancing toward the message
  const ey = 31.35 + bob
  for (const side of [-1, 1]) {
    const ex = 30.5 + side * 6.55
    g.ellipse(ex, ey, 4.0, 4.25, ink)
    if (blink) {
      g.ellipse(ex, ey, 3.3, 3.55, fur)
      g.line(ex - 2.4, ey + 0.25, ex + 2.4, ey + 0.25, ink, 1.15)
    } else {
      g.ellipse(ex, ey, 3.15, 3.4, eyeWhite)
      const px = ex + 0.9, py = ey + (talking ? 0.25 : 0.05)
      g.ellipse(px, py, 1.4, 1.78, pupil)
      g.rect(Math.round(px - 0.65), Math.round(py - 1.0), 1, 1, '#ffffff')
    }
  }

  // bushy pale brows lift while he speaks and when he lands the punchline
  const lift = (talking ? 0.28 : 0) + Math.sin(perk * Math.PI) * 0.55
  for (const side of [-1, 1]) {
    const bx = 30.5 + side * 6.55
    const by = ey - 5.55 - lift
    g.rotEllipse(bx, by, 4.45, 1.65, side * 0.16, '#4e5d99')
    g.rotEllipse(bx - side * 0.15, by - 0.28, 3.9, 1.02, side * 0.16, brow)
  }

  // green flight collar / shoulders, clipped to the portrait bottom
  g.polygon([[8, 51.8], [8, 50], [12, 48.2], [17, 47.1], [44, 47.1], [49, 48.2], [53, 50], [53, 51.8]], ink)
  g.polygon([[10, 51.5], [10.5, 49.7], [13.5, 48.6], [19, 48], [42, 48], [47.5, 48.6], [50.5, 49.7], [51, 51.5]], green)
  g.rect(15, 49, 9, 1, greenLight)
  g.rect(37, 49, 9, 1, greenLight)
  g.rect(28, 48, 5, 1, greenDark)
  g.rect(29, 49, 3, 2, greenDark)
}

/* Beat sheet (seconds) for the "Do a barrel roll" mini-scene. */
const BARREL_BEATS = {
  jumpStart: 0.05, jumpDur: 0.38,
  panelOpen: 0.44, typeStart: 0.58, typeInterval: 0.082,
  nodStart: 2.15, nodDur: 0.86,
  vanish: 3.08, puffDur: 0.28,
  returnStart: 3.30, returnDur: 0.40,
  rollStart: 3.78, rollDur: 1.08,
  duration: 5.6,
}

/* Draws the left-hand rabbit comm link, its typed dialogue and the vanish
 * puff. Blupy himself is animated separately in the gag case so he can flee,
 * listen, nod, come back and barrel-roll around it. */
function drawBarrelRollUi(g, elapsed) {
  const B = BARREL_BEATS
  const LINE1 = 'Do a barrel', LINE2 = 'roll!'
  const PHRASE = LINE1 + ' ' + LINE2

  if (elapsed < 0.16) {
    // The link pops in with a tiny sparkle burst around the frame.
    const a = 1 - elapsed / 0.16
    for (let i = 0; i < 7; i++) {
      const ang = -2.7 + i * 0.78
      drawSpark(g, 30 + Math.cos(ang) * (31 + elapsed * 25), 30 + Math.sin(ang) * (32 + elapsed * 20), i % 2 ? 1 : 0, [C.gold, C.aqua, C.cloud][i % 3], a * 0.95)
    }
  }
  if (elapsed >= B.vanish) {
    const pf = clamp01((elapsed - B.vanish) / B.puffDur)
    if (pf < 1) {
      const a = 1 - pf
      for (let i = 0; i < 12; i++) {
        const ang = i / 12 * Math.PI * 2 + (i % 2) * 0.16
        const rr = 13 + pf * 26 + (i % 3) * 3
        drawSpark(g, 30 + Math.cos(ang) * rr * 1.12, 30 + Math.sin(ang) * rr * 0.82, i % 3 === 0 ? 1 : 0, [C.aqua, C.gold, C.cloud, C.pink][i % 4], a * 0.95)
      }
      for (let i = 0; i < 5; i++) {
        const ang = i * 1.37 + pf * 1.2
        drawBubble(g, 30 + Math.cos(ang) * (10 + pf * 20), 30 + Math.sin(ang) * (10 + pf * 17), 1.1 + pf * 1.5, a * 0.55, '#eefaff', '#8fd6ff')
      }
    }
    return
  }

  // portrait frame: pale bevel like the game's comm window
  g.rect(3, 3, 55, 54, '#0a1628')
  g.rect(4, 4, 53, 52, '#d9e0f6')
  g.rect(5, 5, 51, 50, '#b8c3e4')
  g.rect(6, 6, 49, 48, '#8593c1')
  g.rect(7, 7, 47, 46, '#0a1628')
  g.rect(8, 8, 45, 44, '#0e2138')

  const shown = Math.min(PHRASE.length, Math.floor(Math.max(0, elapsed - B.typeStart) / B.typeInterval))
  const completeAt = B.typeStart + PHRASE.length * B.typeInterval
  const completed = shown >= PHRASE.length
  const typing = elapsed >= B.typeStart && !completed
  const charPhase = typing ? ((elapsed - B.typeStart) % B.typeInterval) / B.typeInterval : 0
  const voice = typing ? Math.pow(Math.max(0, Math.sin(charPhase * Math.PI)), 0.75) : 0
  const blink = !typing && ((elapsed > 0.27 && elapsed < 0.39) || (elapsed > 2.50 && elapsed < 2.62))
  const perk = completed ? clamp01(1 - (elapsed - completeAt) / 0.36) : 0
  drawBarrelRollRabbit(g, elapsed, voice, typing, blink, perk)

  if (elapsed >= B.panelOpen) {
    // compact dialogue box leaves the right side free for Blupy
    paintRoundRect(g, 61, 5, 296, 50, 4, '#07161d')
    paintRoundRect(g, 62, 6, 294, 48, 4, '#123b3a')
    g.rect(68, 7, 282, 1, 'rgba(158,233,193,0.18)')
    for (let y = 11; y < 53; y += 3) g.rect(65, y, 288, 1, 'rgba(4,19,22,0.16)')

    const line = (text, y) => {
      if (!text) return
      drawPixelText(g, text, 74, y + 2, 'rgba(3,15,20,0.92)', 4, 2)
      drawPixelText(g, text, 72, y, '#f4ffe8', 4, 2)
    }
    const visible1 = LINE1.slice(0, Math.min(shown, LINE1.length))
    const visible2 = LINE2.slice(0, Math.max(0, Math.min(LINE2.length, shown - LINE1.length - 1)))
    line(visible1, 9)
    line(visible2, 31)

    // blinking caret while typing, then a little prompt arrow
    if (!completed) {
      if (Math.floor(elapsed * 12) % 2 === 0) {
        let prefix, cy
        if (shown < LINE1.length + 1) { prefix = visible1; cy = 29 }
        else { prefix = visible2; cy = 51 }
        const spaced = prefix.endsWith(' ')
        const cx = 72 + (prefix ? pixelTextWidth(spaced ? prefix.trimEnd() : prefix, 4, 2) + (spaced ? 14 : 6) : 0)
        g.rect(cx, cy, 12, 3, '#8ff5b3')
      }
    } else if (Math.floor(elapsed * 4) % 2 === 0) {
      g.rect(334, 42, 12, 2, '#8ff5b3')
      g.rect(336, 44, 8, 2, '#8ff5b3')
      g.rect(338, 46, 4, 2, '#8ff5b3')
    }
  }
}

function drawIdleGag(engine, g, now, pal, gag) {
  const settings = engine.settings
  const dt = now - gag.start
  const p = clamp01(dt / gag.dur)
  const t = dt / 1000
  const env = Math.sin(p * Math.PI)
  const x0 = 224
  const base = { pal, hat: settings.hat, face: settings.face, body: settings.body, phase: now * 0.0018 }
  const D = (x, y, pose) => paintBlupy(g, x, y, MAIN_R, { ...base, ...pose })
  switch (gag.id) {
    case 'bolhas': {
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.7, { eye: 'happy', mouth: 'o', lookX: 0.2, lookY: -0.8 })
      for (let i = 0; i < 11; i++) {
        const side = i % 2 === 0 ? 1 : -1
        const k = (t * 0.44 + i * 0.137) % 1
        // Each bubble leaves the mouth area, drifts outward and keeps rising
        // until the top, growing slightly and wobbling as it climbs.
        const drift = side * (3 + k * 24 + k * k * 8) + Math.sin(i * 2.3 + k * 10) * (1.2 + k * 3)
        const bx = x0 + 2 + drift
        const by = 44 - k * 42
        const fadeIn = clamp01(k / 0.09), fadeOut = clamp01((1 - k) / 0.18)
        const alpha = Math.min(fadeIn, fadeOut) * 0.93
        const r = (1.0 + (i % 4) * 0.42 + k * 1.85) * (0.94 + 0.06 * Math.sin(now * 0.009 + i))
        drawBubble(g, bx, by, r, alpha)
        // A tiny trailing bubble reinforces the upward stream.
        if (i % 3 === 0 && k > 0.12) drawBubble(g, bx - side * (r + 1.4), by + r * 0.85 + k * 2.4, r * 0.38, alpha * 0.85)
        if (i === 2 && k > 0.82) {
          g.ctx.globalAlpha = clamp01((k - 0.82) / 0.1) * fadeOut
          drawSpark(g, bx + r * 0.35, by - r * 0.35, 1, C.white)
          g.ctx.globalAlpha = 1
        }
      }
      break
    }
    case 'espirro': {
      const build = p < 0.38 ? easeInOut(p / 0.38) : 0
      const bt = p >= 0.38 && p < 0.72 ? (p - 0.38) / 0.34 : 0
      const shake = bt > 0 ? Math.sin(now * 0.06) * (1 - bt) * 2.2 : 0
      D(x0 + shake, BASE_Y + (bt > 0 ? 1.5 : 0) - build * 1.2, { eye: p < 0.38 ? 'focus' : bt > 0 ? 'happy' : 'normal', mouth: p < 0.38 ? 'flat' : bt > 0 ? 'open' : 'smile', armL: bt > 0 ? 'up' : 'rest', armR: bt > 0 ? 'up' : 'rest', lookY: p < 0.38 ? -0.8 : 0 })
      if (p < 0.38) drawSpark(g, x0 + 24, 18, 1, C.gold, build)
      if (bt > 0) {
        for (let i = 0; i < 10; i++) { const a = -0.8 - i * 0.18, k = easeOut(bt); drawBubble(g, x0 + 1 + Math.cos(a) * (10 + k * 48), 24 + Math.sin(a) * (4 + k * 25), 1.2 + (i % 3) * 0.8, (1 - bt) * 0.92) }
        g.ctx.globalAlpha = (1 - bt) * 0.8
        for (let i = 0; i < 7; i++) g.rect(x0 + (9 + i * 5 + bt * 8) * 0.8 + 4, 24 - i * 1.3, 4, 1.5, C.sky)
        g.ctx.globalAlpha = 1
      }
      break
    }
    case 'bocejo': {
      const yawn = burst(p, 0.5, 0.40)
      const stretching = yawn > 0.22
      D(x0, BASE_Y + Math.sin(now * 0.002) * 0.5 + yawn * 0.8, {
        eye: yawn > 0.24 ? 'sleepy' : 'normal',
        mouth: yawn > 0.24 ? 'yawn' : 'smile',
        armR: stretching ? 'stretchBack' : 'rest',
        armL: yawn > 0.30 ? 'nearMouth' : 'rest',
        lookY: -0.3,
      })
      if (yawn > 0.16) {
        const zAmount = clamp01((yawn - 0.12) * 2.2)
        drawSleepyZzz(g, x0 + 24, 32, t * 1.05, zAmount)
        g.ellipse(x0 - 16, 30 + (1 - yawn) * 2, 1.2, 1.8, C.aqua)
        g.rect(x0 - 17, 28 + (1 - yawn) * 2, 1, 2, C.aqua)
      }
      break
    }
    case 'alongamento': {
      const up = p < 0.55 ? Math.sin(p / 0.55 * Math.PI) : Math.max(0, Math.sin((p - 0.55) / 0.45 * Math.PI)) * 0.35
      paintBlupy(g, x0, BASE_Y, MAIN_R, { ...base, eye: p < 0.16 ? 'normal' : p < 0.82 ? 'happy' : 'normal', mouth: p < 0.16 ? 'smile' : p < 0.82 ? 'yawn' : 'smile', armL: p > 0.14 && p < 0.82 ? 'up' : 'rest', armR: p > 0.14 && p < 0.82 ? 'up' : 'rest', lookY: -0.6, sx: 1 - 0.09 * up, sy: 1 + 0.15 * up })
      for (let i = 0; i < 4; i++) { const a = -2.5 + i * 0.45, rr = 23 + i * 3; drawSpark(g, x0 + Math.cos(a) * rr, 33 + Math.sin(a) * rr * 0.6, 1, i % 2 ? C.aqua : C.gold, up * 0.85) }
      break
    }
    case 'dancinha': {
      const s = Math.sin(dt * 0.007)
      D(x0 + Math.round(s * 5), BASE_Y - Math.abs(s) * 2.2, { eye: 'happy', mouth: 'happy', armL: s > 0 ? 'up' : 'mid', armR: s > 0 ? 'mid' : 'up', lookX: s * 0.6 })
      const danceGlyphs = ['eighth', 'treble', 'beamed']
      const danceCols = [C.pink, C.gold, C.aqua]
      for (let i = 0; i < 3; i++) {
        const k = (p * 1.3 + i * 0.28) % 1
        const kind = danceGlyphs[i]
        const gh = MUSIC_GLYPHS[kind].length
        drawMusicGlyph(g, kind, x0 - 28 - i * 13 - k * 6 + Math.sin(k * 7 + i) * 1.2, 32 - gh - k * 14, danceCols[i], 1)
      }
      g.ctx.globalAlpha = 0.22 + 0.16 * Math.abs(s); g.ellipse(x0, BASE_Y + 1, 27 + Math.abs(s) * 3, 3, C.aqua); g.ctx.globalAlpha = 1
      break
    }
    case 'cantarola': {
      D(x0, BASE_Y - Math.abs(Math.sin(dt * 0.006)) * 2.2, { eye: 'happy', mouth: p < 0.8 ? 'o' : 'smile', armL: 'mid', armR: 'up', lookY: -0.3 })
      const singGlyphs = ['beamed', 'treble', 'eighth', 'half']
      const singCols = [C.gold, C.pink, C.aqua, C.mint]
      const singX = [-64, -49, -36, -27]
      for (let i = 0; i < 4; i++) {
        const k = (p * 1.15 + i * 0.22) % 1
        const kind = singGlyphs[i]
        const gh = MUSIC_GLYPHS[kind].length
        drawMusicGlyph(g, kind, x0 + singX[i] + Math.sin(k * 7 + i) * 1.5 - k * 4, 35 - gh - k * 16, singCols[i], 1)
      }
      break
    }
    case 'olha_lados': {
      const dir = Math.sin(dt * 0.0028) > 0 ? 1 : -1
      D(x0, BASE_Y + Math.sin(now * 0.0024) * 0.4, { eye: 'normal', mouth: 'smile', lookX: dir * 1.3, lookY: 0.1 })
      drawSpark(g, x0 + dir * 32, 30, 1, C.sky, 0.8); drawSpark(g, x0 - dir * 28, 36, 1, C.gray, 0.45)
      break
    }
    case 'piscadinha': {
      const wink = p > 0.18 && p < 0.78
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: wink ? 'wink' : 'normal', mouth: wink ? 'happy' : 'smile', face: wink ? 'none' : settings.face, lookX: 0.2 })
      if (wink) drawSpark(g, x0 + 27, 29 + Math.sin(now * 0.012) * 1.5, 2, C.gold, Math.sin(clamp01((p - 0.18) / 0.6) * Math.PI))
      break
    }
    case 'careta': {
      const silly = burst(p, 0.5, 0.42)
      D(x0 + (silly > 0.4 ? Math.sin(now * 0.03) * 0.8 : 0), BASE_Y - silly * 1.2, { eye: silly > 0.3 ? 'wide' : 'normal', mouth: silly > 0.3 ? 'tongue' : 'smile', lookX: silly > 0.3 ? 0 : 0.2, armL: silly > 0.4 ? 'up' : 'rest', armR: silly > 0.4 ? 'up' : 'rest' })
      if (silly > 0.15) drawSpark(g, x0 + 29, 24, 1, C.pink, silly)
      break
    }
    case 'peixinho': {
      const fx = 40 + clamp01(p / 0.92) * 360, fy = 30 + Math.sin(p * Math.PI * 3) * 10
      g.ellipse(fx, fy, 6.5, 4.2, C.ink); g.ellipse(fx, fy, 5.4, 3.2, C.orange); g.ellipse(fx - 1, fy - 1, 2.2, 1.2, C.yellow)
      const wag = Math.sin(now * 0.02) * 1.6
      g.polygon([[fx - 5, fy], [fx - 11, fy - 4 + wag], [fx - 11, fy + 4 + wag]], C.ink)
      g.polygon([[fx - 5, fy], [fx - 10, fy - 2.5 + wag * 0.8], [fx - 10, fy + 2.5 + wag * 0.8]], C.coral)
      g.rect(fx + 2, fy - 1, 1.5, 1.5, C.ink); g.ellipse(fx + 4, fy - 3, 1.2, 1.2, C.pink)
      for (let i = 0; i < 3; i++) { const k = (p * 1.5 + i * 0.3) % 1; drawBubble(g, fx + 7 + k * 8, fy - 4 - k * 7, 1.2, (1 - k) * 0.8) }
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: p < 0.86 ? 'wide' : 'happy', mouth: p < 0.86 ? 'smile' : 'happy', lookX: Math.max(-1.4, Math.min(1.4, (fx - x0) / 65)), armL: fx < x0 ? 'mid' : 'rest', armR: fx > x0 ? 'mid' : 'rest' })
      break
    }
    case 'agua_viva': {
      const k = clamp01(p / 0.95), jx = 55 + k * 330, jy = 23 + Math.sin(p * Math.PI * 2.4) * 6, pulse = 0.84 + 0.16 * Math.sin(now * 0.011)
      for (let i = 0; i < 4; i++) g.line(jx - 6 + i * 4, jy + 2, jx - 7 + i * 4 + Math.sin(now * 0.006 + i) * 2, jy + 9 + (i % 2) * 2, 'rgba(255,157,222,0.72)', 1)
      g.ellipse(jx, jy, 9 * pulse, 7, 'rgba(255,143,215,0.32)')
      g.ellipse(jx, jy, 7.4 * pulse, 5.2, C.ink); g.ellipse(jx, jy, 6.4 * pulse, 4.3, C.pink); g.ellipse(jx - 2, jy - 1.5, 2.2, 1.2, '#ffd9ef')
      g.rect(jx - 3, jy + 1, 1.5, 1.5, C.ink); g.rect(jx + 2, jy + 1, 1.5, 1.5, C.ink)
      for (let i = 0; i < 3; i++) drawSpark(g, jx + Math.sin(k * 30 + i * 3) * 16, jy + Math.cos(k * 24 + i * 2) * 10, 1, C.sky, env * 0.8)
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: 'sparkle', mouth: 'o', lookX: Math.max(-1.3, Math.min(1.3, (jx - x0) / 65)), lookY: -0.6, armL: jx < x0 ? 'up' : 'rest', armR: jx > x0 ? 'up' : 'rest' })
      break
    }
    case 'arco_iris': {
      const k = burst(p, 0.52, 0.46)
      D(x0, BASE_Y + Math.sin(now * 0.004) * 0.5, { eye: p < 0.22 ? 'wide' : 'happy', mouth: p < 0.22 ? 'o' : 'happy', lookY: -0.8, armL: p > 0.3 && p < 0.75 ? 'up' : 'rest', armR: p > 0.3 && p < 0.75 ? 'up' : 'rest' })
      if (k > 0) {
        const cols = [C.coral, C.orange, C.gold, C.green, C.aqua, C.purple]
        for (let band = 0; band < cols.length; band++) {
          const R = 28 - band * 2.5
          for (let a = Math.PI * 1.08; a <= Math.PI * 1.92; a += 0.035) {
            if ((a - Math.PI * 1.08) / (Math.PI * 0.84) > k) continue
            g.rect(x0 + 1 + Math.cos(a) * R, 27 + Math.sin(a) * R * 0.78, 1.5, 1.5, cols[band])
          }
        }
        drawSpark(g, x0 - 28 * k, 27 + Math.sin(k * 3) * 2, 1, C.cloud, k); drawSpark(g, x0 + 29 * k, 27 + Math.cos(k * 3) * 2, 1, C.cloud, k)
      }
      break
    }
    case 'estrela': {
      const k = clamp01(p / 0.72), sx = 60 + k * 290, sy = 12 + Math.sin(k * Math.PI) * 7
      D(x0, BASE_Y - Math.sin(p * Math.PI) * 0.8, { eye: p > 0.28 && p < 0.82 ? 'sparkle' : 'normal', mouth: p > 0.28 && p < 0.82 ? 'happy' : 'smile', lookX: k < 0.75 ? 1 : 0.2, lookY: -1, armR: p > 0.36 && p < 0.8 ? 'up' : 'rest' })
      if (p < 0.82) {
        g.ctx.globalAlpha = 1 - clamp01((p - 0.62) / 0.2)
        for (let i = 1; i <= 9; i++) g.rect(sx - i * 4.2, sy - i * 1.8, Math.max(1, 4 - i * 0.3), Math.max(1, 2 - i * 0.15), i < 3 ? C.yellow : `rgba(255,227,110,${1 - i / 11})`)
        starPath(g, sx, sy, 6, 2.8, 5, -Math.PI / 2 + now * 0.002, C.gold); starPath(g, sx, sy, 4.5, 2.1, 5, -Math.PI / 2 + now * 0.002, C.yellow)
        g.ctx.globalAlpha = 1
      } else drawSpark(g, x0 + 30, 22, 2, C.gold, Math.sin((p - 0.82) / 0.18 * Math.PI))
      break
    }
    case 'esconde': {
      const counting = p >= 0.10 && p <= 0.72
      const count = Math.min(4, 1 + Math.floor((p - 0.10) / 0.15))
      D(x0, BASE_Y + (counting ? Math.sin(now * 0.004) * 0.4 : 0), {
        eye: counting ? 'normal' : 'happy',
        mouth: counting ? 'smile' : 'happy',
        coverEyes: counting,
        lookX: counting ? 0 : (p > 0.72 ? 0.3 : -0.2),
      })
      if (counting) {
        const bx = x0 + 20, by = 6, bw = 42, bh = 23
        drawSpeechBubble(g, bx, by, bw, bh, bx - 1, by + bh + 9, 12)
        const nw = 6, dotsW = 10, contentW = nw + 4 + dotsW
        const tx = bx + Math.round((bw - contentW) / 2)
        const ty = by + 7
        drawScaledDigits(g, String(count), tx, ty, C.ink, 2)
        for (let i = 0; i < 3; i++) g.rect(tx + nw + 4 + i * 4, ty + 8, 2, 2, C.ink)
      } else if (p > 0.72) {
        drawSpark(g, x0 + 28, 24, 1, C.aqua, Math.sin((p - 0.72) / 0.16 * Math.PI))
        drawSpark(g, x0 - 28, 27, 1, C.gold, Math.sin((p - 0.72) / 0.18 * Math.PI))
      }
      break
    }
    case 'espreguica': {
      const lean = Math.sin(p * Math.PI * 2)
      D(x0 + lean * 9, BASE_Y + Math.abs(lean) * 0.6, { eye: p < 0.6 ? 'happy' : 'normal', mouth: p < 0.6 ? 'o' : 'smile', armL: lean > 0 ? 'up' : 'mid', armR: lean < 0 ? 'up' : 'mid', lookX: lean * 0.5, lookY: 0.2 })
      drawSpark(g, x0 - lean * 34, 22, 1, C.sky, Math.abs(lean) * 0.8)
      break
    }
    case 'bolha_gigante': {
      const popAt = 0.66
      const growing = p < popAt
      const grow = clamp01(p / popAt), growEase = easeOut(grow)
      const popT = growing ? 0 : clamp01((p - popAt) / (1 - popAt))
      const r = 3 + growEase * 15
      const bx = x0 + 34 + Math.sin(dt * 0.005) * growEase * 0.8
      const by = 24 - growEase * 7 + Math.sin(dt * 0.0075) * growEase * 0.6
      if (growing) {
        drawBubble(g, bx, by, r, 0.88)
        // layered reflections make the giant bubble feel glossy and alive
        g.ctx.globalAlpha = 0.42 * growEase
        g.ellipse(bx - r * 0.34, by - r * 0.36, r * 0.27, r * 0.11, C.white)
        g.ellipse(bx + r * 0.37, by - r * 0.48, r * 0.09, r * 0.06, C.white)
        g.ctx.globalAlpha = 1
        g.ctx.globalAlpha = 0.28 * growEase * (0.6 + 0.4 * Math.sin(now * 0.012))
        g.ellipse(bx + r * 0.30, by + r * 0.40, r * 0.20, r * 0.07, C.aqua)
        g.ctx.globalAlpha = 1
        drawSpark(g, bx - r * 0.58, by + r * 0.24, 1, C.white, growEase * 0.75)
      } else {
        const fade = 1 - popT
        // bright burst right at the pop
        if (popT < 0.30) {
          const flash = 1 - popT / 0.30
          g.ctx.globalAlpha = flash
          drawSpark(g, bx, by, 3, C.yellow, flash)
          drawSpark(g, bx, by, 2, C.white, flash)
          g.ctx.globalAlpha = 1
        }
        // shock ring expanding fast away from the broken bubble
        if (popT < 0.52) {
          const a = 1 - popT / 0.52
          g.ring(bx, by, r + easeOut(popT * 1.8) * 15, (r + easeOut(popT * 1.8) * 15) * 0.82, Math.max(0.6, 2.2 * a), `rgba(208,243,255,${a * 0.9})`)
        }
        // droplets fly outwards, are pulled down by gravity and fade
        const spread = easeOut(clamp01(popT * 1.35))
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * Math.PI * 2 + (i % 2 ? 0.08 : -0.05)
          const dist = r + spread * (13 + (i % 4) * 4)
          const dx = Math.cos(a) * dist
          const dy = Math.sin(a) * dist * 0.82 + popT * popT * 9
          const rr = Math.max(0.25, (1.55 + (i % 3) * 0.48) * Math.pow(fade, 0.8))
          drawBubble(g, bx + dx, by + dy, rr, Math.min(1, fade * 2.2), i % 3 === 0 ? C.cloud : C.bubble, '#9fd8ff')
        }
        // a few sharp glints travel with the splash
        if (popT < 0.6) {
          g.ctx.globalAlpha = (1 - popT / 0.6) * 0.9
          const burstCols = [C.gold, C.aqua, C.pink, C.mint]
          const burstDirs = [[-2.4, 24], [-0.7, 27], [0.35, 23], [2.55, 26]]
          for (let gi = 0; gi < burstDirs.length; gi++) {
            const [a, d] = burstDirs[gi]
            drawSpark(g, bx + Math.cos(a) * (r + spread * d), by + Math.sin(a) * (r + spread * d) * 0.8, 1, burstCols[gi], 1)
          }
          g.ctx.globalAlpha = 1
        }
      }
      // Blupy watches in wonder, then recoils slightly when the bubble bursts.
      const recoil = growing ? 0 : Math.sin(Math.PI * clamp01(popT / 0.78))
      const hop = growing ? 0 : Math.sin(Math.PI * clamp01(popT / 0.52)) * 3.4
      const startle = !growing && popT < 0.76
      D(x0 - recoil * 4.6, BASE_Y - hop + (growing ? Math.sin(now * 0.004) * 0.5 : 0), {
        eye: 'wide',
        mouth: growing ? 'o' : (popT < 0.72 ? 'o' : 'flat'),
        lookX: growing ? 0.9 : -0.5,
        lookY: growing ? -0.55 : -0.1,
        armL: startle ? 'up' : 'rest',
        armR: startle ? 'up' : 'rest',
        sx: growing ? 1 : 1 + 0.035 * Math.sin(Math.PI * clamp01(popT / 0.26)),
        sy: growing ? 1 : 1 - 0.035 * Math.sin(Math.PI * clamp01(popT / 0.26)),
      })
      break
    }
    case 'coceira': {
      const wig = Math.sin(dt * 0.024)
      D(x0 + wig * 0.8, BASE_Y, { eye: 'happy', mouth: 'giggle', armR: 'cheek', lookX: 0.5, lookY: -0.2 })
      drawSpark(g, x0 + 24 + wig * 2, 24, 1, C.gold, 0.4 + 0.4 * Math.abs(wig)); drawSpark(g, x0 + 31, 30 + wig * 2, 0, C.sky, 0.5 + 0.3 * wig)
      break
    }
    case 'pulinhos': {
      const hop = Math.abs(Math.sin(p * Math.PI * 3)) * (0.4 + env) * 5
      g.ellipse(x0, BASE_Y + 1.5, 16 - hop * 0.6, 2, 'rgba(100,190,255,0.16)')
      D(x0, BASE_Y - hop, { eye: 'happy', mouth: 'happy', lookY: -0.3 })
      if (hop > 3.5) { drawSpark(g, x0 - 26, 34, 1, C.aqua); drawSpark(g, x0 + 26, 34, 1, C.aqua) }
      break
    }
    case 'pirueta': {
      // Jump-flip in place, with the springy, stylised arc of the acrobat GIF:
      // crouch → launch with arms up → fast half-turn → float upside-down in
      // a series of expressive poses → fast finish → bouncy landing.
      const ANTIC = 0.14, AIR_END = 0.86
      const r = clamp01((p - ANTIC) / (AIR_END - ANTIC))
      if (p < ANTIC) {
        const a = easeOut(clamp01(p / ANTIC))
        g.ctx.globalAlpha = 0.17 + 0.10 * a; g.ellipse(x0, 47, 20 + 6 * a, 2.8 + 1.3 * a, C.aqua); g.ctx.globalAlpha = 1
        D(x0, BASE_Y + a * 0.6, {
          eye: 'focus', mouth: 'smile',
          armL: a > 0.22 ? 'mid' : 'rest', armR: a > 0.22 ? 'mid' : 'rest',
          sx: 1 + 0.11 * a, sy: 1 - 0.17 * a, lookY: 0.15 * a, lookX: 0.16 * Math.sin(now * 0.02),
        })
      } else if (p < AIR_END) {
        const tuck = Math.pow(Math.max(0, Math.sin(Math.PI * r)), 0.46)
        const fit = 1 - 0.40 * tuck
        const lift = Math.sin(Math.PI * r)
        const jump = 12.6 * lift
        const py = 38 - jump
        // Quick half-turn, hang upside-down around the apex, then complete it.
        const A = 0.24, B = 0.70
        let angle
        if (r < A) angle = Math.PI * easeInOut(r / A)
        else if (r <= B) angle = Math.PI + Math.sin((r - A) / (B - A) * Math.PI) * 0.16
        else angle = Math.PI + Math.PI * easeInOut((r - B) / (1 - B))

        // limbs: reach up on launch, spread wide then flutter, reach again
        let armL, armR
        if (r < A) { armL = 'up'; armR = 'up' }
        else if (r < 0.40) { armL = 'mid'; armR = 'mid' }
        else if (r < 0.54) { armL = 'wave'; armR = 'wave' }
        else if (r < B) { armL = 'mid'; armR = 'mid' }
        else if (r < 0.84) { armL = 'up'; armR = 'up' }
        else { armL = 'rest'; armR = 'rest' }
        const invertedCore = r >= A - 0.01 && r <= B + 0.02
        const eye = r < 0.06 ? 'focus' : r > 0.84 ? 'sparkle' : (invertedCore ? (r > 0.34 && r < 0.64 ? 'happy' : 'wide') : 'wide')
        const mouth = r < 0.06 ? 'smile' : (invertedCore ? 'happy' : 'o')

        // floor shadow stays behind and tightens as he climbs
        g.ctx.globalAlpha = 0.25 - 0.13 * lift
        g.ellipse(x0, 47, 21 - 7 * lift + 2 * tuck, 2.8 - lift * 0.7, C.aqua)
        g.ctx.globalAlpha = 1

        // takeoff and landing dust / sparkle arcs
        if (r < 0.22) {
          const a = 1 - r / 0.22
          for (let i = 0; i < 4; i++) drawSpark(g, x0 + (i < 2 ? -1 : 1) * (18 + i * 3 + r * 50), 50 - (i % 2) * 3 - r * 16, 0, [C.aqua, C.cloud, C.gold][i % 3], a * 0.8)
        }
        if (r > 0.80) {
          const a = clamp01((r - 0.80) / 0.20)
          for (let i = 0; i < 4; i++) drawSpark(g, x0 + (i < 2 ? -1 : 1) * (20 + i * 3 + a * 10), 43 - (i % 2) * 4 - a * 8, i === 0 ? 1 : 0, [C.gold, C.aqua, C.cloud, C.pink][i], Math.sin(a * Math.PI) * 0.9)
        }

        // little air-swirls around the acrobat while he hangs inverted
        if (lift > 0.25) {
          const sw = (r - 0.2) * Math.PI * 5
          for (let i = 0; i < 4; i++) {
            const a = sw + i * Math.PI / 2
            drawSpark(g, x0 + Math.cos(a) * (27 + i * 1.5), py + Math.sin(a) * (16 + i), 0, [C.aqua, C.cloud, C.pink, C.mint][i], lift * 0.72)
          }
        }
        // extra expressive wobble in the feet/tail is already driven by phase
        const rp = rotatedPainter(g, x0, py, angle, fit)
        paintBlupy(rp, x0, py + 17, MAIN_R, { ...base, eye, mouth, armL, armR, lookX: 0.12 * Math.sin(r * Math.PI * 6), lookY: r > A && r < B ? -0.25 : 0.1 })
      } else {
        const land = clamp01((p - AIR_END) / (1 - AIR_END))
        const squash = Math.exp(-land * 4.6) * Math.sin(land * Math.PI * 3.1)
        const bounce = Math.abs(Math.sin(land * Math.PI * 2.6)) * (1 - land) * 2.4
        const tap = Math.sin(land * Math.PI * 2.6)
        g.ctx.globalAlpha = 0.22 + 0.08 * Math.abs(tap) * (1 - land); g.ellipse(x0, 47, 24 + 4 * squash, 3.2, C.aqua); g.ctx.globalAlpha = 1
        D(x0, BASE_Y - bounce + Math.max(0, squash) * 0.9, {
          eye: land < 0.46 ? 'happy' : land < 0.78 ? 'sparkle' : 'happy', mouth: 'happy',
          armL: land < 0.38 ? 'wave' : (land < 0.68 ? 'up' : 'rest'),
          armR: land < 0.38 ? 'up' : (land < 0.68 ? 'wave' : 'rest'),
          sx: 1 + 0.065 * squash, sy: 1 - 0.10 * squash, lookY: -0.15 * bounce,
        })
        if (land > 0.12 && land < 0.55) {
          const a = Math.sin((land - 0.12) / 0.43 * Math.PI)
          drawSpark(g, x0 - 30, 24, 1, C.gold, a); drawSpark(g, x0 + 29, 27, 0, C.aqua, a)
        }
      }
      break
    }
    case 'soluco': {
      const impact = Math.pow(Math.max(0, Math.sin(p * Math.PI * 6)), 4)
      D(x0, BASE_Y - impact * 3, { eye: impact > 0.4 ? 'wide' : 'normal', mouth: impact > 0.4 ? 'o' : 'smile', armL: impact > 0.4 ? 'up' : 'rest', armR: impact > 0.4 ? 'up' : 'rest', lookY: impact > 0.4 ? -0.6 : 0 })
      if (impact > 0.15) { drawBubble(g, x0 - 17, 25 - impact * 3, 2 + impact * 1.5, impact * 0.9); drawSpark(g, x0 + 22, 22 - impact * 3, 1, C.sky, impact) }
      break
    }
    case 'hipnose': {
      const swing = Math.sin(dt * 0.0058) * 0.58
      // Hide any face accessory (visor, glasses, monocle, eyepatch…) while
      // hypnotised so the spiral eyes are visible; it returns next frame.
      D(x0 + swing * 1.8, BASE_Y + Math.sin(now * 0.003) * 0.5, { eye: 'swirl', mouth: 'o', face: 'none', turn: 0.58, lookY: -0.15 })
      const pivotX = x0 + 34
      drawPocketWatch(g, pivotX, 1, swing, 8)
      const wx = pivotX + Math.sin(swing) * 22, wy = 1 + Math.cos(swing) * 22
      drawSpark(g, wx + 5.2, wy - 5.4, 1, C.yellow, 0.35 + 0.35 * Math.sin(now * 0.007))
      break
    }
    case 'cochicho': {
      const talk = Math.sin(dt * 0.020) > 0
      D(x0 + 1, BASE_Y + Math.sin(now * 0.004) * 0.4, {
        eye: 'normal', mouth: talk ? 'o' : 'flat', armR: 'nearMouth', turn: 0.95, sx: 0.95, lookX: 1.1, lookY: 0.05,
      })
      if (p > 0.04 && p < 0.95) {
        const cycle = Math.floor(dt / 620)
        const seed = Math.floor(gag.start / 137)
        const phrase = WHISPER_WORDS[((seed + cycle * 7) % WHISPER_WORDS.length + WHISPER_WORDS.length) % WHISPER_WORDS.length]
        const text = phrase + '...'
        const bx = x0 + 20, by = 7, bw = 94, bh = 24
        drawSpeechBubble(g, bx, by, bw, bh, bx - 2, by + bh + 10, 14)
        const tw = pixelTextWidth(text, 2)
        drawPixelText(g, text, bx + Math.round((bw - tw) / 2), by + 7, C.ink, 2)
        // tiny breath ticks beside the tail
        for (let i = 0; i < 2; i++) {
          const k = (dt * 0.0016 + i * 0.5) % 1
          g.rect(bx - 7 - i * 3 + k * 3, by + bh - 3 + i * 3 - k * 2, 2, 1, `rgba(208,235,255,${(1 - k) * 0.75})`)
        }
      }
      break
    }
    case 'soninho': {
      const drowsy = p < 0.72
      D(x0, BASE_Y + (drowsy ? Math.sin(now * 0.002) * 0.6 : 0), { eye: drowsy ? 'sleepy' : 'wide', mouth: drowsy ? 'o' : 'yawn', lookY: drowsy ? 0 : -0.3 })
      if (drowsy) drawZzz(g, x0 + 26, 32, t * 0.6)
      else { drawSpark(g, x0 + 28, 21, 2, C.gold, Math.sin(clamp01((p - 0.72) / 0.2) * Math.PI)); drawSpark(g, x0 - 28, 27, 1, C.aqua, Math.sin(clamp01((p - 0.72) / 0.2) * Math.PI)) }
      break
    }
    case 'montinho': {
      D(x0, BASE_Y + Math.sin(now * 0.004) * 0.5, { eye: 'happy', mouth: 'o', lookY: -0.9 })
      const rows = [3, 2, 1]; let idx = 0
      for (let row = 0; row < rows.length; row++) for (let c = 0; c < rows[row]; c++) {
        const appear = clamp01((p - row * 0.12 - c * 0.03) / 0.18); if (appear <= 0) { idx++; continue }
        drawBubble(g, x0 + 1 + (c - (rows[row] - 1) / 2) * 8.4 + Math.sin(idx * 4) * 0.8, 23 - row * 6.4 + Math.sin(now * 0.005 + idx * 1.3) * 1.2 + (1 - appear) * 14, 3.7 + (idx % 2) * 0.5, appear * 0.9); idx++
      }
      drawSpark(g, x0 - 26, 18, 1, C.gold, env * 0.8)
      break
    }
    case 'carinho': {
      const pat = Math.sin(dt * 0.008)
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: 'happy', mouth: 'giggle', armR: 'head', lookY: -0.2 })
      for (let i = 0; i < 3; i++) {
        const k = (p * 1.1 + i * 0.28) % 1; if (k > 0.9) continue
        g.ctx.globalAlpha = Math.sin(k * Math.PI); drawHeart(g, x0 + 20 + i * 9 + Math.sin(k * 5 + i) * 3, 22 - k * 16, i === 1 ? 1.3 : 1, i === 1 ? C.rose : C.pink, C.ink); g.ctx.globalAlpha = 1
      }
      drawSpark(g, x0 - 24, 26 + pat * 2, 1, C.gold, 0.5 + 0.35 * Math.abs(pat))
      break
    }
    case 'arruma': {
      const adjust = p < 0.62
      D(x0 + (adjust ? Math.sin(dt * 0.014) * 0.7 : 0), BASE_Y + Math.sin(now * 0.004) * 0.4, { eye: adjust ? 'focus' : 'happy', mouth: adjust ? 'flat' : 'smile', armR: adjust ? 'head' : 'rest', lookY: -0.6 })
      if (adjust) for (let i = 0; i < 3; i++) { const k = (p * 1.7 + i * 0.25) % 1; if (k < 0.75) drawSpark(g, x0 + 20 + i * 8, 17 - k * 8 + i * 2, 1, [C.gold, C.aqua, C.pink][i], Math.sin(k / 0.75 * Math.PI)) }
      else drawSpark(g, x0 + 27, 21, 2, C.gold, Math.sin((p - 0.62) / 0.38 * Math.PI))
      break
    }
    case 'aceno': {
      D(x0, BASE_Y - Math.abs(Math.sin(p * Math.PI * 2.5)) * 1.8, { eye: 'happy', mouth: 'happy', armR: 'wave' })
      drawSpark(g, x0 + 34, 28 + Math.sin(now * 0.012) * 2, 1, C.gold, env); drawSpark(g, x0 - 27, 24 - env * 3, 1, C.aqua, env)
      break
    }
    case 'escovar_dentes': {
      const scrub = Math.sin(dt * 0.024)
      const clean = p > 0.88
      D(x0, BASE_Y - Math.abs(scrub) * 0.45, {
        eye: clean ? 'sparkle' : 'happy',
        mouth: clean ? 'happy' : 'smile',
        armR: 'nearMouth',
        armL: 'rest',
        lookX: -0.15,
        lookY: 0.15,
      })
      const brush = drawToothbrush(g, scrub, x0)
      // toothpaste foam clustered around the mouth and over the brush head
      const foam = [
        [-3.0, 0.7, 2.5, 1.75], [-5.0, 1.45, 1.7, 1.3], [-1.0, 2.0, 2.15, 1.55],
        [0.8, 1.15, 1.65, 1.2], [-4.0, -0.45, 1.45, 1.05], [-1.9, -0.35, 1.5, 1.0],
      ]
      const foamPulse = 0.86 + 0.14 * Math.sin(now * 0.014)
      for (let i = 0; i < foam.length; i++) {
        const [dx, dy, rx, ry] = foam[i]
        const wob = Math.sin(now * 0.013 + i * 1.7) * 0.22
        g.ellipse(x0 + dx + scrub * 0.35, 44.2 + dy + wob, rx * foamPulse, ry * foamPulse, i % 2 ? C.cloud : '#e3f5ff')
        if (rx > 2) g.ellipse(x0 + dx - rx * 0.28, 44.2 + dy - ry * 0.28 + wob, rx * 0.36, ry * 0.3, C.white)
      }
      // frothy bubbles escaping from the mouth and floating away
      for (let i = 0; i < 6; i++) {
        const k = (p * 2.35 + i * 0.19) % 1
        if (k > 0.94) continue
        const fx = x0 - 8 - k * 28 + Math.sin(i * 2.3 + k * 6) * 3.4
        const fy = 45 - k * 12 + Math.sin(k * 5 + i) * 2.2
        const rr = (1.0 + (i % 3) * 0.45 + k * 1.55) * (0.92 + 0.08 * Math.sin(now * 0.01 + i))
        drawBubble(g, fx, fy, rr, (1 - k) * 0.9, i % 2 ? '#effaff' : C.bubble, '#98d4f8')
        if (i === 1 && k > 0.78) {
          g.ctx.globalAlpha = clamp01((k - 0.78) / 0.1) * (1 - k) * 4
          drawSpark(g, fx + rr * 0.3, fy - rr * 0.35, 1, C.white)
          g.ctx.globalAlpha = 1
        }
      }
      // fresh-and-clean twinkle at the end
      if (clean) {
        const tw = Math.sin(clamp01((p - 0.88) / 0.12) * Math.PI)
        drawSpark(g, x0 - 16, 36, 1, C.gold, tw)
        drawSpark(g, x0 + 24, 29, 1, C.aqua, tw)
        drawSpark(g, brush.hx - 6, brush.hy - 6, 1, C.white, tw)
      }
      break
    }
    case 'do_a_barrel_roll': {
      const B = BARREL_BEATS
      const xRight = 405
      const jumpEnd = B.jumpStart + B.jumpDur
      const rollEnd = B.rollStart + B.rollDur
      const returnEnd = B.returnStart + B.returnDur
      const nodClock = clamp01((t - B.nodStart) / B.nodDur)
      const nod = Math.max(0, Math.sin(nodClock * Math.PI * 4))

      // Rabbit + dialogue on the left (and its vanish puff); Blupy lives on
      // the right side while the transmission is up.
      drawBarrelRollUi(g, t)

      if (t < B.jumpStart) {
        D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: 'happy', mouth: 'smile', lookX: 0.15 })
      } else if (t < jumpEnd) {
        // Startled leap to the right: wide eyes, arms up, fast arc and a
        // stretched body rushing away from the apparition.
        const jp = clamp01((t - B.jumpStart) / B.jumpDur)
        const e = easeOut(jp)
        const px = x0 + (xRight - x0) * e
        const arc = Math.sin(Math.PI * jp) * 6.4
        const flex = Math.sin(Math.PI * jp)
        D(px, BASE_Y - arc, {
          eye: 'wide', mouth: 'o', armL: 'up', armR: 'up',
          turn: -0.85 * clamp01(jp * 3), lookX: -1.1, lookY: -0.15,
          sx: 1 - 0.045 * flex, sy: 1 + 0.065 * flex,
        })
        // speed lines dragged behind the leap
        if (jp < 0.62) {
          const a = 1 - jp / 0.62
          g.ctx.globalAlpha = a * 0.8
          for (let i = 0; i < 3; i++) g.rect(px - 25 - i * 7 - jp * 6, 27 + i * 6, 10 + i * 3, 1, i === 1 ? C.aqua : C.cloud)
          g.ctx.globalAlpha = 1
        }
      } else if (t < B.returnStart) {
        // Wary landing on the right, then listening while the rabbit speaks.
        const landed = clamp01((t - jumpEnd) / 0.17)
        const rebound = Math.sin(landed * Math.PI) * (1 - landed) * 1.5
        const wobble = Math.sin(now * 0.003) * 0.25
        if (nod > 0.02) {
          // Two clear head-bob nods: the whole round head dips, squashes a
          // touch and tilts toward the rabbit as if saying "yes".
          const tilt = -0.155 * nod
          const pivotY = 38 - rebound + nod * 0.8
          const rp = rotatedPainter(g, xRight, pivotY, tilt, 1)
          paintBlupy(rp, xRight, BASE_Y - rebound + nod * 1.45 + wobble, MAIN_R, {
            ...base, eye: 'happy', mouth: 'happy', armL: 'rest', armR: 'rest',
            turn: -1, lookX: -1.1, lookY: 0.15 + 0.25 * nod,
            sx: 1 + 0.035 * nod, sy: 1 - 0.075 * nod,
          })
        } else {
          const wide = t < jumpEnd + 0.20
          const armsUp = t < jumpEnd + 0.12
          D(xRight, BASE_Y - rebound + wobble, {
            eye: wide ? 'wide' : 'normal', mouth: wide ? 'o' : 'smile',
            armL: armsUp ? 'up' : 'rest', armR: armsUp ? 'up' : 'rest',
            turn: -1, lookX: -1.25, lookY: wide ? -0.05 : 0.05,
          })
        }
      } else if (t < B.rollStart) {
        // Rabbit gone: a determined little hop back to the middle.
        const rp = clamp01((t - B.returnStart) / B.returnDur)
        const e = easeInOut(rp)
        const px = xRight + (x0 - xRight) * e
        const arc = Math.sin(Math.PI * rp) * 5.2
        const facing = 1 - e
        D(px, BASE_Y - arc, {
          eye: rp < 0.22 ? 'normal' : 'focus', mouth: 'smile',
          armL: 'mid', armR: 'mid', turn: -facing, lookX: -1.15 * facing, lookY: -0.12 * Math.sin(Math.PI * rp),
          sx: 1 + 0.025 * Math.sin(Math.PI * rp), sy: 1 - 0.025 * Math.sin(Math.PI * rp),
        })
      } else if (t < rollEnd) {
        // Airplane barrel roll: full 360° bank around the centre of the
        // mascot, wings out, with a pulsing blue roll aura and speed sparks.
        const ru = clamp01((t - B.rollStart) / B.rollDur)
        const spin = easeInOut(ru)
        const angle = spin * Math.PI * 2
        const tuck = Math.pow(Math.max(0, Math.sin(Math.PI * ru)), 0.25)
        const fit = 1 - 0.32 * tuck
        const pivotY = 30
        const drawBase = BASE_Y - 8 * tuck
        const aura = Math.sin(Math.PI * ru)
        if (aura > 0.01) {
          g.ctx.globalAlpha = aura * 0.30
          g.ring(x0, pivotY, 28, 24, 1.35, '#7fe8ff')
          g.ctx.globalAlpha = aura * 0.17
          g.ring(x0, pivotY, 23, 19, 1.0, C.cloud)
          g.ctx.globalAlpha = 1
        }
        const rp = rotatedPainter(g, x0, pivotY, angle, fit)
        paintBlupy(rp, x0, drawBase, MAIN_R, {
          ...base, eye: ru < 0.16 ? 'focus' : ru < 0.86 ? 'happy' : 'sparkle',
          mouth: ru < 0.16 ? 'smile' : 'happy', armL: 'mid', armR: 'mid',
        })
        const sparkA = Math.pow(aura, 0.7) * 0.9
        for (let i = 0; i < 7; i++) {
          const a = spin * Math.PI * 4 + i * (Math.PI * 2 / 7)
          const rx = 27 + i * 0.9, ry = 22 + i * 0.6
          drawSpark(g, x0 + Math.cos(a) * rx, pivotY + Math.sin(a) * ry, i % 2 ? 1 : 0, [C.gold, C.aqua, C.pink, C.mint, C.cloud, C.gold, C.aqua][i], sparkA)
        }
      } else {
        // Cool recovery bounce after sticking the barrel roll.
        const settle = clamp01((t - rollEnd) / (B.duration - rollEnd))
        const cheer = Math.sin(Math.PI * clamp01(settle / 0.72))
        const bounce = Math.abs(Math.sin(settle * Math.PI * 3)) * (1 - settle) * 2.0
        D(x0, BASE_Y - bounce, {
          eye: settle < 0.78 ? 'sparkle' : 'happy', mouth: 'happy',
          armL: cheer > 0.32 ? 'up' : 'rest', armR: cheer > 0.32 ? 'up' : 'rest',
          lookX: 0.15 * Math.sin(settle * Math.PI * 4), lookY: -0.15 * cheer,
        })
        if (cheer > 0.15) {
          drawSpark(g, x0 - 29, 24, 1, C.gold, cheer * 0.9)
          drawSpark(g, x0 + 30, 27, 0, C.aqua, cheer * 0.9)
        }
      }

      // brief "!" and shock rays over the spot Blupy fled from
      const st = t - B.jumpStart
      if (st >= 0 && st < 0.34) {
        const a = clamp01(1 - st / 0.34)
        g.ctx.globalAlpha = a
        drawPixelText(g, '!', x0 + 25, 6, C.ink, 2, 0)
        drawPixelText(g, '!', x0 + 24, 5, C.gold, 2, 0)
        for (let i = 0; i < 6; i++) {
          const ang = -2.65 + i * 0.53
          const rr = 27 + st * 30
          drawSpark(g, x0 + Math.cos(ang) * rr, 34 + Math.sin(ang) * rr * 0.75, i % 3 === 0 ? 1 : 0, [C.gold, C.aqua][i % 2], 0.95)
        }
        g.ctx.globalAlpha = 1
      }
      break
    }
    default: drawIdle(engine, g, now, pal)
  }
}

/* i18n.js */
const PT = {
  'title': 'Guarda-roupa do Blupy',
  'subtitle': 'Deixe seu bichinho do jeito que você gosta. Ele lembra das escolhas na próxima sessão.',
  'close': 'Fechar',
  'tab.outfits': 'Figurinos', 'tab.mix': 'Acessórios', 'tab.anims': 'Animações', 'tab.settings': 'Ajustes',
  'outfitsHelp': '23 figurinos prontos. Escolha um para mudar paleta e acessórios de uma vez.',
  'mixHelp': 'Monte seu próprio visual. Qualquer mudança aqui vira um figurino personalizado.',
  'animsHelp': 'Escolha o que ele pode fazer. Toque em “Experimentar” para ver uma brincadeira agora.',
  'settingsHelp': 'Idioma, posição, tamanho, companhia, ritmo e movimento.',
  'language': 'Idioma do Blupy',
  'language.help': 'Escolha em que idioma o Blupy fala com você. “Automático” acompanha o idioma do DSH.',
  'language.auto': 'Automático (DSH)',
  'language.pt': 'Português',
  'language.en': 'English',
  'position': 'Posição',
  'position.help': '“Abaixo” ocupa uma faixinha sob a caixa de mensagem. “Sobre a conversa” flutua acima do compositor, sobre o texto, sem reservar espaço na interface.',
  'position.below': 'Abaixo do compositor',
  'position.above': 'Sobre a conversa',
  'overlayAlign': 'Alinhamento na sobreposição',
  'align.left': 'Esquerda',
  'align.center': 'Centro',
  'align.right': 'Direita',
  'minimize': 'Minimizar Blupy',
  'restore': 'Mostrar Blupy',
  'section.palette': 'Paleta', 'section.hat': 'Chapéu', 'section.face': 'No rosto', 'section.body': 'No corpo',
  'section.actions': 'Enquanto trabalha', 'section.idles': 'Nas horas vagas',
  'none': 'Nenhum', 'try': 'Experimentar', 'custom': 'Personalizado', 'current': 'Em uso',
  'footer': 'Feito para o DeepSeek Harness. Inspirado no busy-clawd, sem copiar seu Clawd.',
  'shortcutHint': 'Dica: clique com o botão direito no Blupy ou use a engrenagem.',
  'gear': 'Abrir o guarda-roupa do Blupy',
  'aria.pet': 'Blupy, o bichinho azul do DSH',
  'aria.hint': 'Clique para cumprimentar. Clique com o botão direito para abrir o guarda-roupa.',
  'size': 'Tamanho', 'size.sm': 'Pequeno', 'size.md': 'Médio', 'size.lg': 'Grande',
  'minis': 'Mini-ajudantes', 'minis.help': 'Quantos mini Blupys podem trabalhar à esquerda dele quando o DSH executa subagentes; o principal fica à direita. Se vierem mais, aparece um contador.',
  'minis.zero': 'Nenhum', 'minis.one': '1 mini',
  'idleRate': 'Frequência das brincadeiras', 'idle.frequent': 'Frequente (~25 s)', 'idle.normal': 'Normal (~1 min)', 'idle.rare': 'Rara (~2,5 min)',
  'nap': 'Soneca quando fico em silêncio', 'nap.0': 'Nunca dormir', 'nap.2': 'Depois de 2 min', 'nap.5': 'Depois de 5 min', 'nap.10': 'Depois de 10 min',
  'motion': 'Movimento', 'motion.auto': 'Automático', 'motion.always': 'Sempre animado', 'motion.reduced': 'Reduzido',
  'motion.help': 'No automático, ele respeita a opção “reduzir movimento” do seu sistema. “Reduzido” deixa só a pose calma.',
  'autoOutfit': 'Trocar de figurino pelo relógio', 'autoOutfit.help': 'Durante o dia ele usa Cobalto; das 18h às 6h, Noturna. Desligue para usar o visual escolhido acima.',
  'reset': 'Restaurar padrões',
  'preset.cobalto': 'Cobalto', 'preset.marinheira': 'Marinheira', 'preset.capita': 'Capitã', 'preset.mergulhadora': 'Mergulhadora',
  'preset.estudiosa': 'Estudiosa', 'preset.maga': 'Maga das Marés', 'preset.noturna': 'Noturna', 'preset.astronauta': 'Astronauta',
  'preset.rainha': 'Rainha do Mar', 'preset.chef': 'Chef do Abismo', 'preset.pirata': 'Pirata', 'preset.anjinha': 'Anjinha',
  'preset.programadora': 'Programadora', 'preset.artista': 'Artista', 'preset.festeira': 'Festeira', 'preset.heroina': 'Super-Blupy',
  'preset.jardineira': 'Jardineira', 'preset.praiana': 'Praiana', 'preset.inventora': 'Inventora', 'preset.estilosa': 'Estilosa',
  'preset.sonhadora': 'Sonhadora', 'preset.aventureira': 'Aventureira', 'preset.carnaval': 'Carnaval',
  'palette.cobalt': 'Cobalto', 'palette.midnight': 'Meia-noite', 'palette.aurora': 'Aurora', 'palette.violet': 'Violeta',
  'palette.coral': 'Coral', 'palette.esmeralda': 'Esmeralda', 'palette.solar': 'Solar', 'palette.gelo': 'Gelo',
  'hat.sailor': 'Marinheira', 'hat.captain': 'Capitã', 'hat.wizard': 'Maga', 'hat.crown': 'Coroa', 'hat.flower': 'Flores',
  'hat.nightcap': 'Touca de dormir', 'hat.chef': 'Chapéu de chef', 'hat.space': 'Capacete espacial', 'hat.bandana': 'Bandana',
  'hat.graduation': 'Formatura', 'hat.beret': 'Boina', 'hat.party': 'Festa', 'hat.halo': 'Auréola', 'hat.headphones': 'Fones',
  'hat.bow': 'Laço',
  'face.glasses': 'Óculos', 'face.goggles': 'Máscara de mergulho', 'face.sunglasses': 'Óculos escuros', 'face.eyepatch': 'Tapa-olho',
  'face.monocle': 'Monóculo', 'face.visor': 'Visor',
  'body.cape': 'Capa', 'body.scarf': 'Cachecol', 'body.bowtie': 'Gravata-borboleta', 'body.mochila': 'Mochila', 'body.wings': 'Asinhas',
  'body.star': 'Estrelinha', 'body.floatie': 'Boia', 'body.medal': 'Medalha', 'body.pearl': 'Colar de pérolas',
  'anim.thinking': 'Pensando na sua mensagem', 'anim.reasoning': 'Raciocinando com calma', 'anim.reply': 'Digitando a resposta',
  'anim.command': 'Rodando comandos', 'anim.edit': 'Editando código', 'anim.read': 'Lendo e pesquisando', 'anim.web': 'Navegando na web',
  'anim.computer': 'Controlando o computador', 'anim.mail': 'Enviando um aviãozinho', 'anim.schedule': 'Consultando um lembrete',
  'anim.plan': 'Desenhando um plano', 'anim.agent': 'Orientando os minis', 'anim.wait': 'Esperando você', 'anim.tool': 'Usando uma ferramenta',
  'anim.done': 'Comemorando o fim', 'anim.error': 'Pedindo ajuda quando algo falha', 'anim.greet': 'Dando oi', 'anim.arrive': 'Chegando com estilo',
  'gag.bolhas': 'Soltando bolhas', 'gag.espirro': 'Espirro de bolhas', 'gag.bocejo': 'Bocejo comprido', 'gag.alongamento': 'Alongamento',
  'gag.dancinha': 'Dancinha do mar', 'gag.cantarola': 'Cantarolando', 'gag.olha_lados': 'Olhando para os lados', 'gag.piscadinha': 'Piscadinha',
  'gag.careta': 'Careta', 'gag.peixinho': 'Peixinho visitante', 'gag.agua_viva': 'Brincando com água-viva', 'gag.arco_iris': 'Arco-íris no jato',
  'gag.estrela': 'Pedido para estrela cadente', 'gag.esconde': 'Esconde-esconde', 'gag.espreguica': 'Espreguiçadeira', 'gag.bolha_gigante': 'Bolha gigante',
  'gag.coceira': 'Coceira na barbatana', 'gag.pulinhos': 'Pulinhos', 'gag.piruetas': 'Pirueta', 'gag.soluco': 'Soluço',
  'gag.hipnose': 'Hipnotizado', 'gag.cochicho': 'Cochichando sozinho', 'gag.soninho': 'Soneca rápida', 'gag.montinho': 'Montinho de bolhas',
  'gag.carinho': 'Carinho na cabeça', 'gag.arruma': 'Ajeitando o figurino', 'gag.aceno': 'Acenando para você', 'gag.escovar_dentes': 'Escovando os dentes', 'gag.do_a_barrel_roll': 'Do a barrel roll',
  'gag.pirueta': 'Pirueta',
  'status.idle': 'descansando por aqui', 'status.sleep': 'tirando uma sonequinha', 'status.gag': 'se distraindo um pouco',
  'status.done': 'comemorando o trabalho concluído', 'status.greet': 'dizendo oi', 'status.arrive': 'chegando com estilo',
  'status.stopped': 'deixando o trabalho pausar', 'status.offline': 'tentando falar com o DSH',
  'status.error.network': 'tentando reconectar', 'status.error.timeout': 'esperando a resposta chegar', 'status.error.server': 'tentando de novo',
  'status.error.auth': 'esperando uma autorização', 'status.error.limit': 'descansando depois do limite', 'status.error.blocked': 'esperando uma permissão',
  'status.error.other': 'se recuperando de um erro',
  'status.work.thinking': 'pensando na sua mensagem', 'status.work.reasoning': 'raciocinando com calma', 'status.work.reply': 'digitando a resposta',
  'status.work.command': 'rodando um comando', 'status.work.edit': 'editando arquivos', 'status.work.read': 'lendo e pesquisando',
  'status.work.web': 'navegando na web', 'status.work.computer': 'controlando o computador', 'status.work.mail': 'enviando um recado',
  'status.work.schedule': 'consultando um lembrete', 'status.work.plan': 'planejando os próximos passos', 'status.work.agent': 'orientando os mini-ajudantes',
  'status.work.wait': 'esperando sua resposta', 'status.work.present': 'preparando uma entrega', 'status.work.tool': 'usando uma ferramenta',
  'status.work.idle': 'descansando por aqui',
}
// align two ids that share one drawing routine
PT['gag.piruetas'] = PT['gag.pirueta']

const EN_OVERRIDE = {
  'title': 'Blupy’s wardrobe',
  'subtitle': 'Make your DSH buddy your own. He remembers your choices for the next session.',
  'close': 'Close',
  'tab.outfits': 'Outfits', 'tab.mix': 'Accessories', 'tab.anims': 'Animations', 'tab.settings': 'Settings',
  'outfitsHelp': '23 ready-made outfits. Pick one to change palette and accessories in one go.',
  'mixHelp': 'Make your own look. Any change here becomes a custom outfit.',
  'animsHelp': 'Choose what he may do. Press “Try it” to watch a little break right now.',
  'settingsHelp': 'Language, position, size, company, pace and motion.',
  'language': 'Blupy’s language',
  'language.help': 'Choose which language Blupy speaks to you. “Automatic” follows the DSH language.',
  'language.auto': 'Automatic (DSH)',
  'language.pt': 'Português',
  'language.en': 'English',
  'position': 'Position',
  'position.help': '“Below” takes a small strip under the message box. “Over the chat” floats above the composer, on top of the transcript, without reserving interface space.',
  'position.below': 'Below the composer',
  'position.above': 'Over the chat',
  'overlayAlign': 'Overlay alignment',
  'align.left': 'Left',
  'align.center': 'Center',
  'align.right': 'Right',
  'minimize': 'Minimize Blupy',
  'restore': 'Show Blupy',
  'section.palette': 'Palette', 'section.hat': 'Hat', 'section.face': 'On the face', 'section.body': 'On the body',
  'section.actions': 'While working', 'section.idles': 'In his free time',
  'none': 'None', 'try': 'Try it', 'custom': 'Custom', 'current': 'In use',
  'footer': 'Made for DeepSeek Harness. Inspired by busy-clawd, without copying its Clawd.',
  'shortcutHint': 'Tip: right-click Blupy or use the gear button.',
  'gear': 'Open Blupy’s wardrobe',
  'aria.pet': 'Blupy, the little blue DSH buddy',
  'aria.hint': 'Click to say hello. Right-click to open the wardrobe.',
  'size': 'Size', 'size.sm': 'Small', 'size.md': 'Medium', 'size.lg': 'Large',
  'minis': 'Mini helpers', 'minis.help': 'How many mini Blupys may work to his left while the main star stays on the right when DSH runs subagents. If more turn up, a counter appears.',
  'minis.zero': 'None', 'minis.one': '1 mini',
  'idleRate': 'Little breaks frequency', 'idle.frequent': 'Frequent (~25 s)', 'idle.normal': 'Normal (~1 min)', 'idle.rare': 'Rare (~2.5 min)',
  'nap': 'Nap when I am quiet', 'nap.0': 'Never nap', 'nap.2': 'After 2 min', 'nap.5': 'After 5 min', 'nap.10': 'After 10 min',
  'motion': 'Motion', 'motion.auto': 'Automatic', 'motion.always': 'Always lively', 'motion.reduced': 'Reduced',
  'motion.help': 'Automatic follows your system’s “reduce motion” preference. “Reduced” keeps only the calm pose.',
  'autoOutfit': 'Change outfits with the clock', 'autoOutfit.help': 'By day he wears Cobalto; from 6 pm to 6 am, Noturna. Turn it off to keep the look picked above.',
  'reset': 'Restore defaults',
  'status.idle': 'relaxing around here', 'status.sleep': 'taking a little nap', 'status.gag': 'goofing off a little',
  'status.done': 'celebrating finished work', 'status.greet': 'saying hello', 'status.arrive': 'arriving in style',
  'status.stopped': 'letting the work pause', 'status.offline': 'trying to reach DSH',
  'status.error.network': 'trying to reconnect', 'status.error.timeout': 'waiting for the reply to arrive', 'status.error.server': 'trying again',
  'status.error.auth': 'waiting for permission', 'status.error.limit': 'resting after hitting a limit', 'status.error.blocked': 'waiting for permission',
  'status.error.other': 'shaking off an error',
  'status.work.thinking': 'thinking about your message', 'status.work.reasoning': 'reasoning calmly', 'status.work.reply': 'typing the reply',
  'status.work.command': 'running a command', 'status.work.edit': 'editing files', 'status.work.read': 'reading and searching',
  'status.work.web': 'browsing the web', 'status.work.computer': 'driving the computer', 'status.work.mail': 'sending a note',
  'status.work.schedule': 'checking a reminder', 'status.work.plan': 'planning the next steps', 'status.work.agent': 'guiding the mini helpers',
  'status.work.wait': 'waiting for your answer', 'status.work.present': 'getting a delivery ready', 'status.work.tool': 'using a tool',
  'status.work.idle': 'relaxing around here',
  'palette.midnight': 'Midnight', 'palette.violet': 'Violet', 'palette.gelo': 'Ice', 'palette.esmeralda': 'Emerald',
  'palette.cobalt': 'Cobalt',
  'preset.cobalto': 'Cobalt', 'preset.marinheira': 'Sailor', 'preset.capita': 'Captain', 'preset.mergulhadora': 'Diver',
  'preset.estudiosa': 'Scholar', 'preset.maga': 'Tide Mage', 'preset.noturna': 'Night', 'preset.astronauta': 'Astronaut',
  'preset.rainha': 'Sea Queen', 'preset.chef': 'Abyss Chef', 'preset.pirata': 'Pirate', 'preset.anjinha': 'Little Angel',
  'preset.programadora': 'Programmer', 'preset.artista': 'Artist', 'preset.festeira': 'Partygoer', 'preset.jardineira': 'Gardener',
  'preset.praiana': 'Beachgoer', 'preset.inventora': 'Inventor', 'preset.estilosa': 'Stylish', 'preset.sonhadora': 'Dreamer',
  'preset.aventureira': 'Adventurer', 'preset.carnaval': 'Carnival',
  'hat.sailor': 'Sailor cap', 'hat.captain': 'Captain’s hat', 'hat.wizard': 'Wizard hat', 'hat.crown': 'Crown', 'hat.flower': 'Flowers',
  'hat.chef': 'Chef hat', 'hat.graduation': 'Graduation cap', 'hat.beret': 'Beret', 'hat.halo': 'Halo',
  'face.glasses': 'Glasses',
  'anim.thinking': 'Thinking about your message', 'anim.reasoning': 'Reasoning calmly', 'anim.reply': 'Typing the reply',
  'anim.command': 'Running commands', 'anim.edit': 'Editing code', 'anim.read': 'Reading and searching', 'anim.web': 'Browsing the web',
  'anim.computer': 'Driving the computer', 'anim.plan': 'Drawing a plan', 'anim.agent': 'Guiding the mini helpers',
  'anim.wait': 'Waiting for you', 'anim.tool': 'Using a tool', 'anim.done': 'Celebrating the finish', 'anim.error': 'Asking for help when something fails',
  'hat.nightcap': 'Nightcap', 'hat.space': 'Space helmet', 'hat.party': 'Party hat', 'hat.headphones': 'Headphones', 'hat.bow': 'Bow',
  'face.goggles': 'Diving goggles', 'face.sunglasses': 'Sunglasses', 'face.eyepatch': 'Eye patch', 'face.monocle': 'Monocle', 'face.visor': 'Visor',
  'body.scarf': 'Scarf', 'body.bowtie': 'Bow tie', 'body.mochila': 'Backpack', 'body.wings': 'Little wings', 'body.star': 'Little star',
  'body.floatie': 'Float ring', 'body.medal': 'Medal', 'body.pearl': 'Pearl necklace', 'body.cape': 'Cape',
  'anim.greet': 'Saying hello', 'anim.arrive': 'Arriving in style', 'anim.mail': 'Sending a paper plane', 'anim.schedule': 'Checking a reminder',
  'gag.bolhas': 'Blowing bubbles', 'gag.espirro': 'Bubble sneeze', 'gag.bocejo': 'Big yawn', 'gag.alongamento': 'Stretch',
  'gag.dancinha': 'Sea dance', 'gag.cantarola': 'Humming a tune', 'gag.olha_lados': 'Looking around', 'gag.piscadinha': 'A little wink',
  'gag.careta': 'Silly face', 'gag.peixinho': 'Visiting fish', 'gag.agua_viva': 'Playing with a jellyfish', 'gag.arco_iris': 'Rainbow spout',
  'gag.estrela': 'Wishing on a shooting star', 'gag.esconde': 'Peekaboo', 'gag.espreguica': 'Lounging about', 'gag.bolha_gigante': 'Giant bubble',
  'gag.coceira': 'Itchy flipper', 'gag.pulinhos': 'Little hops', 'gag.piruetas': 'Twirl', 'gag.pirueta': 'Twirl', 'gag.soluco': 'Hiccups',
  'gag.hipnose': 'Mesmerised', 'gag.cochicho': 'Whispering to himself', 'gag.soninho': 'Quick catnap', 'gag.montinho': 'Bubble pile',
  'gag.carinho': 'Head pats', 'gag.arruma': 'Tidying his outfit', 'gag.aceno': 'Waving at you', 'gag.escovar_dentes': 'Brushing his teeth', 'gag.do_a_barrel_roll': 'Do a barrel roll',
}

// All keys in both dictionaries; every non-overridden name stays as written.
function makeMessages() {
  const pt = { ...PT }
  const en = { ...PT, ...EN_OVERRIDE }
  return { pt, en }
}
const MESSAGES = makeMessages()

/* styles.js */
const CSS = `
.bd-stage{width:100%;display:flex;justify-content:center;padding:2px 0 6px;font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-stage-inner{position:relative;width:min(100%,var(--bd-w,896px));isolation:isolate}
.bd-stage-inner::before{content:"";position:absolute;inset:12% 9% 4%;z-index:-1;border-radius:50%;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 14%,transparent),transparent 70%);pointer-events:none}
*:has(> [data-composer-dock]):has(.bd-stage,.bd-restore-wrap){--bd-chat-width:var(--dsh-composer-card-max-width,100%)}
[data-composer-dock]:has(.bd-stage,.bd-restore-wrap){box-sizing:border-box;width:min(var(--bd-chat-width,100%),100%);max-width:100%;align-self:center;justify-content:flex-start}
[data-composer-dock] [data-composer-stat]{flex:0 0 auto}
[data-composer-dock] .bd-stage{order:99;flex:0 1 var(--bd-dock-w,620px);width:var(--bd-dock-w,620px);min-width:0;max-width:100%;margin-left:auto}
[data-composer-dock] .bd-restore-wrap{order:99;flex:0 0 auto;width:auto;max-width:100%;margin-left:auto;padding:2px 4px 5px}
.bd-pet-canvas{display:block;width:100%;margin:0;padding:0;border:0;border-radius:26px;background:transparent;cursor:pointer;line-height:0;outline:none;-webkit-tap-highlight-color:transparent}
.bd-pet-canvas canvas{display:block;width:100%;height:auto;aspect-ratio:448/60;image-rendering:pixelated;image-rendering:crisp-edges}
.bd-pet-canvas:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-4px}
.bd-controls{position:absolute;left:calc(50% - 190px);top:8px;z-index:4;display:flex;gap:5px;pointer-events:none;opacity:0;translate:0 -3px;transition:opacity .16s ease,translate .16s ease}
.bd-pet-canvas:hover~.bd-controls,.bd-overlay-hit:hover~.bd-controls,.bd-controls:hover,.bd-controls:focus-within{opacity:1;translate:0 0;pointer-events:auto}
@media (hover:none){.bd-controls{opacity:1;translate:0 0;pointer-events:auto}}
.bd-ctl{display:grid;place-items:center;width:26px;height:26px;padding:0;border:1px solid var(--dsw-alias-border-l1,#3a4258);border-radius:999px;background:var(--dsw-alias-bg-layer-2,#1d2230);color:var(--dsw-alias-label-secondary,#a5b0c7);cursor:pointer;opacity:.64;transition:opacity .15s,border-color .15s,color .15s,transform .15s}
.bd-ctl:hover,.bd-ctl:focus-visible{opacity:1;color:var(--dsw-alias-label-primary,#edf2ff);border-color:var(--dsw-alias-border-l2,#5a6684);transform:translateY(-1px);outline:none}
.bd-ctl:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-overlay-anchor{width:100%;height:0;pointer-events:none}
.bd-floating{position:fixed;z-index:20;display:flex;align-items:flex-end;pointer-events:none;font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-floating .bd-stage{width:100%;padding:0;background:transparent}
.bd-floating .bd-stage-inner{pointer-events:none}
.bd-stage-overlay{width:100%;padding:0}
.bd-stage-overlay .bd-stage-inner{width:100%;max-width:none}
.bd-stage-overlay .bd-stage-inner::before{display:none}
.bd-stage-overlay .bd-controls{left:50%;top:1px;bottom:auto;transform:translateX(-50%)}
.bd-stage-overlay .bd-live-offline{left:calc(46% - 74px);bottom:5%}
.bd-pet-passive{pointer-events:none;cursor:default}
.bd-overlay-hit{position:absolute;left:46%;bottom:5%;width:220px;height:84%;transform:translateX(-50%);z-index:2;padding:0;border:0;border-radius:26px;background:transparent;cursor:pointer;pointer-events:auto}
.bd-overlay-hit:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-4px}
.bd-restore-wrap{display:flex;justify-content:center;width:100%;padding:2px 0 5px}
.bd-restore{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 4px;border:1px solid var(--dsw-alias-border-l1,#3a4258);border-radius:999px;background:var(--dsw-alias-bg-layer-2,#1d2230);color:var(--dsw-alias-label-secondary,#a5b0c7);font:inherit;font-size:11px;font-weight:600;line-height:1;cursor:pointer;opacity:.92;pointer-events:auto;box-shadow:0 4px 16px rgba(0,0,0,.24);transition:opacity .15s,border-color .15s,color .15s}
.bd-restore:hover,.bd-restore:focus-visible{opacity:1;color:var(--dsw-alias-label-primary,#edf2ff);border-color:var(--dsw-alias-border-l2,#5a6684);outline:none}
.bd-restore:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-restore-badge{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:linear-gradient(145deg,#4d6bfe,#2b46c9);color:#fff;font-size:10px;font-weight:800}
.bd-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.bd-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,8,22,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:inherit;color:var(--dsw-alias-label-primary,#e8edf7);pointer-events:auto;box-sizing:border-box}
.bd-overlay *,.bd-overlay *::before,.bd-overlay *::after{box-sizing:border-box}
.bd-modal{display:flex;flex-direction:column;width:min(744px,100%);max-height:min(740px,calc(100vh - 36px));overflow:hidden;background:var(--dsw-alias-bg-layer-1,#1c1e25);border:1px solid var(--dsw-alias-border-l2,#3e4861);border-radius:20px;box-shadow:0 28px 90px rgba(0,0,0,.48);outline:none}
.bd-head{display:flex;align-items:flex-start;gap:12px;padding:18px 20px 12px}
.bd-head-badge{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#4d6bfe,#1b2f99);box-shadow:inset 0 1px 0 rgba(255,255,255,.32);color:#fff;font-weight:800;font-size:19px;letter-spacing:-.04em}
.bd-head-copy{flex:1;min-width:0}
.bd-head h2{margin:0;font-size:17px;line-height:1.25;font-weight:700;letter-spacing:-.01em}
.bd-head p{margin:3px 0 0;font-size:12px;line-height:1.45;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-close{flex:none;display:grid;place-items:center;width:30px;height:30px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary,#9ba7bd);cursor:pointer;font-size:17px;line-height:1}
.bd-close:hover,.bd-close:focus-visible{background:var(--dsw-alias-bg-layer-2,#242b3b);color:var(--dsw-alias-label-primary,#eef2fb);outline:none}
.bd-tabs{display:flex;gap:2px;padding:0 16px;border-bottom:1px solid var(--dsw-alias-border-l1,#333c53);overflow-x:auto;scrollbar-width:none}
.bd-tabs::-webkit-scrollbar{display:none}
.bd-tab{flex:none;padding:9px 12px 10px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary,#9ba7bd);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.bd-tab:hover{color:var(--dsw-alias-label-primary,#e8edf7)}
.bd-tab[aria-selected="true"]{color:var(--dsw-alias-label-primary,#e8edf7);border-bottom-color:var(--dsw-alias-brand-primary,#4d6bfe)}
.bd-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:-2px;border-radius:6px}
.bd-content{flex:1;min-height:0;overflow-y:auto;padding:16px 20px 22px;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2,#4b5875) transparent}
.bd-content::-webkit-scrollbar{width:9px}.bd-content::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2,#4b5875);border-radius:8px;border:2px solid transparent;background-clip:content-box}
.bd-showcase{display:flex;align-items:center;gap:16px;margin-bottom:14px;padding:10px 14px 10px 8px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 13%,transparent),transparent 65%)}
.bd-showcase-preview{flex:none;width:104px;height:113px;display:grid;place-items:center;border-radius:14px;background:radial-gradient(ellipse at 50% 72%,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 20%,transparent),transparent 68%)}
.bd-showcase-preview canvas{width:100px;height:108px;image-rendering:pixelated;display:block}
.bd-showcase-copy{min-width:0}
.bd-showcase-copy strong{display:block;font-size:15px;font-weight:700;line-height:1.3}
.bd-showcase-copy span{display:block;margin-top:3px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-showcase-copy em{display:inline-block;margin-top:7px;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 17%,transparent);color:var(--dsw-alias-label-primary,#e8edf7);font-size:10.5px;font-style:normal;font-weight:600;letter-spacing:.02em}
.bd-help{margin:0 0 12px;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-grid-presets{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:9px}
.bd-preset{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 6px 9px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:14px;background:var(--dsw-alias-bg-layer-2,#232a3a);color:var(--dsw-alias-label-primary,#e8edf7);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}
.bd-preset:hover{transform:translateY(-1px);border-color:var(--dsw-alias-border-l2,#5b6b8d)}
.bd-preset[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary,#4d6bfe);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 32%,transparent)}
.bd-preset canvas{width:72px;height:78px;image-rendering:pixelated;display:block}
.bd-preset:focus-visible,.bd-chip:focus-visible,.bd-test:focus-visible,.bd-reset:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px}
.bd-costume-tag{position:absolute;top:6px;right:7px;display:grid;place-items:center;width:16px;height:16px;padding:0;border-radius:999px;background:var(--dsw-alias-brand-primary,#4d6bfe);color:var(--dsw-alias-bg-base,#081020);font-size:10px;font-weight:800;line-height:1}
.bd-section{font-size:11px;font-weight:700;letter-spacing:.075em;text-transform:uppercase;color:var(--dsw-alias-label-secondary,#95a1b8);margin:17px 0 8px}
.bd-section:first-child{margin-top:0}
.bd-row{display:flex;flex-wrap:wrap;gap:6px}
.bd-chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:5px 11px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:999px;background:transparent;color:var(--dsw-alias-label-primary,#dce5f5);font:inherit;font-size:12px;font-weight:550;line-height:1.2;cursor:pointer;transition:border-color .15s,background .15s}
.bd-chip:hover{border-color:var(--dsw-alias-border-l2,#5b6b8d);background:var(--dsw-alias-bg-layer-2,#232a3a)}
.bd-chip[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary,#4d6bfe);background:color-mix(in srgb,var(--dsw-alias-brand-primary,#4d6bfe) 16%,transparent)}
.bd-chip:disabled{opacity:.45;cursor:not-allowed}
.bd-swatch{width:11px;height:11px;border-radius:50%;border:1px solid rgba(255,255,255,.4);box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.bd-check-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 14px}
.bd-check{display:flex;align-items:center;gap:8px;min-height:32px;padding:3px 6px;border-radius:8px;font-size:12px;line-height:1.3;cursor:pointer}
.bd-check:hover{background:var(--dsw-alias-bg-layer-2,#232a3a)}
.bd-check input{flex:none;width:15px;height:15px;margin:0;accent-color:var(--dsw-alias-brand-primary,#4d6bfe);cursor:pointer}
.bd-check span{flex:1;min-width:0}
.bd-check .bd-test{flex:none}
.bd-test{padding:3px 8px;border:1px solid var(--dsw-alias-border-l1,#333c53);border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#a5b0c7);font:inherit;font-size:10.5px;font-weight:600;cursor:pointer}
.bd-test:hover{color:var(--dsw-alias-label-primary,#eef2fb);border-color:var(--dsw-alias-brand-primary,#4d6bfe)}
.bd-field{margin-bottom:17px}
.bd-field-title{display:block;font-size:12.5px;font-weight:650;color:var(--dsw-alias-label-primary,#eaf0fb)}
.bd-field-help{margin:3px 0 0;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary,#9ba7bd)}
.bd-field .bd-row{margin-top:8px}
.bd-range-row{display:flex;align-items:center;gap:12px;margin-top:8px}
.bd-range-row input[type="range"]{flex:1;max-width:260px;accent-color:var(--dsw-alias-brand-primary,#4d6bfe);cursor:pointer}
.bd-range-value{min-width:32px;font-size:12px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums}
.bd-setting-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px}
.bd-reset{min-height:32px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l2,#4b5875);border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary,#e8edf7);font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.bd-reset:hover{border-color:var(--dsw-alias-state-error-primary,#ef7272);color:var(--dsw-alias-state-error-primary,#ef7272)}
.bd-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:10px 20px;border-top:1px solid var(--dsw-alias-border-l1,#333c53);font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary,#8f9bb2)}
.bd-foot .bd-kbd{display:inline-block;padding:1px 5px;border:1px solid var(--dsw-alias-border-l1,#3a4860);border-radius:5px;font:inherit;font-size:10px}
.bd-live-offline{position:absolute;left:10px;bottom:12px;font-size:10px;color:var(--dsw-alias-state-warn-primary,#e6b86a);opacity:.85;pointer-events:none}
@media (max-width:560px){
  .bd-overlay{padding:0;align-items:flex-end}
  .bd-modal{width:100%;max-height:92vh;border-radius:20px 20px 0 0;border-bottom:0}
  .bd-head{padding:16px 16px 10px}.bd-tabs{padding:0 10px}.bd-content{padding:14px 16px 20px}
  .bd-check-grid{grid-template-columns:1fr}
  .bd-showcase{gap:10px}.bd-showcase-preview{width:84px;height:92px}.bd-showcase-preview canvas{width:80px;height:87px}
  .bd-grid-presets{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}
}
@media (prefers-reduced-motion:reduce){
  .bd-preset,.bd-chip,.bd-ctl,.bd-controls,.bd-restore,.bd-pet-canvas{transition:none}
  .bd-preset:hover,.bd-ctl:hover{transform:none}
}
`

/* preview.js */
/* One-shot wardrobe preview flow.
 *
 * "Try it" plays an idle on the real stage. While it runs the wardrobe is
 * closed so the animation is fully visible; when it finishes the wardrobe
 * reopens and the caller can restore the same tab, scroll offset and focus.
 */
const PREVIEW_GRACE_MS = 90

function createPreviewController({ findDuration, play, close, reopen, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let active = null
  let resume = null
  const clearActive = () => {
    if (!active) return
    clearTimer(active.timer)
    active = null
  }
  return {
    start(id, context = {}) {
      const duration = Number(findDuration(id))
      if (!(duration > 0)) return false
      let started = false
      try { started = play(id) === true } catch {}
      if (!started) return false
      clearActive()
      resume = {
        scrollTop: Math.max(0, Number(context.scrollTop) || 0),
        focusId: typeof context.focusId === 'string' && context.focusId ? context.focusId : null,
      }
      const token = { id }
      active = token
      token.timer = setTimer(() => {
        if (active !== token) return
        active = null
        reopen()
      }, duration + PREVIEW_GRACE_MS)
      close()
      return true
    },
    /** User manually reopened during a preview: stop the timer, but keep the saved spot. */
    interrupt() {
      if (!active) return false
      clearActive()
      return true
    },
    /** Cancel active preview and discard any pending restore (e.g. reset). */
    cancel() {
      clearActive()
      resume = null
    },
    takeResume() {
      const value = resume
      resume = null
      return value
    },
    get activeId() { return active ? active.id : null },
  }
}

/* ui.js */
/* Wardrobe store, React components and the Host telemetry client. */

let pluginCtx = null
let tBound = null

function forcedLanguage() {
  const pref = wardrobeStore.settings.language
  return pref !== 'auto' && SELECTABLE_LANGUAGES.includes(pref) ? pref : null
}

function mascotLanguage() {
  const forced = forcedLanguage()
  if (forced) return forced
  try {
    const id = String(pluginCtx?.locale?.getLocale?.()?.id ?? '')
    if (/^pt/i.test(id)) return 'pt'
    if (/^en/i.test(id)) return 'en'
  } catch {}
  return 'pt'
}

function tr(key) {
  const forced = forcedLanguage()
  if (forced) return MESSAGES[forced][key] ?? MESSAGES.en[key] ?? MESSAGES.pt[key] ?? key
  if (tBound) {
    try {
      const v = tBound(key)
      if (typeof v === 'string' && v !== key) return v
    } catch {}
  }
  return MESSAGES.pt[key] || MESSAGES.en[key] || key
}

function apiUrl(path) {
  if (typeof document === 'undefined' || !path.startsWith('/')) return path
  try {
    let base = document.baseURI
    if (typeof base === 'string' && base.length) {
      const u = new URL(base)
      if (!u.pathname.endsWith('/')) u.pathname += '/'
      return new URL(path.slice(1), u.href).href
    }
  } catch {}
  return path
}

function effectiveSettings(settings, hour) {
  if (!settings.autoOutfit) return settings
  const id = hour >= 18 || hour < 6 ? 'noturna' : 'cobalto'
  const p = PRESETS.find(x => x.id === id) || PRESETS[0]
  return normalizeSettings({ ...settings, palette: p.palette, hat: p.hat, face: p.face, body: p.body })
}

function statusKey(act) {
  if (!act) return 'status.idle'
  if (act.kind === 'transient') return act.id === 'error' ? `status.error.${act.failure || 'other'}` : `status.${act.id}`
  if (act.kind === 'sleep') return 'status.sleep'
  if (act.kind === 'gag') return 'status.gag'
  if (act.kind === 'work') return `status.work.${act.id}`
  return 'status.idle'
}

const wardrobeStore = {
  settings: loadSettings(),
  open: false,
  engine: null,
  anchor: null,
  sessionId: null,
  version: 0,
  listeners: new Set(),
  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn) },
  emit() { this.version += 1; for (const fn of [...this.listeners]) { try { fn() } catch {} } },
  update(patch) {
    this.settings = normalizeSettings({ ...this.settings, ...patch })
    saveSettings(this.settings)
    this.emit()
  },
  reset() {
    try { previewController.cancel() } catch {}
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem(LEGACY_STORAGE_KEY)
      }
    } catch {}
    this.settings = normalizeSettings(null)
    this.emit()
  },
  setAnchor(rect) {
    const prev = this.anchor
    if (!rect) {
      if (prev !== null) { this.anchor = null; this.emit() }
      return
    }
    if (prev && ['left', 'top', 'width', 'height', 'viewportW', 'viewportH'].every(k => Math.abs(prev[k] - rect[k]) < 0.4)) return
    this.anchor = rect
    this.emit()
  },
  setSessionId(sessionId) {
    if (this.sessionId !== sessionId) { this.sessionId = sessionId; this.emit() }
  },
  openFor(sessionId) {
    try { previewController.interrupt() } catch {}
    if (sessionId) this.sessionId = sessionId
    this.open = true
    this.emit()
  },
  close() { if (this.open) { this.open = false; this.emit() } },
  playIdle(id, context) { return previewController.start(id, context || {}) },
  takePreviewResume() { return previewController.takeResume() },
}

const previewController = createPreviewController({
  findDuration: id => IDLES.find(item => item.id === id)?.dur || 0,
  play: id => {
    const engine = wardrobeStore.engine
    if (!engine) return false
    try { return engine.playIdle(id, true) === true } catch { return false }
  },
  close: () => {
    if (!wardrobeStore.open) return
    wardrobeStore.open = false
    wardrobeStore.emit()
  },
  reopen: () => {
    wardrobeStore.open = true
    wardrobeStore.emit()
  },
})

function useWardrobe() {
  // useSyncExternalStore closes the race where the overlay anchor is measured
  // before a sibling subscriber's effect runs on a fresh page load. With that
  // race, opening directly in "over the chat" mode could leave the stage
  // unmounted until another settings change forced a re-render.
  React.useSyncExternalStore(
    React.useCallback(cb => wardrobeStore.subscribe(cb), []),
    React.useCallback(() => wardrobeStore.version, []),
  )
  return wardrobeStore
}

function useLocaleTick() {
  const [, force] = React.useReducer(x => x + 1, 0)
  React.useEffect(() => {
    if (!pluginCtx?.locale?.subscribe) return undefined
    return pluginCtx.locale.subscribe(force)
  }, [])
}

function useHour() {
  const [hour, setHour] = React.useState(() => new Date().getHours())
  React.useEffect(() => {
    const id = setInterval(() => setHour(new Date().getHours()), 60_000)
    return () => clearInterval(id)
  }, [])
  return hour
}

function WhaleThumb(props) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const g = makePainter(canvas.getContext('2d'))
    g.clear()
    paintBlupy(g, 36, 72, 17, {
      pal: PALETTES[props.palette] || PALETTES.cobalt,
      hat: props.hat || 'none', face: props.face || 'none', body: props.body || 'none',
      eye: 'happy', mouth: 'smile', armL: 'rest', armR: 'rest', phase: 0.6, accessoriesOn: props.accessoriesOn !== false,
    })
  }, [props.palette, props.hat, props.face, props.body, props.accessoriesOn])
  return h('canvas', { ref, width: 72, height: 78, 'aria-hidden': true })
}

function BlupyStage({ sessionId, variant = 'dock' }) {
  useWardrobe()
  useLocaleTick()
  const hour = useHour()
  const canvasRef = React.useRef(null)
  const engineRef = React.useRef(null)
  const [captionKey, setCaptionKey] = React.useState('status.idle')
  const [connection, setConnection] = React.useState('connecting')
  const settings = wardrobeStore.settings

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
    const engine = new BlupyEngine(wardrobeStore.settings, { canvas, reducedQuery: mq })
    engine.setSettings(effectiveSettings(wardrobeStore.settings, new Date().getHours()))
    engineRef.current = engine
    wardrobeStore.engine = engine
    const controller = new AbortController()
    let alive = true
    let since = null
    let raf = 0
    let lastStatus = ''
    let lastCaptionUpdate = 0
    const frame = () => {
      if (!alive) return
      const now = Date.now()
      try { engine.render(now) } catch (err) { console.warn('[blupy] frame', err) }
      if (now - lastCaptionUpdate > 350) {
        lastCaptionUpdate = now
        const key = statusKey(engine.activity(now))
        if (key !== lastStatus) { lastStatus = key; setCaptionKey(key) }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    ;(async () => {
      let failures = 0
      let apiBase = API_BASE
      let legacyTried = false
      while (alive) {
        try {
          const suffix = since === null ? '' : `&since=${since}`
          const res = await fetch(apiUrl(`${apiBase}/pet?sessionId=${encodeURIComponent(sessionId)}${suffix}`), { signal: controller.signal, headers: { accept: 'application/json' } })
          if (!alive) break
          if ((res.status === 404 || res.status === 405) && apiBase === API_BASE && !legacyTried) {
            legacyTried = true
            apiBase = LEGACY_API_BASE
            continue
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const data = await res.json()
          if (!data || !data.ok) throw new Error('bad telemetry payload')
          failures = 0
          setConnection(prev => (prev === 'live' ? prev : 'live'))
          if (since === null || data.reset) {
            engine.hydrate(data.snapshot, data.now)
          } else {
            engine.handleEvents(data.events)
          }
          since = data.seq
        } catch (err) {
          if (!alive || controller.signal.aborted) break
          failures += 1
          setConnection(prev => (prev === 'retry' ? prev : 'retry'))
          await new Promise(resolve => setTimeout(resolve, Math.min(4500, 650 + failures * 350)))
        }
      }
    })()

    const onMotionPreference = () => engine.setSettings(effectiveSettings(wardrobeStore.settings, new Date().getHours()))
    mq?.addEventListener?.('change', onMotionPreference)
    return () => {
      alive = false
      controller.abort()
      cancelAnimationFrame(raf)
      mq?.removeEventListener?.('change', onMotionPreference)
      engine.attach(null)
      if (engineRef.current === engine) {
        engineRef.current = null
        if (wardrobeStore.engine === engine) wardrobeStore.engine = null
      }
    }
  }, [sessionId])

  React.useEffect(() => {
    engineRef.current?.setSettings(effectiveSettings(wardrobeStore.settings, hour))
  }, [settings, hour])

  const statusText = tr(connection === 'retry' ? 'status.offline' : captionKey)
  const ariaLabel = `${tr('aria.pet')} — ${statusText}. ${tr('aria.hint')}`
  const openWardrobe = (event) => { event?.preventDefault?.(); event?.stopPropagation?.(); wardrobeStore.openFor(sessionId) }
  const onClick = (event) => {
    const engine = engineRef.current
    if (!engine) return
    engine.pokeAt(event.clientX, event.clientY, canvasRef.current.getBoundingClientRect())
  }
  const onKeyDown = (event) => {
    if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) { event.preventDefault(); openWardrobe(event) }
  }

  const lan = forcedLanguage() || undefined
  const canvas = h('canvas', { ref: canvasRef, width: W, height: H, 'aria-hidden': true })
  const controls = h('div', { className: 'bd-controls' },
    h('button', { type: 'button', className: 'bd-ctl bd-gear', onClick: openWardrobe, 'aria-label': tr('gear'), title: tr('gear') },
      h('svg', { viewBox: '0 0 24 24', width: 16, height: 16, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' },
        h('path', { d: 'M4 7h8M17 7h3M4 12h3M12 12h8M4 17h9M18 17h2' }),
        h('circle', { cx: 14.5, cy: 7, r: 2.3 }),
        h('circle', { cx: 9.5, cy: 12, r: 2.3 }),
        h('circle', { cx: 15.5, cy: 17, r: 2.3 }),
      )),
    h('button', {
      type: 'button', className: 'bd-ctl bd-minimize', title: tr('minimize'), 'aria-label': tr('minimize'),
      onClick: (event) => { event.stopPropagation(); wardrobeStore.update({ minimized: true }) },
    }, h('svg', { viewBox: '0 0 24 24', width: 16, height: 16, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' }, h('path', { d: 'M5 12h14' }))),
  )
  return h(React.Fragment, null,
    h('style', null, CSS),
    h('div', {
      className: `bd-stage${variant === 'overlay' ? ' bd-stage-overlay' : ''}`,
      style: { '--bd-w': `${SIZE_PX[settings.size]}px`, '--bd-dock-w': `${DOCK_SIZE_PX[settings.size] || DOCK_SIZE_PX.md}px` },
    },
      h('div', { className: 'bd-stage-inner', lang: lan },
        variant === 'overlay'
          ? h(React.Fragment, null,
              h('div', { className: 'bd-pet-canvas bd-pet-passive', 'aria-hidden': true }, canvas),
              h('button', { type: 'button', className: 'bd-overlay-hit', onClick, onContextMenu: openWardrobe, onKeyDown, 'aria-label': ariaLabel, title: tr('aria.hint') }),
            )
          : h('button', {
              type: 'button', className: 'bd-pet-canvas', onClick, onContextMenu: openWardrobe, onKeyDown,
              'aria-label': ariaLabel, title: tr('aria.hint'),
            }, canvas),
        controls,
        connection === 'retry' ? h('span', { className: 'bd-live-offline', 'aria-hidden': true }, tr('status.offline')) : null,
        h('span', { className: 'bd-sr-only', role: 'status', 'aria-live': 'polite' }, `${tr('aria.pet')}: ${statusText}.`),
      ),
    ),
  )
}

function BlupyRestoreChip() {
  // The active stage normally owns the stylesheet. When minimized that stage
  // unmounts, so the compact restore chip must carry the styles with it;
  // otherwise the overlay wrapper would be unstyled and jump to the page top.
  return h(React.Fragment, null,
    h('style', null, CSS),
    h('button', {
      type: 'button', className: 'bd-restore', onClick: () => wardrobeStore.update({ minimized: false }),
      'aria-label': tr('restore'), title: tr('restore'),
    },
      h('span', { className: 'bd-restore-badge', 'aria-hidden': true }, 'B'),
      h('span', null, tr('restore')),
    ),
  )
}

function BlupyDockSeat({ sessionId }) {
  useWardrobe()
  useLocaleTick()
  const settings = wardrobeStore.settings
  React.useEffect(() => { wardrobeStore.setSessionId(sessionId) }, [sessionId])
  if (settings.placement !== 'below') return null
  if (settings.minimized) return h('div', { className: 'bd-restore-wrap' }, h(BlupyRestoreChip))
  return h(BlupyStage, { sessionId, variant: 'dock' })
}

function BlupyOverlayAnchor({ sessionId }) {
  const store = useWardrobe()
  const placement = store.settings.placement
  const anchorRef = React.useRef(null)
  React.useEffect(() => { if (sessionId) wardrobeStore.setSessionId(sessionId) }, [sessionId])
  React.useEffect(() => {
    if (placement !== 'above') return undefined
    const el = anchorRef.current
    if (!el || typeof window === 'undefined') return undefined
    let lastKey = ''
    const measure = () => {
      const r = el.getBoundingClientRect()
      const rect = { left: r.left, top: r.top, width: r.width, height: r.height, viewportW: window.innerWidth, viewportH: window.innerHeight }
      const key = [rect.left, rect.top, rect.width, rect.height, rect.viewportW, rect.viewportH].map(n => n.toFixed(1)).join('|')
      if (key === lastKey) return
      lastKey = key
      wardrobeStore.setAnchor(rect)
    }
    measure()
    const raf = requestAnimationFrame(measure)
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(el.parentElement || el)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    const interval = setInterval(measure, 600)
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(interval)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
      wardrobeStore.setAnchor(null)
    }
  }, [placement])
  if (placement !== 'above') return null
  return h('div', { ref: anchorRef, className: 'bd-overlay-anchor', 'aria-hidden': true })
}

function BlupyFloatingSeat() {
  const store = useWardrobe()
  useLocaleTick()
  const settings = store.settings
  const anchor = store.anchor
  const sessionId = store.sessionId
  if (settings.placement !== 'above' || !anchor || !sessionId) return null
  const vw = anchor.viewportW || window.innerWidth
  const vh = anchor.viewportH || window.innerHeight
  const layout = computeOverlayLayout({ ...anchor, viewportW: vw, viewportH: vh }, settings)
  return h('div', {
    className: 'bd-floating', lang: forcedLanguage() || undefined,
    style: { left: `${layout.left}px`, bottom: `${layout.bottom}px`, width: `${layout.width}px`, justifyContent: layout.justify },
  }, settings.minimized ? h(BlupyRestoreChip) : h(BlupyStage, { sessionId, variant: 'overlay' }))
}

function BlupyOverlayLayer() {
  return h(React.Fragment, null, h(BlupyFloatingSeat), h(WardrobeOverlay))
}

function SettingField({ title, help, children }) {
  return h('div', { className: 'bd-field' },
    h('span', { className: 'bd-field-title' }, title),
    help ? h('p', { className: 'bd-field-help', style: { marginTop: 3 } }, help) : null,
    children,
  )
}

function Chips({ value, options, onPick }) {
  return h('div', { className: 'bd-row', role: 'group' }, options.map(opt =>
    h('button', {
      key: String(opt.value), type: 'button', className: 'bd-chip', 'aria-pressed': value === opt.value, onClick: () => onPick(opt.value),
    }, opt.dot ? h('span', { className: 'bd-swatch', style: { background: opt.dot }, 'aria-hidden': true }) : null, h('span', null, opt.label)),
  ))
}

function WardrobeOverlay() {
  useWardrobe()
  useLocaleTick()
  const hour = useHour()
  const [tab, setTab] = React.useState('outfits')
  const dialogRef = React.useRef(null)
  const closeRef = React.useRef(null)
  const contentRef = React.useRef(null)
  const open = wardrobeStore.open
  const settings = wardrobeStore.settings
  const active = effectiveSettings(settings, hour)

  React.useEffect(() => {
    if (!open) return undefined
    const previous = typeof document !== 'undefined' ? document.activeElement : null
    const onKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); wardrobeStore.close(); return }
      if (event.key !== 'Tab') return
      const root = dialogRef.current
      if (!root) return
      const nodes = [...root.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex="0"]')].filter(el => el.offsetParent !== null || el === document.activeElement)
      if (!nodes.length) return
      const first = nodes[0], last = nodes[nodes.length - 1]
      if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey, true)
    const id = setTimeout(() => {
      const resume = wardrobeStore.takePreviewResume()
      if (resume) {
        const content = contentRef.current
        if (content) content.scrollTop = resume.scrollTop
        const target = resume.focusId && typeof document !== 'undefined' ? document.getElementById(resume.focusId) : null
        if (target && typeof target.focus === 'function') { target.focus(); return }
      }
      closeRef.current?.focus()
    }, 30)
    return () => {
      clearTimeout(id)
      document.removeEventListener('keydown', onKey, true)
      try { previous?.focus?.() } catch {}
    }
  }, [open])

  if (!open) return null
  const preset = PRESETS.find(p => p.id === settings.preset)
  const paletteName = tr(`palette.${active.palette}`)
  const accessories = [active.hat, active.face, active.body].filter(x => x && x !== 'none').map(x => tr(`${x === active.hat ? 'hat' : x === active.face ? 'face' : 'body'}.${x}`))
  const setTabFocus = (next) => { setTab(next) }
  const tabs = [['outfits', 'tab.outfits'], ['mix', 'tab.mix'], ['anims', 'tab.anims'], ['settings', 'tab.settings']]
  const onTabKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const idx = tabs.findIndex(([id]) => id === tab)
    const next = tabs[(idx + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length][0]
    setTabFocus(next)
    setTimeout(() => dialogRef.current?.querySelector(`#bd-tab-${next}`)?.focus(), 0)
  }
  const toggleAnim = (id, checked) => wardrobeStore.update({ enabled: { ...settings.enabled, [id]: checked } })
  const checkboxRow = (id, group, playable = false) => {
    const checked = settings.enabled[id] !== false
    return h('div', { className: 'bd-check', key: id },
      h('input', { id: `bd-${group}-${id}`, type: 'checkbox', checked, onChange: event => toggleAnim(id, event.target.checked) }),
      h('label', { htmlFor: `bd-${group}-${id}`, style: { flex: 1, cursor: 'pointer', minWidth: 0 } }, tr(`${group === 'gag' ? 'gag' : 'anim'}.${id}`)),
      playable ? h('button', {
        type: 'button', id: `bd-try-${id}`, className: 'bd-test', title: tr('try'),
        'aria-label': `${tr('try')}: ${tr(`gag.${id}`)}`,
        onClick: (event) => {
          wardrobeStore.playIdle(id, {
            scrollTop: contentRef.current?.scrollTop ?? 0,
            focusId: event.currentTarget.id,
          })
        },
      }, tr('try')) : null,
    )
  }
  const showcase = h('div', { className: 'bd-showcase' },
    h('div', { className: 'bd-showcase-preview' }, h(WhaleThumb, { palette: active.palette, hat: active.hat, face: active.face, body: active.body })),
    h('div', { className: 'bd-showcase-copy' },
      h('strong', null, settings.preset === 'custom' ? tr('custom') : tr(`preset.${settings.preset}`)),
      h('span', null, [paletteName, ...accessories].join(' · ')),
      h('em', null, settings.autoOutfit ? tr('autoOutfit.help') : tr('current')),
    ),
  )
  let body = null
  if (tab === 'outfits') {
    body = h(React.Fragment, null,
      showcase,
      h('p', { className: 'bd-help' }, tr('outfitsHelp')),
      h('div', { className: 'bd-grid-presets' }, PRESETS.map(p =>
        h('button', {
          key: p.id, type: 'button', className: 'bd-preset', 'aria-pressed': settings.preset === p.id,
          onClick: () => wardrobeStore.update({ preset: p.id, palette: p.palette, hat: p.hat, face: p.face, body: p.body }),
        },
          settings.preset === p.id ? h('span', { className: 'bd-costume-tag', 'aria-hidden': true }, '✓') : null,
          h(WhaleThumb, { palette: p.palette, hat: p.hat, face: p.face, body: p.body }),
          h('span', null, tr(`preset.${p.id}`)),
        ),
      )),
    )
  } else if (tab === 'mix') {
    body = h(React.Fragment, null,
      showcase,
      h('p', { className: 'bd-help' }, tr('mixHelp')),
      h('div', { className: 'bd-section' }, tr('section.palette')),
      h(Chips, { value: settings.palette, options: PALETTE_LIST.map(id => ({ value: id, label: tr(`palette.${id}`), dot: PALETTES[id].body })), onPick: value => wardrobeStore.update({ preset: 'custom', palette: value }) }),
      h('div', { className: 'bd-section' }, tr('section.hat')),
      h(Chips, { value: settings.hat, options: [{ value: 'none', label: tr('none') }, ...HAT_LIST.map(id => ({ value: id, label: tr(`hat.${id}`) }))], onPick: value => wardrobeStore.update({ preset: 'custom', hat: value }) }),
      h('div', { className: 'bd-section' }, tr('section.face')),
      h(Chips, { value: settings.face, options: [{ value: 'none', label: tr('none') }, ...FACE_LIST.map(id => ({ value: id, label: tr(`face.${id}`) }))], onPick: value => wardrobeStore.update({ preset: 'custom', face: value }) }),
      h('div', { className: 'bd-section' }, tr('section.body')),
      h(Chips, { value: settings.body, options: [{ value: 'none', label: tr('none') }, ...BODY_LIST.map(id => ({ value: id, label: tr(`body.${id}`) }))], onPick: value => wardrobeStore.update({ preset: 'custom', body: value }) }),
    )
  } else if (tab === 'anims') {
    body = h(React.Fragment, null,
      h('p', { className: 'bd-help', style: { marginBottom: 14 } }, tr('animsHelp')),
      h('div', { className: 'bd-section' }, tr('section.actions')),
      h('div', { className: 'bd-check-grid' }, WORK_ANIMS.map(([id]) => checkboxRow(id, 'anim'))),
      h('div', { className: 'bd-section' }, tr('section.idles')),
      h('div', { className: 'bd-check-grid' }, IDLES.map(i => checkboxRow(i.id, 'gag', true))),
    )
  } else {
    const miniLabel = settings.maxMinis === 0 ? tr('minis.zero') : settings.maxMinis === 1 ? tr('minis.one') : `${settings.maxMinis} minis`
    body = h(React.Fragment, null,
      h('p', { className: 'bd-help', style: { marginBottom: 14 } }, tr('settingsHelp')),
      h(SettingField, { title: tr('language'), help: tr('language.help') },
        h(Chips, { value: settings.language, options: [{ value: 'auto', label: tr('language.auto') }, ...SELECTABLE_LANGUAGES.map(id => ({ value: id, label: tr(`language.${id}`) }))], onPick: value => wardrobeStore.update({ language: value }) })),
      h(SettingField, { title: tr('position'), help: tr('position.help') },
        h(Chips, { value: settings.placement, options: [{ value: 'below', label: tr('position.below') }, { value: 'above', label: tr('position.above') }], onPick: value => wardrobeStore.update({ placement: value }) }),
        settings.placement === 'above' ? h(React.Fragment, null,
          h('div', { className: 'bd-section', style: { marginTop: 11, marginBottom: 6 } }, tr('overlayAlign')),
          h(Chips, { value: settings.overlayAlign, options: [{ value: 'left', label: tr('align.left') }, { value: 'center', label: tr('align.center') }, { value: 'right', label: tr('align.right') }], onPick: value => wardrobeStore.update({ overlayAlign: value }) }),
        ) : null),
      h(SettingField, { title: tr('size') },
        h(Chips, { value: settings.size, options: [{ value: 'sm', label: tr('size.sm') }, { value: 'md', label: tr('size.md') }, { value: 'lg', label: tr('size.lg') }], onPick: value => wardrobeStore.update({ size: value }) })),
      h(SettingField, { title: tr('minis'), help: tr('minis.help') },
        h('div', { className: 'bd-range-row' },
          h('input', { type: 'range', min: 0, max: 5, step: 1, value: settings.maxMinis, 'aria-label': tr('minis'), onChange: event => wardrobeStore.update({ maxMinis: Number(event.target.value) }) }),
          h('span', { className: 'bd-range-value' }, miniLabel),
        )),
      h(SettingField, { title: tr('idleRate') },
        h(Chips, { value: settings.idleRate, options: [{ value: 'frequent', label: tr('idle.frequent') }, { value: 'normal', label: tr('idle.normal') }, { value: 'rare', label: tr('idle.rare') }], onPick: value => wardrobeStore.update({ idleRate: value }) })),
      h(SettingField, { title: tr('nap') },
        h(Chips, { value: settings.napMinutes, options: [{ value: 0, label: tr('nap.0') }, { value: 2, label: tr('nap.2') }, { value: 5, label: tr('nap.5') }, { value: 10, label: tr('nap.10') }], onPick: value => wardrobeStore.update({ napMinutes: value }) })),
      h(SettingField, { title: tr('motion'), help: tr('motion.help') },
        h(Chips, { value: settings.motion, options: [{ value: 'auto', label: tr('motion.auto') }, { value: 'always', label: tr('motion.always') }, { value: 'reduced', label: tr('motion.reduced') }], onPick: value => wardrobeStore.update({ motion: value }) })),
      h(SettingField, { title: tr('autoOutfit'), help: tr('autoOutfit.help') },
        h('div', { className: 'bd-check', style: { paddingLeft: 0 } },
          h('input', { id: 'bd-auto-outfit', type: 'checkbox', checked: settings.autoOutfit, onChange: event => wardrobeStore.update({ autoOutfit: event.target.checked }) }),
          h('label', { htmlFor: 'bd-auto-outfit', style: { flex: 1, cursor: 'pointer' } }, tr('autoOutfit')),
        )),
      h('div', { className: 'bd-setting-foot' },
        h('button', { type: 'button', className: 'bd-reset', onClick: () => wardrobeStore.reset() }, tr('reset')),
      ),
    )
  }

  return h('div', {
    className: 'bd-overlay', role: 'presentation', lang: forcedLanguage() || undefined,
    onMouseDown: event => { if (event.target === event.currentTarget) wardrobeStore.close() },
  },
    h('div', { className: 'bd-modal', ref: dialogRef, role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'bd-title', tabIndex: -1 },
      h('div', { className: 'bd-head' },
        h('div', { className: 'bd-head-badge', 'aria-hidden': true }, 'B'),
        h('div', { className: 'bd-head-copy' },
          h('h2', { id: 'bd-title' }, tr('title')),
          h('p', null, tr('subtitle')),
        ),
        h('button', { type: 'button', className: 'bd-close', ref: closeRef, 'aria-label': tr('close'), title: tr('close'), onClick: () => wardrobeStore.close() },
          h('svg', { viewBox: '0 0 24 24', width: 17, height: 17, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' }, h('path', { d: 'M6 6l12 12M18 6L6 18' })),
        ),
      ),
      h('div', { className: 'bd-tabs', role: 'tablist', 'aria-label': tr('title'), onKeyDown: onTabKeyDown },
        tabs.map(([id, label]) => h('button', {
          key: id, id: `bd-tab-${id}`, type: 'button', role: 'tab', className: 'bd-tab', 'aria-selected': tab === id,
          'aria-controls': `bd-panel-${id}`, tabIndex: tab === id ? 0 : -1, onClick: () => setTabFocus(id),
        }, tr(label))),
      ),
      h('div', { className: 'bd-content', ref: contentRef, role: 'tabpanel', id: `bd-panel-${tab}`, 'aria-labelledby': `bd-tab-${tab}` }, body),
      h('div', { className: 'bd-foot' },
        h('span', null, tr('footer')),
        h('span', { className: 'bd-footer-tip' }, tr('shortcutHint')),
      ),
    ),
  )
}

/* main.js */
function apply(ctx) {
  pluginCtx = ctx
  try {
    // `zh` is DSH's required baseline fallback. Any additional language added
    // to MESSAGES in src/client/i18n.js is registered automatically.
    const messages = { ...MESSAGES, zh: MESSAGES.zh || MESSAGES.en }
    if (typeof ctx.effect === 'function') ctx.effect(() => ctx.locale.register(NS, messages), 'blupy: traduções')
    else ctx.locale.register(NS, messages)
    tBound = ctx.locale.bind(NS)
  } catch (error) {
    console.warn('[blupy] locale', error)
    tBound = null
  }
  ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
    name: 'conversation.composer.dock', id: 'blupy', order: 20, label: 'Blupy',
  }, BlupyDockSeat))
  ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
    name: 'conversation.input.dock', id: 'blupy-anchor', order: 20, label: 'Blupy',
  }, BlupyOverlayAnchor))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: 'blupy.wardrobe', order: 90, label: 'Blupy wardrobe',
  }, BlupyOverlayLayer))
}
    return { inject: ['slots', 'locale'], apply };
  },
});

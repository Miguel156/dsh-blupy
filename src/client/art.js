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

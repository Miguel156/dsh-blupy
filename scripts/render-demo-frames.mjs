#!/usr/bin/env node
/* Render a README demo as raw, premultiplied RGBA frames using the real
 * Blupy engine and pixel-art scenes, without a browser or canvas dependency.
 *
 * Usage: node scripts/render-demo-frames.mjs <output-dir>
 * Output: <output-dir>/demo.rgba (frames concatenated) and demo.json (metadata).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(process.argv[2] || resolve(root, 'release/demo-frames'))
const W = 448, H = 60, FPS = 14

const files = ['data.js', 'art.js', 'engine.js', 'scenes-a.js', 'scenes-b.js', 'gags.js']
const source = files.map(f => readFileSync(resolve(root, 'src/client', f), 'utf8')).join('\n') +
  '\n;globalThis.__demo = { BlupyEngine, IDLES };'
const sandbox = { console, Math, Date }
vm.createContext(sandbox)
vm.runInContext(source, sandbox)
const { BlupyEngine } = sandbox.__demo

function parseColor(value) {
  if (typeof value !== 'string') throw new Error(`Unsupported fillStyle: ${value}`)
  const s = value.trim().toLowerCase()
  if (s === 'transparent') return [0, 0, 0, 0]
  if (s[0] === '#') {
    let hex = s.slice(1)
    if (hex.length === 3 || hex.length === 4) hex = [...hex].map(c => c + c).join('')
    if (hex.length !== 6 && hex.length !== 8) throw new Error(`Unsupported hex color: ${value}`)
    return [parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255, hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1]
  }
  const m = s.match(/^rgba?\(([^)]+)\)$/)
  if (!m) throw new Error(`Unsupported color: ${value}`)
  const parts = m[1].split(',').map(x => Number(x.trim()))
  if (parts.length < 3 || parts.some(n => !Number.isFinite(n))) throw new Error(`Bad rgba color: ${value}`)
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts.length > 3 ? Math.max(0, Math.min(1, parts[3])) : 1]
}

function softwareCanvas() {
  const buf = new Float32Array(W * H * 4)
  const cache = new Map()
  const canvas = {
    width: W, height: H, buf,
    getContext(kind) { if (kind !== '2d') throw new Error('Only 2d is supported'); return ctx },
  }
  const ctx = {
    canvas, fillStyle: '#000000', globalAlpha: 1,
    clearRect() { buf.fill(0) },
    fillRect(x, y, w, h) {
      x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h)
      if (w <= 0 || h <= 0) return
      const key = String(this.fillStyle)
      let rgba = cache.get(key)
      if (!rgba) { rgba = parseColor(key); cache.set(key, rgba) }
      const ga = Math.max(0, Math.min(1, Number(this.globalAlpha)))
      const sa = rgba[3] * ga
      if (sa <= 0) return
      const sr = rgba[0] * sa, sg = rgba[1] * sa, sb = rgba[2] * sa, ia = 1 - sa
      const x0 = Math.max(0, x), x1 = Math.min(W, x + w), y0 = Math.max(0, y), y1 = Math.min(H, y + h)
      for (let py = y0; py < y1; py++) {
        let idx = (py * W + x0) * 4
        for (let px = x0; px < x1; px++, idx += 4) {
          buf[idx] = sr + buf[idx] * ia
          buf[idx + 1] = sg + buf[idx + 1] * ia
          buf[idx + 2] = sb + buf[idx + 2] * ia
          buf[idx + 3] = sa + buf[idx + 3] * ia
        }
      }
    },
  }
  return canvas
}

// A bright, friendly outfit for the README: cyan whale, sailor cap and the
// little floating star. It keeps the face readable in every animation.
const OUTFIT = { preset: 'custom', palette: 'aurora', hat: 'sailor', face: 'none', body: 'star', motion: 'always' }

const SCENES = [
  {
    id: 'thinking', ms: 2600,
    setup(engine) { engine.running = true; engine.phase = 'thinking'; engine.transient = null },
  },
  {
    id: 'reasoning', ms: 3000,
    setup(engine) { engine.running = true; engine.phase = 'reasoning'; engine.transient = null },
  },
  {
    id: 'computer', ms: 3000,
    setup(engine) {
      engine.running = true; engine.phase = 'tool'; engine.transient = null
      engine.activeTools.set('demo', { id: 'demo', name: 'cua_run_code', cat: 'computer', start: 0 })
    },
  },
  {
    id: 'done', ms: 2300,
    setup(engine) {
      engine.running = false; engine.asleep = false; engine.transient = { id: 'done', start: 0, dur: 2300, soft: false }
    },
  },
  {
    id: 'dancinha', ms: 4200,
    setup(engine) { engine.transient = null; engine.playIdle('dancinha', true) },
  },
]

mkdirSync(outDir, { recursive: true })
const chunks = []
const scenes = []
let total = 0
for (const scene of SCENES) {
  const canvas = softwareCanvas()
  const engine = new BlupyEngine({ ...OUTFIT }, { canvas, now: () => 0, reducedQuery: { matches: false } })
  engine.asleep = false
  engine.idleGag = null
  engine.transient = null
  scene.setup(engine)
  const frames = Math.round(scene.ms / 1000 * FPS)
  scenes.push({ id: scene.id, start: total, frames, ms: scene.ms })
  for (let i = 0; i < frames; i++) {
    const t = i / FPS
    engine.render(t * 1000)
    const bytes = Buffer.alloc(W * H * 4)
    for (let p = 0; p < canvas.buf.length; p++) bytes[p] = Math.max(0, Math.min(255, Math.round(canvas.buf[p] * 255)))
    chunks.push(bytes)
    total++
  }
}
writeFileSync(resolve(outDir, 'demo.rgba'), Buffer.concat(chunks))
writeFileSync(resolve(outDir, 'demo.json'), JSON.stringify({ width: W, height: H, fps: FPS, frames: total, scenes }, null, 2))
console.log(`demo: ${total} frames at ${W}x${H} @ ${FPS} fps -> ${outDir}`)

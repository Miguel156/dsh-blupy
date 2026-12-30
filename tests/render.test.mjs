import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const files = ['data.js', 'art.js', 'engine.js', 'scenes-a.js', 'scenes-b.js', 'gags.js', 'i18n.js', 'styles.js']
const code = files.map(f => readFileSync(resolve(root, 'src/client', f), 'utf8')).join('\n') +
  '\n;globalThis.__api = { BlupyEngine, IDLES, WORK_ANIMS, TOOL_CATS, PRESETS, HAT_LIST, FACE_LIST, BODY_LIST, PALETTE_LIST, SIZE_PX, DOCK_SIZE_PX, PALETTES, MESSAGES, CSS, normalizeSettings, DEFAULT_SETTINGS, computeOverlayLayout, OVERLAY_LAYOUT, COMPUTER_PET_X, COMPUTER_MONITOR_DX, COMPUTER_BUBBLE_SIDE, COMMAND_PET_X, COMMAND_TERMINAL_DX, MINI_SLOT_X, MAIN_RIGHT_X, drawThoughtBubble, drawThumbsUpHand };'
const sandbox = { console, setTimeout, clearTimeout, Math, Date }
vm.createContext(sandbox)
vm.runInContext(code, sandbox)
const { BlupyEngine, IDLES, WORK_ANIMS, TOOL_CATS, PRESETS, HAT_LIST, FACE_LIST, BODY_LIST, PALETTE_LIST, SIZE_PX, DOCK_SIZE_PX, PALETTES, MESSAGES, CSS, normalizeSettings, DEFAULT_SETTINGS, computeOverlayLayout, OVERLAY_LAYOUT, COMPUTER_PET_X, COMPUTER_MONITOR_DX, COMPUTER_BUBBLE_SIDE, COMMAND_PET_X, COMMAND_TERMINAL_DX, MINI_SLOT_X, MAIN_RIGHT_X, drawThoughtBubble, drawThumbsUpHand } = sandbox.__api

function mockCanvas() {
  const calls = { fill: 0, clear: 0, rects: [], record: false }
  const ctx = {
    fillStyle: '#000',
    fillRect(x, y, w, h) { calls.fill++; if (calls.record) calls.rects.push({ x, y, w, h, color: this.fillStyle }) },
    clearRect() { calls.clear++ },
  }
  const canvas = { width: 448, height: 60, getContext: () => ctx, calls }
  ctx.canvas = canvas
  return canvas
}

function makeEngine(settings = {}, start = 1_000_000) {
  const now = { value: start }
  const canvas = mockCanvas()
  const engine = new BlupyEngine(settings, { canvas, now: () => now.value })
  return { engine, now, canvas }
}

test('manifest data: 23 outfits, 30 accessories, 29 idle tricks', () => {
  assert.equal(PRESETS.length, 23)
  assert.equal(HAT_LIST.length + FACE_LIST.length + BODY_LIST.length, 30)
  assert.equal(IDLES.length, 29)
  assert.equal(PALETTE_LIST.length, 8)
  assert.equal(WORK_ANIMS.length, 18)
  assert.equal(new Set(IDLES.map(i => i.id)).size, 29)
  for (const size of Object.values(SIZE_PX)) assert.ok(size >= 672)
})

test('every preset picks real palette and accessories', () => {
  for (const p of PRESETS) {
    assert.ok(PALETTE_LIST.includes(p.palette), p.id)
    assert.ok(p.hat === 'none' || HAT_LIST.includes(p.hat), p.id)
    assert.ok(p.face === 'none' || FACE_LIST.includes(p.face), p.id)
    assert.ok(p.body === 'none' || BODY_LIST.includes(p.body), p.id)
  }
})

test('every registered dictionary covers all visible ids', () => {
  for (const lang of Object.keys(MESSAGES)) {
    const d = MESSAGES[lang]
    const keys = []
    for (const p of PRESETS) keys.push(`preset.${p.id}`)
    for (const id of PALETTE_LIST) keys.push(`palette.${id}`)
    for (const id of HAT_LIST) keys.push(`hat.${id}`)
    for (const id of FACE_LIST) keys.push(`face.${id}`)
    for (const id of BODY_LIST) keys.push(`body.${id}`)
    for (const [id] of WORK_ANIMS) keys.push(`anim.${id}`)
    for (const i of IDLES) keys.push(`gag.${i.id}`)
    for (const k of ['title', 'subtitle', 'gear', 'aria.pet', 'aria.hint', 'tab.outfits', 'tab.mix', 'tab.anims', 'tab.settings', 'status.idle', 'status.sleep', 'status.gag', 'status.done', 'status.greet', 'status.arrive', 'status.stopped', 'status.offline', 'status.error.network', 'status.error.timeout', 'status.error.server', 'status.error.auth', 'status.error.limit', 'status.error.blocked', 'status.error.other']) keys.push(k)
    for (const c of TOOL_CATS) keys.push(`status.work.${c}`)
    const missing = keys.filter(k => typeof d[k] !== 'string' || !d[k])
    assert.deepEqual([...new Set(missing)], [], `${lang} missing keys`)
  }
})

test('new user settings have safe defaults and validation', () => {
  assert.equal(DEFAULT_SETTINGS.placement, 'below')
  assert.equal(DEFAULT_SETTINGS.overlayAlign, 'right')
  assert.equal(DEFAULT_SETTINGS.language, 'auto')
  assert.equal(DEFAULT_SETTINGS.minimized, false)
  const picked = normalizeSettings({ placement: 'above', overlayAlign: 'center', language: 'en', minimized: true })
  assert.equal(picked.placement, 'above')
  assert.equal(picked.overlayAlign, 'center')
  assert.equal(picked.language, 'en')
  assert.equal(picked.minimized, true)
  const invalid = normalizeSettings({ placement: 'side', overlayAlign: 'diagonal', language: 'xx', minimized: 'yes' })
  assert.equal(invalid.placement, 'below')
  assert.equal(invalid.overlayAlign, 'right')
  assert.equal(invalid.language, 'auto')
  assert.equal(invalid.minimized, false)
})

test('English dictionary covers the UI concepts and not just Portuguese fallbacks', () => {
  for (const key of ['title', 'subtitle', 'tab.settings', 'language', 'language.pt', 'language.en', 'position', 'position.below', 'position.above', 'overlayAlign', 'align.left', 'align.center', 'align.right', 'minimize', 'restore', 'status.work.thinking', 'status.work.reasoning', 'status.work.reply']) {
    assert.equal(typeof MESSAGES.en[key], 'string', key)
    assert.ok(MESSAGES.en[key].length > 0, key)
  }
  assert.equal(MESSAGES.en['position.above'], 'Over the chat')
  assert.equal(MESSAGES.en['status.work.thinking'], 'thinking about your message')
  assert.match(MESSAGES.en['preset.cobalto'], /Cobalt/)
  assert.match(MESSAGES.en['anim.reply'], /Typing/)
})

test('right-aligned overlay pins the mascot to the marked right-hand spot', () => {
  // Geometry measured live in the DSH renderer (CSS px) when the issue was reported.
  const anchor = { left: 280, top: 968, width: 1824.2000732421875, height: 0, viewportW: 2752, viewportH: 1104 }
  const layout = computeOverlayLayout(anchor, { size: 'md', overlayAlign: 'right' })
  assert.equal(layout.width, 980)
  assert.equal(layout.justify, 'center')
  const expectedInset = Math.max(OVERLAY_LAYOUT.rightInsetMin, Math.min(OVERLAY_LAYOUT.rightInsetMax, anchor.width * OVERLAY_LAYOUT.rightInsetRatio))
  const expectedCenter = anchor.left + anchor.width - expectedInset
  assert.ok(Math.abs(layout.left + layout.width / 2 - expectedCenter) < 0.01)
  // Mascot body centre sits ~232 CSS px above the dock's top edge, far above the old bottom-aligned row.
  const stageBottomY = anchor.viewportH - layout.bottom
  const stageHeight = layout.width * OVERLAY_LAYOUT.logicalHeight / OVERLAY_LAYOUT.logicalWidth
  const petCenterY = stageBottomY - stageHeight * (OVERLAY_LAYOUT.logicalHeight - OVERLAY_LAYOUT.petCenterFromTop) / OVERLAY_LAYOUT.logicalHeight
  assert.ok(Math.abs(petCenterY - (anchor.top - OVERLAY_LAYOUT.rightCenterRaise)) < 0.01)
  assert.ok(layout.bottom > anchor.viewportH - anchor.top + OVERLAY_LAYOUT.defaultBottomGap + 150)
})

test('left and centre overlay alignments keep their previous bottom placement', () => {
  const anchor = { left: 280, top: 968, width: 1824.2000732421875, height: 0, viewportW: 2752, viewportH: 1104 }
  const baseBottom = anchor.viewportH - anchor.top + OVERLAY_LAYOUT.defaultBottomGap
  const left = computeOverlayLayout(anchor, { size: 'md', overlayAlign: 'left' })
  assert.equal(left.left, anchor.left + 10)
  assert.equal(left.bottom, baseBottom)
  assert.equal(left.justify, 'flex-start')
  const center = computeOverlayLayout(anchor, { size: 'md', overlayAlign: 'center' })
  assert.ok(Math.abs(center.left - (anchor.left + (anchor.width - center.width) / 2)) < 0.01)
  assert.equal(center.bottom, baseBottom)
  assert.equal(center.justify, 'center')
})

test('computer scene brings the mascot beside the monitor and keeps bubbles on the left', () => {
  // Was 172+134, then 194+90; v1.3.1 brings both inward again so the mascot
  // sits right beside the screen instead of leaving a wide empty gap.
  assert.ok(COMPUTER_MONITOR_DX < 90)
  assert.ok(COMPUTER_MONITOR_DX >= 60)
  assert.ok(COMPUTER_PET_X > 194)
  assert.equal(COMPUTER_PET_X + COMPUTER_MONITOR_DX, 274)
  assert.equal(COMPUTER_BUBBLE_SIDE, 'left')
  // Thought-bubble mirroring: left-side centres are the horizontal reflection of right-side ones around the anchor.
  const rightXs = [], leftXs = []
  const recorder = out => ({ ellipse(x) { out.push(x) } })
  drawThoughtBubble(recorder(rightXs), 100, 20, 15, 1, 3, '#fff', 'right')
  drawThoughtBubble(recorder(leftXs), 100, 20, 15, 1, 3, '#fff', 'left')
  assert.ok(rightXs.length >= 9 && leftXs.length === rightXs.length)
  for (let i = 0; i < rightXs.length; i++) assert.ok(Math.abs(leftXs[i] - (200 - rightXs[i])) < 1e-9, `bubble ellipse ${i}`)
  // Default remains the right side so existing thinking scene is unchanged.
  const defaultXs = []
  drawThoughtBubble(recorder(defaultXs), 100, 20, 15, 1, 3, '#fff')
  assert.deepEqual(defaultXs, rightXs)
})

test('command scene keeps the typing mascot, keyboard and star right beside the terminal', () => {
  // Was mascot/keyboard at x=170 with the terminal at +140: an 84px gap
  // between the star/companion and the screen. v1.3.2 closes that gap.
  assert.equal(COMMAND_PET_X, 192)
  assert.equal(COMMAND_TERMINAL_DX, 62)
  // Terminal frame starts at its centre - 22; the star reaches at most +34
  // from the pet centre while it sways. Leave a few pixels of breathing room.
  const terminalLeft = COMMAND_PET_X + COMMAND_TERMINAL_DX - 22
  const starRight = COMMAND_PET_X + 34
  assert.ok(terminalLeft - starRight >= 5)
  assert.ok(terminalLeft - starRight <= 8)
})

test('mini helpers stay on the left, the main star moves right, and at most five are on stage', () => {
  assert.equal(MINI_SLOT_X.length, 5)
  assert.equal(new Set(MINI_SLOT_X).size, 5)
  const ordered = [...MINI_SLOT_X].sort((a, b) => a - b)
  for (const x of ordered) assert.ok(x > 0 && x < 224, `mini slot ${x} is on the left half`)
  for (let i = 1; i < ordered.length; i++) assert.ok(ordered[i] - ordered[i - 1] >= 34, 'adjacent minis leave room for their laptops')
  assert.ok(MAIN_RIGHT_X > 224)
  assert.equal(normalizeSettings({ maxMinis: 99 }).maxMinis, 5)
  assert.equal(normalizeSettings({ maxMinis: -3 }).maxMinis, 0)

  const { engine, now } = makeEngine({ maxMinis: 5 }, 7_000_000)
  engine.transient = null; engine.initialized = true
  assert.equal(engine.hasMiniOnStage(), false)
  assert.equal(engine.mainX(192), 192, 'without subagents every scene keeps its usual position')
  for (let i = 1; i <= 6; i++) engine.addMini('m' + i, now.value)
  assert.equal(engine.hasMiniOnStage(), true)
  assert.equal(engine.mainX(192), MAIN_RIGHT_X)
  const slotted = [...engine.minis.values()].filter(m => m.slot >= 0)
  assert.equal(slotted.length, 5, 'only five small Blupys get a place on stage')
  for (const m of slotted) assert.ok(MINI_SLOT_X[m.slot] < 224)
  assert.equal(engine.findMini('m6').slot, -1)
  assert.equal(engine.extraMiniCount, 1)
  assert.equal(engine.visibleMiniCount(), 6)
  // Hit testing follows the minis to their new left-hand positions.
  const hit = engine.pokeAt(MINI_SLOT_X[0], 46, { left: 0, top: 0, width: 448, height: 60 })
  assert.equal(hit.target, 'mini')
  assert.equal(hit.id, 'm1')
  // While a finisher is still visible the main star stays on the right in the
  // guiding pose, even after all minis are already flagged as leaving.
  for (const m of engine.minis.values()) { m.leaving = true; m.leaveAt = now.value; m.ok = true; m.stopReason = 'completed' }
  assert.equal(engine.visibleMiniCount(), 0)
  assert.equal(engine.hasMiniOnStage(), true)
  assert.equal(engine.mainX(224), MAIN_RIGHT_X)
  assert.equal(engine.activity(now.value).id, 'agent')
  now.value += 1251
  engine.update(now.value)
  assert.equal(engine.minis.size, 0)
  assert.equal(engine.hasMiniOnStage(), false)
  assert.equal(engine.mainX(192), 192)
})

test('a successful mini gives a clear thumbs-up before leaving; a failed one does not', () => {
  const pal = PALETTES.cobalt
  const drawn = []
  drawThumbsUpHand({ rect(x, y, w, h, color) { drawn.push({ x, y, w, h, color }) } }, 10, 10, pal)
  assert.ok(drawn.length > 300, 'the large hand is rasterised pixel by pixel')
  for (const tone of [pal.belly, pal.light, pal.body, '#071735']) assert.ok(drawn.some(r => r.color === tone), 'hand uses Blupy palette tone ' + tone)
  // The long, slender thumb is bright icy belly colour along its tall shaft.
  assert.ok(drawn.some(r => r.x === 21 && r.y === 10 && r.color === pal.belly), 'tall rounded thumb highlight')
  // Three horizontal navy creases divide the four folded fingers, and a
  // strong vertical navy crease separates them from the palm/thumb.
  const ink = '#071735'
  for (const row of [16, 20, 24]) assert.ok(drawn.some(r => r.x === 20 && r.y === 10 + row && r.color === ink), 'strong finger crease row ' + row)
  assert.ok(drawn.some(r => r.x === 19 && r.y === 22 && r.color === ink), 'strong vertical palm/fingers divider')
  // Colours come from the active outfit palette, so the hand matches the mini.
  const aurora = []
  drawThumbsUpHand({ rect(x, y, w, h, color) { aurora.push(color) } }, 10, 10, PALETTES.aurora)
  assert.ok(aurora.includes(PALETTES.aurora.belly) && aurora.includes(PALETTES.aurora.light) && aurora.includes(PALETTES.aurora.body))
  assert.ok(!aurora.includes(pal.belly) && !aurora.includes(pal.light))

  const leaveRects = ok => {
    const { engine, now, canvas } = makeEngine({ palette: 'cobalt', hat: 'none', face: 'none', body: 'none', motion: 'always' }, 9_000_000)
    engine.transient = null; engine.initialized = true
    canvas.calls.record = true
    const m = engine.addMini('finisher', now.value - 1000)
    m.leaving = true; m.leaveAt = now.value; m.ok = ok; m.stopReason = ok ? 'completed' : 'error'
    engine.render(now.value + 250) // 20% through the farewell, still planted
    return canvas.calls.rects
  }
  const good = leaveRects(true), bad = leaveRects(false)
  // At 20% the large blue hand sits over the raised right flipper. Its icy
  // top-row thumb highlight at y=19 is unique to the gesture.
  const highlight = r => r.color === pal.belly && r.y === 19 && r.x >= 213 && r.x <= 214
  assert.ok(good.some(highlight), 'successful finisher shows the detailed Blupy-coloured thumbs-up')
  assert.ok(good.some(r => r.color === '#071735' && r.x === 211 && r.y === 31), 'strong vertical divider is drawn over the mini')
  assert.ok(!bad.some(highlight), 'failed finisher never shows a thumbs-up')
})

test('docked layout gives the DSH readings the full row and pins Blupy to the right', () => {
  // The docked stage is intentionally narrower than the large overlay stage:
  // at 620px its body sits at the same right-hand inset as the approved right overlay.
  assert.deepEqual({ ...DOCK_SIZE_PX }, { sm: 570, md: 620, lg: 670 })
  assert.ok(DOCK_SIZE_PX.sm < DOCK_SIZE_PX.md && DOCK_SIZE_PX.md < DOCK_SIZE_PX.lg)
  for (const [key, width] of Object.entries(DOCK_SIZE_PX)) assert.ok(width < SIZE_PX[key], `${key} dock stage fits beside stats`)
  // The stylesheet makes the dock fill the composer column, lets the stock
  // readings keep natural width (no ellipsis), moves the context meter into
  // that left-hand group and gives the mascot auto margin at order 99.
  // DSH 0.4 resets --dsh-composer-card-max-width on .dock itself, and its
  // resolved-width variable is registered with inherits:false (so it is 0px
  // there). The parent still inherits the card width, so capture it there and
  // pass it down to the dock through our own inherited custom property.
  assert.ok(CSS.includes('*:has(> [data-composer-dock]):has(.bd-stage,.bd-restore-wrap){--bd-chat-width:var(--dsh-composer-card-max-width,100%)}'))
  assert.ok(CSS.includes('[data-composer-dock]:has(.bd-stage,.bd-restore-wrap){box-sizing:border-box;width:min(var(--bd-chat-width,100%),100%);max-width:100%;align-self:center;justify-content:flex-start}'))
  assert.match(CSS, /\[data-composer-dock\] \[data-composer-stat\]\{flex:0 0 auto\}/)
  assert.match(CSS, /\[data-composer-dock\] \.bd-stage\{order:99;flex:0 1 var\(--bd-dock-w,620px\);width:var\(--bd-dock-w,620px\);min-width:0;max-width:100%;margin-left:auto\}/)
  assert.match(CSS, /\[data-composer-dock\] \.bd-restore-wrap\{order:99;[^}]*margin-left:auto/)
  // Controls travel with the mascot instead of staying at the far left edge.
  assert.match(CSS, /\.bd-controls\{position:absolute;left:calc\(50% - 190px\);top:8px/)
})

test('mascot controls stay hidden until hovered or focused and remain available without hover', () => {
  // Hidden by default and click-through, so the two round buttons no longer
  // float in the strip until the pointer is over Blupy (dock or overlay).
  assert.match(CSS, /\.bd-controls\{[^}]*pointer-events:none;opacity:0;translate:0 -3px;transition:opacity \.16s ease,translate \.16s ease\}/)
  // Revealed while hovering either interactive mascot surface, the controls
  // themselves (so the pointer can travel from Blupy to them), or via Tab.
  assert.ok(CSS.includes('.bd-pet-canvas:hover~.bd-controls,.bd-overlay-hit:hover~.bd-controls,.bd-controls:hover,.bd-controls:focus-within{opacity:1;translate:0 0;pointer-events:auto}'))
  // Touch devices without hover keep them permanently visible.
  assert.ok(CSS.includes('@media (hover:none){.bd-controls{opacity:1;translate:0 0;pointer-events:auto}}'))
  // Overlay centering uses transform and is preserved alongside the fade.
  assert.ok(CSS.includes('.bd-stage-overlay .bd-controls{left:50%;top:1px;bottom:auto;transform:translateX(-50%)}'))
  // Reduced motion removes the fade/slide.
  assert.match(CSS, /@media \(prefers-reduced-motion:reduce\)\{\s*\.bd-preset,\.bd-chip,\.bd-ctl,\.bd-controls,\.bd-restore,\.bd-pet-canvas\{transition:none\}/)
})

test('renders mini helpers without throwing', () => {
  const { engine, canvas } = makeEngine({ ...DEFAULT_SETTINGS, maxMinis: 3, motion: 'always' })
  engine.transient = null
  engine.addMini('mini-1', 0)
  engine.addMini('mini-2', 0)
  assert.equal(engine.visibleMiniCount(), 2)
  assert.doesNotThrow(() => engine.render(2_000))
  assert.ok(canvas.calls.fill > 0)
  assert.ok(canvas.calls.clear > 0)
})

test('renders calm, sleeping and all work animations without throwing', () => {
  let start = 2_000_000
  for (const settings of [{}, { motion: 'reduced' }, { motion: 'always', palette: 'violet', hat: 'wizard', face: 'glasses', body: 'star', size: 'lg' }]) {
    const { engine, now, canvas } = makeEngine(settings, start)
    start += 100_000
    engine.transient = null
    engine.render(now.value); engine.render(now.value + 500)
    assert.ok(canvas.calls.fill > 100)
    engine.asleep = true; engine.render(now.value + 600)
    engine.asleep = false
    for (const cat of [...TOOL_CATS, 'thinking', 'reasoning', 'reply']) {
      if (cat === 'thinking' || cat === 'reasoning' || cat === 'reply') { engine.running = true; engine.activeTools.clear(); engine.phase = cat }
      else { engine.running = true; engine.activeTools.set('x', { id: 'x', name: 'x', cat, start: now.value }) }
      for (const dt of [0, 400, 1000]) engine.render(now.value + dt)
    }
    engine.running = false; engine.activeTools.clear()
  }
})

test('renders every one-shot and every idle gag at start, middle and end', () => {
  let clock = 3_000_000
  for (const variant of [0, 1, 2, 3]) {
    const { engine, now } = makeEngine({}, clock); clock += 20_000
    engine.transient = { id: 'arrive', start: now.value, dur: 1900, variant }
    for (const dt of [30, 500, 1100, 1700]) engine.render(now.value + dt)
  }
  for (const tr of [
    { id: 'done', dur: 2300 }, { id: 'done', dur: 2100, soft: true }, { id: 'greet', dur: 2000, woke: true }, { id: 'stopped', dur: 1600 },
    { id: 'error', dur: 3300, failure: 'network' }, { id: 'error', dur: 3300, failure: 'timeout' }, { id: 'error', dur: 3300, failure: 'server' },
    { id: 'error', dur: 3300, failure: 'auth' }, { id: 'error', dur: 3300, failure: 'limit' }, { id: 'error', dur: 3300, failure: 'blocked' }, { id: 'error', dur: 3300, failure: 'other' },
  ]) {
    const { engine, now } = makeEngine({}, clock); clock += 20_000
    engine.transient = { ...tr, start: now.value }
    for (const p of [0.05, 0.3, 0.6, 0.92]) engine.render(now.value + tr.dur * p)
  }
  for (const gag of IDLES) {
    const { engine, now } = makeEngine({}, clock); clock += 20_000
    engine.transient = null
    assert.equal(engine.playIdle(gag.id), true)
    for (const p of [0.02, 0.25, 0.5, 0.78, 0.98]) engine.render(now.value + gag.dur * p)
  }
})

test('every palette and every accessory combination renders', () => {
  let clock = 4_000_000
  for (const p of PALETTE_LIST) for (const hat of ['none', ...HAT_LIST]) {
    const { engine, now } = makeEngine({ palette: p, hat, face: 'none', body: 'none' }, clock); clock += 10
    engine.transient = null
    engine.render(now.value)
  }
  for (const face of ['none', ...FACE_LIST]) for (const body of ['none', ...BODY_LIST]) {
    const { engine, now } = makeEngine({ palette: 'cobalt', hat: 'none', face, body }, clock); clock += 10
    engine.transient = null
    engine.render(now.value)
  }
})

test('telemetry drives phases, tools, minis, turns and clicks', () => {
  const { engine, now } = makeEngine({}, 5_000_000)
  engine.transient = null
  engine.initialized = true
  engine.handleEvent({ kind: 'turn', action: 'start', turn: 1 })
  assert.equal(engine.activity(now.value).id, 'thinking')
  engine.handleEvent({ kind: 'phase', phase: 'reasoning' })
  assert.equal(engine.activity(now.value).id, 'reasoning')
  engine.handleEvent({ kind: 'phase', phase: 'reply' })
  assert.equal(engine.activity(now.value).id, 'reply')
  engine.handleEvent({ kind: 'tool', action: 'start', id: 't1', name: 'pwsh', cat: 'command' })
  assert.equal(engine.activity(now.value).id, 'command')
  engine.handleEvent({ kind: 'tool', action: 'end', id: 't1', ok: true })
  assert.equal(engine.activity(now.value).id, 'thinking')
  engine.handleEvent({ kind: 'mini', action: 'start', id: 'm1' })
  assert.equal(engine.visibleMiniCount(), 1)
  engine.handleEvent({ kind: 'mini', action: 'start', id: 'm2' })
  assert.equal(engine.visibleMiniCount(), 2)
  engine.handleEvent({ kind: 'mini', action: 'end', id: 'm1', ok: false, stopReason: 'error' })
  now.value += 1300
  engine.update(now.value)
  assert.equal(engine.visibleMiniCount(), 1)
  engine.handleEvent({ kind: 'mini', action: 'end', id: 'm2', ok: true, stopReason: 'completed' })
  now.value += 1300; engine.update(now.value)
  assert.equal(engine.visibleMiniCount(), 0)
  engine.handleEvent({ kind: 'turn', action: 'end', how: 'done' })
  assert.equal(engine.activity(now.value).id, 'done')
  // Click wakes a napper and greets.
  engine.transient = null; engine.asleep = true
  const hit = engine.pokeAt(224 * 2, 35 * 2, { left: 0, top: 0, width: 448 * 2, height: 60 * 2 })
  assert.equal(hit.target, 'main')
  assert.equal(engine.asleep, false)
  assert.equal(engine.activity(now.value).id, 'greet')
})

test('idle scheduler picks only enabled tricks, naps after quiet time and wakes', () => {
  let t = 6_000_000
  const { engine, now } = makeEngine({ idleRate: 'frequent', napMinutes: 2 }, t)
  engine.transient = null
  engine.initialized = true
  engine.lastActivityAt = now.value
  engine.nextIdleAt = now.value + 1
  // disable all but one
  const enabled = {}
  for (const i of IDLES) enabled[i.id] = i.id === 'bolhas'
  engine.setSettings({ enabled })
  engine.render(now.value + 2)
  assert.equal(engine.activity(now.value + 2).id, 'bolhas')
  engine.render(now.value + 10_000)
  now.value += 2 * 60_000 + 5
  engine.render(now.value)
  assert.equal(engine.activity(now.value).id, 'sleep')
  engine.handleEvent({ kind: 'turn', action: 'start', turn: 2 })
  assert.equal(engine.asleep, false)
  assert.equal(engine.activity(now.value).id, 'thinking')
})

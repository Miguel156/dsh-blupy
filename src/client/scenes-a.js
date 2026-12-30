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

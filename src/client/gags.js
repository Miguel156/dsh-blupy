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

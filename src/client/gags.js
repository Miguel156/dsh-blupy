/* 27 small things to do while waiting. */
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
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.7, { eye: 'happy', mouth: 'o', lookX: 0.2, lookY: -0.7 })
      for (let i = 0; i < 8; i++) {
        const k = (t * 0.34 + i * 0.13) % 1
        const bx = x0 + 2 + Math.sin(i * 2.4 + k * 5) * (4 + k * 24)
        const by = 26 - k * 25
        drawBubble(g, bx, by, 1.3 + (i % 3) * 0.8 + k * 1.6, (1 - k) * 0.9)
        if (i === 2 && k > 0.72) { g.ctx.globalAlpha = (k - 0.72) * 3; drawSpark(g, bx, by, 1, C.white); g.ctx.globalAlpha = 1 }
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
      const yawn = burst(p, 0.5, 0.38)
      D(x0, BASE_Y + Math.sin(now * 0.002) * 0.5 + yawn * 0.8, { eye: yawn > 0.25 ? 'sleepy' : 'normal', mouth: yawn > 0.25 ? 'yawn' : 'smile', armR: yawn > 0.4 ? 'up' : 'rest', lookY: -0.3 })
      if (yawn > 0.2) { g.ellipse(x0 - 16, 30 + (1 - yawn) * 2, 1.4, 2, C.aqua); g.rect(x0 - 17, 28 + (1 - yawn) * 2, 1, 2, C.aqua) }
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
      for (let i = 0; i < 3; i++) { const k = (p * 1.3 + i * 0.28) % 1; drawNote(g, x0 - 26 - i * 10 - k * 6, 27 - k * 16, i % 2 ? C.gold : C.pink, i === 1 ? 1 : 0) }
      g.ctx.globalAlpha = 0.22 + 0.16 * Math.abs(s); g.ellipse(x0, BASE_Y + 1, 27 + Math.abs(s) * 3, 3, C.aqua); g.ctx.globalAlpha = 1
      break
    }
    case 'cantarola': {
      D(x0, BASE_Y - Math.abs(Math.sin(dt * 0.006)) * 2.2, { eye: 'happy', mouth: p < 0.8 ? 'o' : 'smile', armL: 'mid', armR: 'up', lookY: -0.3 })
      for (let i = 0; i < 4; i++) { const k = (p * 1.15 + i * 0.22) % 1; drawNote(g, x0 - 32 + i * 24 + Math.sin(k * 7 + i) * 4, 30 - k * 22, [C.gold, C.pink, C.aqua, C.mint][i], i % 2) }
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
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.4, { eye: wink ? 'wink' : 'normal', mouth: wink ? 'happy' : 'smile', lookX: 0.2 })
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
      const covered = (p > 0.14 && p < 0.36) || (p > 0.68 && p < 0.84)
      D(x0, BASE_Y + Math.sin(now * 0.004) * 0.4, { eye: covered ? 'normal' : (p >= 0.36 && p < 0.5 ? 'happyWink' : 'happy'), mouth: covered ? 'smile' : 'happy', coverEyes: covered, lookX: p >= 0.5 && p < 0.68 ? 0.4 : 0 })
      if (p > 0.5 && p < 0.68) drawSpark(g, x0 + 28, 24, 1, C.aqua, Math.sin((p - 0.5) / 0.18 * Math.PI))
      if (p > 0.68 && p < 0.84) drawSpark(g, x0 - 28, 28, 1, C.gold, Math.sin((p - 0.68) / 0.16 * Math.PI))
      break
    }
    case 'espreguica': {
      const lean = Math.sin(p * Math.PI * 2)
      D(x0 + lean * 9, BASE_Y + Math.abs(lean) * 0.6, { eye: p < 0.6 ? 'happy' : 'normal', mouth: p < 0.6 ? 'o' : 'smile', armL: lean > 0 ? 'up' : 'mid', armR: lean < 0 ? 'up' : 'mid', lookX: lean * 0.5, lookY: 0.2 })
      drawSpark(g, x0 - lean * 34, 22, 1, C.sky, Math.abs(lean) * 0.8)
      break
    }
    case 'bolha_gigante': {
      const grow = p < 0.68 ? easeOut(p / 0.68) : 1, pop = p >= 0.68 ? (p - 0.68) / 0.22 : 0
      const r = 3 + grow * 13 * (pop < 1 ? 1 + pop * 0.35 : 1), bx = x0 + 33 + grow * 4, by = 25 - grow * 6
      if (pop < 1) { drawBubble(g, bx, by, r, 0.82 - pop * 0.5); if (r > 8) { g.ctx.globalAlpha = 0.35; g.ellipse(bx - r * 0.32, by - r * 0.35, r * 0.28, r * 0.12, C.white); g.ctx.globalAlpha = 1 } }
      if (pop > 0 && pop < 1) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; drawBubble(g, bx + Math.cos(a) * (r + pop * 12), by + Math.sin(a) * (r + pop * 10), 1.4 * (1 - pop) + 0.5, 1 - pop) }
      D(x0, BASE_Y + Math.sin(now * 0.004) * 0.5, { eye: pop > 0 && pop < 0.9 ? 'happy' : 'wide', mouth: p < 0.68 ? 'o' : 'happy', lookX: 0.8, lookY: -0.5, armR: p < 0.68 ? 'rest' : 'up' })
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
      const tw = Math.sin(p * Math.PI * 2), squash = 1 - 0.16 * Math.abs(tw)
      D(x0, BASE_Y - Math.abs(tw) * 3, { eye: p < 0.8 ? 'happy' : 'normal', mouth: 'happy', armL: tw > 0 ? 'up' : 'mid', armR: tw > 0 ? 'mid' : 'up', lookX: tw * 0.6, sx: squash, sy: 1 + 0.06 * Math.abs(tw) })
      for (let i = 0; i < 5; i++) { const a = p * 10 + i * 1.256, rr = 25 + i * 2.5; drawSpark(g, x0 + Math.cos(a) * rr, 34 + Math.sin(a) * rr * 0.42, 1, [C.gold, C.aqua, C.pink, C.mint, C.sky][i], env * 0.9) }
      g.ctx.globalAlpha = env * 0.3; g.ellipse(x0, 46, 24, 3.4, C.aqua); g.ctx.globalAlpha = 1
      break
    }
    case 'soluco': {
      const impact = Math.pow(Math.max(0, Math.sin(p * Math.PI * 6)), 4)
      D(x0, BASE_Y - impact * 3, { eye: impact > 0.4 ? 'wide' : 'normal', mouth: impact > 0.4 ? 'o' : 'smile', armL: impact > 0.4 ? 'up' : 'rest', armR: impact > 0.4 ? 'up' : 'rest', lookY: impact > 0.4 ? -0.6 : 0 })
      if (impact > 0.15) { drawBubble(g, x0 - 17, 25 - impact * 3, 2 + impact * 1.5, impact * 0.9); drawSpark(g, x0 + 22, 22 - impact * 3, 1, C.sky, impact) }
      break
    }
    case 'hipnose': {
      D(x0, BASE_Y + Math.sin(now * 0.003) * 0.6, { eye: 'swirl', mouth: 'o', lookX: Math.sin(p * Math.PI * 4) * 0.8, lookY: -0.4 })
      const hy = 13 + Math.sin(now * 0.006) * 2
      for (let i = 0; i < 3; i++) g.ring(x0 + 1, hy, 10 - i * 2.4, 5 - i * 1.2, 1.1, ['#ffd166', '#7be8ff', '#ff9cc8'][i], now * 0.004 * (i % 2 ? -1 : 1), now * 0.004 * (i % 2 ? -1 : 1) + Math.PI * 1.55)
      break
    }
    case 'cochicho': {
      const whisper = Math.sin(dt * 0.012) > 0
      D(x0, BASE_Y + Math.sin(now * 0.004) * 0.4, { eye: 'normal', mouth: whisper ? 'o' : 'smile', armR: 'head', lookX: 0.7, lookY: -0.1 })
      for (let i = 0; i < 3; i++) { const k = (p * 1.2 + i * 0.3) % 1; g.rect(x0 + 11 + k * 12, 37 - i * 3, Math.max(1, 3 - i), 1, `rgba(220,236,255,${(1 - k) * 0.8})`) }
      drawSpark(g, x0 + 31, 22, 1, C.sky, 0.4 + 0.3 * Math.sin(now * 0.007))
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
    default: drawIdle(engine, g, now, pal)
  }
}

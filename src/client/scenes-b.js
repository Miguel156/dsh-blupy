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

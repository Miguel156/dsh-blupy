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

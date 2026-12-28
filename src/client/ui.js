/* Wardrobe store, React components and the Host telemetry client. */

let pluginCtx = null
let tBound = null

function tr(key) {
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
  listeners: new Set(),
  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn) },
  emit() { for (const fn of [...this.listeners]) { try { fn() } catch {} } },
  update(patch) {
    this.settings = normalizeSettings({ ...this.settings, ...patch })
    saveSettings(this.settings)
    this.emit()
  },
  reset() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem(LEGACY_STORAGE_KEY)
      }
    } catch {}
    this.settings = normalizeSettings(null)
    this.emit()
  },
  openFor(sessionId) { this.open = true; this.emit() },
  close() { if (this.open) { this.open = false; this.emit() } },
  playIdle(id) { try { this.engine?.playIdle(id, true) } catch {} },
}

function useWardrobe() {
  const [, force] = React.useReducer(x => x + 1, 0)
  React.useEffect(() => wardrobeStore.subscribe(force), [])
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

function BlupyStage({ sessionId }) {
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

  return h(React.Fragment, null,
    h('style', null, CSS),
    h('div', { className: 'bd-stage' },
      h('div', { className: 'bd-stage-inner', style: { '--bd-w': `${SIZE_PX[settings.size]}px` } },
        h('button', {
          type: 'button', className: 'bd-pet-canvas', onClick, onContextMenu: openWardrobe, onKeyDown,
          'aria-label': ariaLabel, title: tr('aria.hint'),
        }, h('canvas', { ref: canvasRef, width: W, height: H, 'aria-hidden': true })),
        h('button', { type: 'button', className: 'bd-gear', onClick: openWardrobe, 'aria-label': tr('gear'), title: tr('gear') },
          h('svg', { viewBox: '0 0 24 24', width: 16, height: 16, 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' },
            h('path', { d: 'M4 7h8M17 7h3M4 12h3M12 12h8M4 17h9M18 17h2' }),
            h('circle', { cx: 14.5, cy: 7, r: 2.3 }),
            h('circle', { cx: 9.5, cy: 12, r: 2.3 }),
            h('circle', { cx: 15.5, cy: 17, r: 2.3 }),
          )),
        connection === 'retry' ? h('span', { className: 'bd-live-offline', 'aria-hidden': true }, tr('status.offline')) : null,
        h('span', { className: 'bd-sr-only', role: 'status', 'aria-live': 'polite' }, `${tr('aria.pet')}: ${statusText}.`),
      ),
    ),
  )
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
    const id = setTimeout(() => closeRef.current?.focus(), 30)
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
      playable ? h('button', { type: 'button', className: 'bd-test', onClick: () => wardrobeStore.playIdle(id), title: tr('try') }, tr('try')) : null,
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
    className: 'bd-overlay', role: 'presentation',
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
      h('div', { className: 'bd-content', role: 'tabpanel', id: `bd-panel-${tab}`, 'aria-labelledby': `bd-tab-${tab}` }, body),
      h('div', { className: 'bd-foot' },
        h('span', null, tr('footer')),
        h('span', { className: 'bd-footer-tip' }, tr('shortcutHint')),
      ),
    ),
  )
}

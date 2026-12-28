/**
 * Blupy — Host half.
 *
 * Watches only the shape of what DSH is doing (phase, tool name, outcome and
 * subagent lifecycle) and serves a tiny authenticated long-poll feed to the
 * Client mascot. It never reads prompts, model output, tool arguments or tool
 * results, and it makes no network requests of its own.
 */

export const name = 'blupy';
export const inject = ['connection'];

export const API_ROOT = '/api/dsh-blupy';
export const PROTOCOL = 1;
export const MAX_EVENTS = 320;
export const MAX_SESSIONS = 96;
export const WAIT_MS = 12_000;

const CATEGORY_RULES = [
  ['command', /^(pwsh|powershell|bash|shell|run_command|run_shell|exec_command|terminal_open|terminal_send|terminal_read|terminal_signal|terminal_close|terminal_list|job_output|job_list|job_kill)$/i],
  ['edit', /^(edit|write|apply_patch|multi_edit|patch|str_replace|notebook_edit|create_skill)$/i],
  ['web', /^(web_fetch|web_search|browse|browser_|fetch_url)/i],
  ['computer', /^(cua_|computer_|desktop_)/i],
  ['mail', /^(send_message|im_send|im_reply|im_send_file|email_|mail_)/i],
  ['schedule', /^(schedule_create|schedule_edit|schedule_list|schedule_view|schedule_)/i],
  ['wait', /^(ask_user_question|wait_agent|wait_|ask_)/i],
  ['agent', /^(subagent|subagent_fork|subagent_oar|connector_subagent|workflow|ralph|list_agents|list_subagent_models|list_connector_agents|list_connector_sessions|team_task_|send_message)/i],
  ['plan', /^(create_goal|get_goal|update_goal|timeline_|create_plan|plan_)/i],
  ['read', /^(read|read_image|glob|grep|find_files|search_files|list_dir|list_files|session_search|session_event_search|session_trace|session_event_trace|session_event_read|read_connector_session|im_read|im_history|im_members|im_read_file|im_read_image|user_terminal_list|user_terminal_read|skill|load_workspace_dependencies|cordis_inspect|get_|list_)/i],
  ['present', /^(present|attach|upload|share)/i],
]

/** Map a tool name to a visual activity without looking at its arguments. */
export function categorizeTool(toolName) {
  const name = String(toolName ?? '')
  for (const [category, rule] of CATEGORY_RULES) {
    if (rule.test(name)) return category
  }
  return 'tool'
}

/** Only the failure class crosses the wire; messages and stack traces never do. */
export function classifyFailure(error) {
  const code = String(error?.code ?? error?.name ?? error?.type ?? '').toLowerCase()
  const status = Number(error?.status ?? error?.statusCode ?? 0)
  if (/rate.?limit|quota|billing|balance|insufficient|usage|out.of.usage/.test(code) || status === 402 || status === 429) return 'limit'
  if (/auth|unauthor|forbidden|invalid.*(key|token)|login|expired/.test(code) || status === 401 || status === 403) return 'auth'
  if (/timeout|timed.?out|etimedout/.test(code)) return 'timeout'
  if (/network|offline|econn|enotfound|eai_again|fetch|socket|connection|unreachable|dns/.test(code)) return 'network'
  if (status >= 500 || /overload|server|internal|bad.?gateway/.test(code)) return 'server'
  return 'other'
}

/** Normalize DSH's durable TurnEndReason for the mascot. */
export function turnOutcome(reason) {
  const kind = typeof reason === 'string' ? reason : reason?.kind
  if (kind === 'completed') return { how: 'done' }
  if (kind === 'error') return { how: 'error', failure: classifyFailure(reason.error) }
  if (kind === 'max-tokens') return { how: 'max-tokens' }
  if (kind === 'blocked') return { how: 'blocked' }
  if (kind === 'aborted' || kind === 'interrupted') {
    const by = reason.reason?.kind ?? reason.cause?.kind ?? 'other'
    return { how: 'stopped', by: by === 'user' ? 'user' : by === 'hook' ? 'hook' : 'other' }
  }
  if (kind === 'forked') return { how: 'stopped', by: 'fork' }
  return { how: 'stopped', by: 'other' }
}

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  },
})

/**
 * In-memory activity projection. One instance per Host activation.
 * Event sequence numbers live only in this process; nothing is persisted or
 * written to the session log.
 */
export class BlupyHub {
  constructor() {
    this.seq = 0
    this.sessions = new Map()
    this.children = new Map()
    this.disposed = false
  }

  now() {
    return Date.now()
  }

  session(id) {
    let s = this.sessions.get(id)
    if (s) {
      s.lastTouchedAt = this.now()
      return s
    }
    s = {
      id,
      lastSeq: 0,
      trimBefore: 0,
      lastTouchedAt: this.now(),
      events: [],
      waiters: new Set(),
      state: {
        running: false,
        phase: 'idle',
        phaseSince: this.now(),
        startedAt: 0,
        lastAt: 0,
        activeTools: new Map(),
        minis: new Map(),
        waiting: 0,
        lastOutcome: null,
      },
    }
    this.sessions.set(id, s)
    this.prune()
    return s
  }

  prune() {
    if (this.sessions.size <= MAX_SESSIONS) return
    const candidates = [...this.sessions.values()]
      .filter(s => s.idle && s.waiters.size === 0)
      .sort((a, b) => a.lastTouchedAt - b.lastTouchedAt)
    while (this.sessions.size > MAX_SESSIONS && candidates.length) {
      const victim = candidates.shift()
      this.sessions.delete(victim.id)
    }
  }

  snapshotOf(s) {
    const st = s.state
    return {
      running: st.running,
      phase: st.phase,
      phaseSince: st.phaseSince,
      startedAt: st.startedAt,
      lastAt: st.lastAt,
      activeTools: [...st.activeTools.values()].map(t => ({ id: t.id, name: t.name, cat: t.cat, since: t.since })),
      minis: [...st.minis.values()].map(m => ({ id: m.id, since: m.since })),
      waiting: st.waiting,
      lastOutcome: st.lastOutcome,
    }
  }

  payload(s, since) {
    const firstKept = s.events[0]?.seq ?? Infinity
    const lost = typeof since === 'number' && since < s.trimBefore
    const events = typeof since === 'number' && !lost ? s.events.filter(e => e.seq > since) : []
    return {
      ok: true,
      protocol: PROTOCOL,
      sessionId: s.id,
      seq: s.lastSeq,
      now: this.now(),
      snapshot: this.snapshotOf(s),
      events,
      reset: lost || (typeof since === 'number' && (since > s.lastSeq || (events.length === 0 && s.lastSeq > since && firstKept > since + 1))),
    }
  }

  /** Append one normalized event for a root Session and wake its waiters. */
  emit(rootId, event) {
    if (this.disposed) return
    const s = this.session(rootId)
    this.seq += 1
    const at = this.now()
    const entry = { seq: this.seq, at, ...event }
    s.lastSeq = entry.seq
    s.lastTouchedAt = at
    s.state.lastAt = at
    s.events.push(entry)
    while (s.events.length > MAX_EVENTS) {
      const dropped = s.events.shift()
      s.trimBefore = dropped.seq
    }
    this.flush(s)
  }

  flush(s) {
    if (s.waiters.size === 0) return
    for (const waiter of [...s.waiters]) {
      if (s.lastSeq > waiter.since || s.trimBefore > waiter.since) {
        this.settle(s, waiter, this.payload(s, waiter.since))
      }
    }
  }

  settle(s, waiter, body) {
    if (!s.waiters.delete(waiter)) return
    clearTimeout(waiter.timer)
    try { waiter.signal?.removeEventListener('abort', waiter.onAbort) } catch {}
    waiter.resolve(json(body))
  }

  async waitForPet(sessionId, sinceRaw, signal) {
    const s = this.session(sessionId)
    if (sinceRaw === null || sinceRaw === undefined || sinceRaw === '') {
      return json({ ...this.payload(s, undefined), reset: false })
    }
    const since = Number(sinceRaw)
    if (!Number.isFinite(since) || since < 0) return json({ ok: false, error: 'invalid-since' }, 400)
    if (since > s.lastSeq || since < s.trimBefore) {
      return json({ ...this.payload(s, since), events: [], reset: true })
    }
    if (s.lastSeq > since) return json(this.payload(s, since))
    if (signal?.aborted) return json({ ...this.payload(s, since), events: [], reset: false })

    return new Promise((resolve) => {
      const waiter = { since, resolve, signal, timer: null, onAbort: null }
      waiter.onAbort = () => this.settle(s, waiter, { ...this.payload(s, since), events: [], reset: false })
      waiter.timer = setTimeout(() => this.settle(s, waiter, { ...this.payload(s, since), events: [], reset: false, heartbeat: true }), WAIT_MS)
      waiter.timer.unref?.()
      s.waiters.add(waiter)
      signal?.addEventListener('abort', waiter.onAbort, { once: true })
    })
  }

  setPhase(s, phase) {
    if (s.state.phase === phase) return
    s.state.phase = phase
    s.state.phaseSince = this.now()
    this.emit(s.id, { kind: 'phase', phase })
  }

  turnStart(id, turn) {
    if (this.children.has(id)) return
    const s = this.session(id)
    if (s.state.running) return
    const now = this.now()
    s.state.running = true
    s.state.phase = 'thinking'
    s.state.phaseSince = now
    s.state.startedAt = now
    s.state.lastOutcome = null
    s.idle = false
    this.emit(id, { kind: 'turn', action: 'start', turn: Number(turn) || 0 })
  }

  turnEnd(id, reason) {
    if (this.children.has(id)) return
    const s = this.session(id)
    const outcome = turnOutcome(reason)
    for (const t of [...s.state.activeTools.values()]) {
      this.emit(id, { kind: 'tool', action: 'end', id: t.id, name: t.name, cat: t.cat, ok: false, aborted: true })
    }
    s.state.activeTools.clear()
    s.state.running = false
    s.state.phase = 'idle'
    s.state.phaseSince = this.now()
    s.state.lastOutcome = outcome
    this.emit(id, { kind: 'turn', action: 'end', ...outcome })
    s.idle = true
    this.prune()
  }

  assistantStream(agent, frame) {
    const id = agent?.id
    if (!id || this.children.has(id)) return
    if (frame?.type !== 'chunk') return
    const chunk = frame.chunk
    if (!chunk) return
    const s = this.session(id)
    if (!s.state.running) return
    if (chunk.type === 'reasoning-delta') this.setPhase(s, 'reasoning')
    else if (chunk.type === 'text-delta') this.setPhase(s, 'reply')
  }

  sessionEvent(session, event) {
    const id = session?.id
    if (!id || !event || this.children.has(id)) return
    const s = this.session(id)
    if (event.type === 'turn/start') {
      this.turnStart(id, event.data?.turn)
    } else if (event.type === 'turn/end') {
      this.turnEnd(id, event.data?.reason)
    } else if (event.type === 'tool/call') {
      const callId = String(event.data?.callId ?? '')
      const name = String(event.data?.name ?? 'tool')
      const cat = categorizeTool(name)
      const at = this.now()
      s.state.activeTools.set(callId, { id: callId, name, cat, since: at })
      s.state.phase = 'tool'
      s.state.phaseSince = at
      this.emit(id, { kind: 'tool', action: 'start', id: callId, name, cat })
    } else if (event.type === 'tool/result') {
      const callId = String(event.data?.message?.toolCallId ?? '')
      const active = s.state.activeTools.get(callId)
      const name = active?.name ?? 'tool'
      const cat = active?.cat ?? categorizeTool(name)
      const ok = event.data?.message?.isError !== true && event.data?.error === undefined
      s.state.activeTools.delete(callId)
      this.emit(id, { kind: 'tool', action: 'end', id: callId, name, cat, ok })
      if (s.state.activeTools.size === 0 && s.state.running) this.setPhase(s, 'thinking')
    }
  }

  rootFor(parentId) {
    return this.children.get(parentId)?.root ?? parentId
  }

  subagentStart(info) {
    const parentId = info?.parentSessionId
    const childId = info?.id
    if (!parentId || !childId) return
    const root = this.rootFor(parentId)
    this.children.set(childId, { root, parentId, ended: false })
    const s = this.session(root)
    const at = this.now()
    s.state.minis.set(childId, { id: childId, since: at })
    this.emit(root, { kind: 'mini', action: 'start', id: childId, provider: String(info.provider ?? '') })
  }

  subagentEnd(info) {
    const childId = info?.id
    if (!childId) return
    const known = this.children.get(childId)
    const root = known?.root ?? this.rootFor(info?.parentSessionId)
    if (!root) return
    if (known) known.ended = true
    const s = this.session(root)
    s.state.minis.delete(childId)
    const stopReason = String(info?.stopReason ?? 'completed')
    this.emit(root, { kind: 'mini', action: 'end', id: childId, stopReason, ok: stopReason === 'completed' })
  }

  agentError(payload) {
    const id = payload?.agent?.id
    if (!id || this.children.has(id)) return
    const s = this.session(id)
    if (s.state.phase === 'error') return
    this.emit(id, { kind: 'error', failure: classifyFailure(payload.error) })
  }

  /**
   * Safety net for adapters where a running agent is observed before (or
   * without) a durable turn/start reaching this plugin. Real stream phases
   * and tool calls replace this generic thinking state as they arrive.
   */
  agentStatus(payload) {
    const id = payload?.agent?.id
    if (!id || this.children.has(id)) return
    if (payload?.status !== 'running') return
    this.turnStart(id, 0)
  }

  dispose() {
    this.disposed = true
    for (const s of this.sessions.values()) {
      for (const waiter of [...s.waiters]) {
        this.settle(s, waiter, { ...this.payload(s, waiter.since), events: [], reset: false })
      }
    }
    this.sessions.clear()
    this.children.clear()
  }
}

/** Attach to a Cordis Host context. Kept separate so tests can drive the Hub alone. */
export function apply(ctx) {
  const hub = new BlupyHub()
  // Agent- and subagent-scoped events use a scoped dispatcher. A plugin at the
  // profile root must explicitly opt in to global delivery; without this,
  // assistant-stream frames never arrive and reasoning/reply stay invisible.
  const global = { global: true }

  ctx.on('agent/assistant-stream', (payload) => {
    hub.assistantStream(payload?.agent, payload?.frame)
  }, global)
  ctx.on('session/event', (session, event) => {
    hub.sessionEvent(session, event)
  }, global)
  ctx.on('agent/status', (payload) => hub.agentStatus(payload), global)
  ctx.on('subagent/start', (info) => hub.subagentStart(info), global)
  ctx.on('subagent/end', (info) => hub.subagentEnd(info), global)
  ctx.on('agent/error', (payload) => hub.agentError(payload), global)

  ctx.effect(() => {
    const petRoute = ctx.connection.fetch.register({
      path: `${API_ROOT}/pet`,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const url = new URL(request.url)
          const sessionId = url.searchParams.get('sessionId') ?? ''
          if (!/^[\w.:-]{1,160}$/.test(sessionId)) return json({ ok: false, error: 'invalid-session' }, 400)
          return await hub.waitForPet(sessionId, url.searchParams.get('since'), request.signal)
        } catch (error) {
          return json({ ok: false, error: 'internal' }, 500)
        }
      },
    })
    const healthRoute = ctx.connection.fetch.register({
      path: `${API_ROOT}/health`,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async () => json({
        ok: true,
        plugin: 'dsh-blupy',
        protocol: PROTOCOL,
        sessions: hub.sessions.size,
        events: hub.seq,
        waitMs: WAIT_MS,
      }),
    })
    return () => {
      hub.dispose()
      for (const disposeRoute of [petRoute, healthRoute]) {
        Promise.resolve().then(disposeRoute).catch(() => {})
      }
    }
  }, 'blupy: telemetria e rotas')
}

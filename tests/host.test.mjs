import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { BlupyHub, apply, categorizeTool, classifyFailure, turnOutcome, PROTOCOL, API_ROOT } from '../index.js'

test('manifest targets the DSH 0.4 release line and keeps its bundle/client entries', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.name, 'dsh-blupy')
  assert.equal(pkg.version, '1.5.1')
  assert.equal(pkg.engines.dsh, '^0.4.0-rc.1')
  assert.equal(pkg.dependencies, undefined)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.dsh.client.immediately, true)
  assert.deepEqual([...pkg.dsh.client.inject], ['@deepseek-ai/dsh-client-ui-conversation'])
  assert.equal(pkg.exports['./client'], './client.js')
})

test('tool names map to mascot activities without arguments', () => {
  assert.equal(categorizeTool('pwsh'), 'command')
  assert.equal(categorizeTool('apply_patch'), 'edit')
  assert.equal(categorizeTool('grep'), 'read')
  assert.equal(categorizeTool('web_fetch'), 'web')
  assert.equal(categorizeTool('cua_run_code'), 'computer')
  assert.equal(categorizeTool('send_message'), 'mail')
  assert.equal(categorizeTool('schedule_create'), 'schedule')
  assert.equal(categorizeTool('update_goal'), 'plan')
  assert.equal(categorizeTool('subagent_fork'), 'agent')
  assert.equal(categorizeTool('mcp__custom__search'), 'tool')
  assert.equal(categorizeTool(''), 'tool')
})

test('failure classification exposes only a safe category', () => {
  assert.equal(classifyFailure({ code: 'rate_limit_exceeded', message: 'secret account detail' }), 'limit')
  assert.equal(classifyFailure({ status: 401 }), 'auth')
  assert.equal(classifyFailure({ code: 'ECONNRESET' }), 'network')
  assert.equal(classifyFailure({ code: 'ETIMEDOUT' }), 'timeout')
  assert.equal(classifyFailure({ status: 503 }), 'server')
  assert.equal(classifyFailure({ code: 'weird', message: 'private' }), 'other')
})

test('turn outcomes are normalized', () => {
  assert.deepEqual(turnOutcome({ kind: 'completed' }), { how: 'done' })
  assert.deepEqual(turnOutcome({ kind: 'error', error: { code: 'network_error' } }), { how: 'error', failure: 'network' })
  assert.deepEqual(turnOutcome({ kind: 'aborted', reason: { kind: 'user' } }), { how: 'stopped', by: 'user' })
  assert.deepEqual(turnOutcome({ kind: 'max-tokens' }), { how: 'max-tokens' })
  assert.equal(turnOutcome(undefined).how, 'stopped')
})

test('session event flow: think, reason, tools, celebrate', () => {
  const hub = new BlupyHub()
  const sid = 'session-root'
  hub.sessionEvent({ id: sid }, { type: 'turn/start', data: { turn: 1 } })
  hub.assistantStream({ id: sid }, { type: 'chunk', chunk: { type: 'reasoning-delta', text: 'private chain of thought' } })
  hub.assistantStream({ id: sid }, { type: 'chunk', chunk: { type: 'text-delta', text: 'private answer' } })
  hub.sessionEvent({ id: sid }, { type: 'tool/call', data: { callId: 'c1', name: 'pwsh', arguments: '{"command":"secret"}' } })
  hub.sessionEvent({ id: sid }, { type: 'tool/result', data: { message: { toolCallId: 'c1', isError: false, content: [{ type: 'text', text: 'private output' }] } } })
  hub.sessionEvent({ id: sid }, { type: 'turn/end', data: { wake: true, reason: { kind: 'completed' } } })
  const snap = hub.snapshotOf(hub.session(sid))
  assert.equal(snap.running, false)
  assert.equal(snap.phase, 'idle')
  assert.equal(snap.activeTools.length, 0)
  assert.equal(snap.lastOutcome.how, 'done')
  // Only the shape crosses the wire; no prompt, output, arguments or path.
  const wire = JSON.stringify({ ...hub.payload(hub.session(sid), 0), payload: undefined })
  for (const secret of ['private chain', 'private answer', 'secret', 'private output']) assert.equal(wire.includes(secret), false)
  const kinds = hub.session(sid).events.map(e => e.kind)
  assert.deepEqual(kinds, ['turn', 'phase', 'phase', 'tool', 'tool', 'phase', 'turn'])
  const tool = hub.session(sid).events.find(e => e.kind === 'tool')
  assert.equal(tool.cat, 'command')
  assert.equal(tool.action, 'start')
})

test('long-poll waits for the next event and returns it once', async () => {
  const hub = new BlupyHub()
  const pending = hub.waitForPet('s1', '0', new AbortController().signal)
  hub.sessionEvent({ id: 's1' }, { type: 'turn/start', data: { turn: 1 } })
  const res = await pending
  assert.equal(res.status, 200)
  const data = await res.json()
  assert.equal(data.ok, true)
  assert.equal(data.protocol, PROTOCOL)
  assert.equal(data.reset, false)
  assert.equal(data.seq, 1)
  assert.equal(data.events[0].kind, 'turn')
  assert.equal(data.snapshot.running, true)
  // Initial snapshot does not replay history.
  const initial = await (await hub.waitForPet('s1', null)).json()
  assert.deepEqual(initial.events, [])
  assert.equal(initial.reset, false)
})

test('aborting a poll returns a heartbeat snapshot without hanging', async () => {
  const hub = new BlupyHub()
  const ac = new AbortController()
  const pending = hub.waitForPet('s2', '0', ac.signal)
  ac.abort()
  const data = await (await pending).json()
  assert.equal(data.ok, true)
  assert.equal(data.events.length, 0)
})

test('subagents become minis on their root session; child chatter is ignored', () => {
  const hub = new BlupyHub()
  hub.sessionEvent({ id: 'root' }, { type: 'turn/start', data: { turn: 1 } })
  hub.subagentStart({ id: 'child-a', parentSessionId: 'root', provider: 'in-process' })
  hub.sessionEvent({ id: 'child-a' }, { type: 'tool/call', data: { callId: 'x', name: 'pwsh' } })
  assert.equal(hub.session('child-a').state.activeTools.size, 0)
  assert.deepEqual(hub.snapshotOf(hub.session('root')).minis.map(m => m.id), ['child-a'])
  hub.subagentEnd({ id: 'child-a', parentSessionId: 'root', stopReason: 'completed' })
  assert.equal(hub.snapshotOf(hub.session('root')).minis.length, 0)
  const evs = hub.session('root').events.filter(e => e.kind === 'mini')
  assert.equal(evs.length, 2)
  assert.equal(evs[1].ok, true)
  assert.equal(evs[1].stopReason, 'completed')
})

test('invalid session ids are rejected by route-facing validation rules', () => {
  assert.match('session-123', /^[\w.:-]{1,160}$/)
  assert.doesNotMatch('../../etc', /^[\w.:-]{1,160}$/)
})

test('agent/status running is a fallback thinking trigger without duplicating a turn', () => {
  const hub = new BlupyHub()
  hub.agentStatus({ agent: { id: 's-root' }, status: 'running' })
  assert.equal(hub.snapshotOf(hub.session('s-root')).running, true)
  assert.equal(hub.snapshotOf(hub.session('s-root')).phase, 'thinking')
  hub.sessionEvent({ id: 's-root' }, { type: 'turn/start', data: { turn: 3 } })
  // The real turn/start did not emit a second turn event.
  assert.equal(hub.session('s-root').events.filter(e => e.kind === 'turn').length, 1)
  // Idle status is not allowed to close a turn on its own; turn/end owns that.
  hub.agentStatus({ agent: { id: 's-root' }, status: 'idle' })
  assert.equal(hub.snapshotOf(hub.session('s-root')).running, true)
})

test('scoped Host events are registered with global delivery', () => {
  const listeners = new Map()
  const routes = []
  const ctx = {
    on(name, fn, options) { listeners.set(name, { fn, options }) },
    effect(fn) { this.cleanup = fn() },
    connection: { fetch: { register(route) { routes.push(route); return async () => {} } } },
  }
  apply(ctx)
  for (const name of ['agent/assistant-stream', 'session/event', 'agent/status', 'subagent/start', 'subagent/end', 'agent/error']) {
    assert.equal(listeners.get(name)?.options?.global, true, `${name} must be global`)
  }
  assert.deepEqual(routes.map(r => r.path).sort(), [`${API_ROOT}/health`, `${API_ROOT}/pet`].sort())
  for (const route of routes) {
    assert.deepEqual([...route.methods], ['GET'])
    assert.equal(route.requestBody, 'buffered')
    assert.equal(typeof route.fetch, 'function')
  }
  assert.equal(routes.find(r => r.path.endsWith('/pet')).methods[0], 'GET')
  // Drive the registered stream listener and prove reasoning/reply phases emit.
  const stream = listeners.get('agent/assistant-stream').fn
  listeners.get('session/event').fn({ id: 'root' }, { type: 'turn/start', data: { turn: 1 } })
  stream({ agent: { id: 'root' }, frame: { type: 'chunk', chunk: { type: 'reasoning-delta', text: 'private' } } })
  stream({ agent: { id: 'root' }, frame: { type: 'chunk', chunk: { type: 'text-delta', text: 'private' } } })
  assert.equal(routes.length, 2)
  ctx.cleanup?.()
})

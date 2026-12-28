import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const code = readFileSync(resolve(root, 'src/client/preview.js'), 'utf8') +
  '\n;globalThis.__api = { createPreviewController, PREVIEW_GRACE_MS };'
const sandbox = {}
vm.createContext(sandbox)
vm.runInContext(code, sandbox)
const { createPreviewController, PREVIEW_GRACE_MS } = sandbox.__api

function harness(options = {}) {
  const events = []
  const timers = new Map()
  let nextTimer = 0
  const controller = createPreviewController({
    findDuration: id => id === 'dancinha' ? (options.duration ?? 4200) : id === 'zero' ? 0 : undefined,
    play: id => {
      events.push(`play:${id}`)
      if (options.throws) throw new Error('engine boom')
      return options.playResult ?? true
    },
    close: () => events.push('close'),
    reopen: () => events.push('reopen'),
    setTimer: (fn, ms) => { const id = ++nextTimer; timers.set(id, { fn, ms }); return id },
    clearTimer: id => { timers.delete(id) },
  })
  return { controller, events, timers }
}

test('try it plays the real idle, hides the wardrobe and reopens with the saved spot', () => {
  const { controller, events, timers } = harness({ duration: 4200 })
  const started = controller.start('dancinha', { scrollTop: 321.7, focusId: 'bd-try-dancinha' })
  assert.equal(started, true)
  assert.equal(controller.activeId, 'dancinha')
  assert.deepEqual(events, ['play:dancinha', 'close'])
  assert.equal(timers.size, 1)
  const [timerId, timer] = [...timers.entries()][0]
  assert.equal(timer.ms, 4200 + PREVIEW_GRACE_MS)

  timers.delete(timerId)
  timer.fn()
  assert.deepEqual(events, ['play:dancinha', 'close', 'reopen'])
  assert.equal(controller.activeId, null)
  assert.deepEqual({ ...controller.takeResume() }, { scrollTop: 321.7, focusId: 'bd-try-dancinha' })
  assert.equal(controller.takeResume(), null, 'resume is consumed once')
})

test('try it stays on the wardrobe when there is no animation or the stage cannot play it', () => {
  const unknown = harness()
  assert.equal(unknown.controller.start('nope'), false)
  assert.deepEqual(unknown.events, [])
  const zero = harness({ duration: 0 })
  assert.equal(zero.controller.start('zero'), false)
  assert.deepEqual(zero.events, [])
  const rejected = harness({ playResult: false })
  assert.equal(rejected.controller.start('dancinha'), false)
  assert.deepEqual(rejected.events, ['play:dancinha'])
  const thrown = harness({ throws: true })
  assert.equal(thrown.controller.start('dancinha'), false)
  assert.deepEqual(thrown.events, ['play:dancinha'])
  assert.equal(thrown.controller.activeId, null)
})

test('starting another preview replaces the pending one without an early reopen', () => {
  const { controller, events, timers } = harness({ duration: 3000 })
  controller.start('dancinha')
  const firstId = [...timers.keys()][0]
  controller.start('dancinha')
  assert.equal(timers.has(firstId), false, 'previous timer is cleared')
  assert.equal(timers.size, 1)
  const [id, timer] = [...timers.entries()][0]
  timers.delete(id)
  timer.fn()
  assert.equal(events.filter(e => e === 'reopen').length, 1)
  assert.equal(controller.activeId, null)
})

test('manual reopen during a preview interrupts it but keeps the saved position; cancel discards both', () => {
  const manual = harness({ duration: 3500 })
  manual.controller.start('dancinha', { scrollTop: 180, focusId: 'bd-try-dancinha' })
  const [timerId] = [...manual.timers.keys()]
  assert.equal(manual.controller.interrupt(), true)
  assert.equal(manual.timers.has(timerId), false)
  assert.equal(manual.controller.activeId, null)
  assert.equal(manual.controller.interrupt(), false)
  assert.deepEqual({ ...manual.controller.takeResume() }, { scrollTop: 180, focusId: 'bd-try-dancinha' })

  const cancelled = harness({ duration: 3500 })
  cancelled.controller.start('dancinha', { scrollTop: 99, focusId: 'bd-try-dancinha' })
  cancelled.controller.cancel()
  assert.equal(cancelled.timers.size, 0)
  assert.equal(cancelled.controller.activeId, null)
  assert.equal(cancelled.controller.takeResume(), null)
})

test('wardrobe wiring captures scroll and focus, then restores them after reopening', () => {
  const ui = readFileSync(resolve(root, 'src/client/ui.js'), 'utf8')
  assert.match(ui, /const previewController = createPreviewController\(/)
  assert.match(ui, /wardrobeStore\.playIdle\(id, \{\s*scrollTop: contentRef\.current\?\.scrollTop \?\? 0,\s*focusId: event\.currentTarget\.id,/)
  assert.match(ui, /id: `bd-try-\$\{id\}`/)
  assert.match(ui, /const resume = wardrobeStore\.takePreviewResume\(\)/)
  assert.match(ui, /content\.scrollTop = resume\.scrollTop/)
  assert.match(ui, /document\.getElementById\(resume\.focusId\)/)
  assert.match(ui, /ref: contentRef, role: 'tabpanel'/)
})

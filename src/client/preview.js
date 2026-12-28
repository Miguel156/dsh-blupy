/* One-shot wardrobe preview flow.
 *
 * "Try it" plays an idle on the real stage. While it runs the wardrobe is
 * closed so the animation is fully visible; when it finishes the wardrobe
 * reopens and the caller can restore the same tab, scroll offset and focus.
 */
const PREVIEW_GRACE_MS = 90

function createPreviewController({ findDuration, play, close, reopen, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let active = null
  let resume = null
  const clearActive = () => {
    if (!active) return
    clearTimer(active.timer)
    active = null
  }
  return {
    start(id, context = {}) {
      const duration = Number(findDuration(id))
      if (!(duration > 0)) return false
      let started = false
      try { started = play(id) === true } catch {}
      if (!started) return false
      clearActive()
      resume = {
        scrollTop: Math.max(0, Number(context.scrollTop) || 0),
        focusId: typeof context.focusId === 'string' && context.focusId ? context.focusId : null,
      }
      const token = { id }
      active = token
      token.timer = setTimer(() => {
        if (active !== token) return
        active = null
        reopen()
      }, duration + PREVIEW_GRACE_MS)
      close()
      return true
    },
    /** User manually reopened during a preview: stop the timer, but keep the saved spot. */
    interrupt() {
      if (!active) return false
      clearActive()
      return true
    },
    /** Cancel active preview and discard any pending restore (e.g. reset). */
    cancel() {
      clearActive()
      resume = null
    },
    takeResume() {
      const value = resume
      resume = null
      return value
    },
    get activeId() { return active ? active.id : null },
  }
}

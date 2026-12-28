function apply(ctx) {
  pluginCtx = ctx
  try {
    // `zh` is DSH's required baseline fallback. Any additional language added
    // to MESSAGES in src/client/i18n.js is registered automatically.
    const messages = { ...MESSAGES, zh: MESSAGES.zh || MESSAGES.en }
    if (typeof ctx.effect === 'function') ctx.effect(() => ctx.locale.register(NS, messages), 'blupy: traduções')
    else ctx.locale.register(NS, messages)
    tBound = ctx.locale.bind(NS)
  } catch (error) {
    console.warn('[blupy] locale', error)
    tBound = null
  }
  ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
    name: 'conversation.composer.dock', id: 'blupy', order: 20, label: 'Blupy',
  }, BlupyDockSeat))
  ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
    name: 'conversation.input.dock', id: 'blupy-anchor', order: 20, label: 'Blupy',
  }, BlupyOverlayAnchor))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: 'blupy.wardrobe', order: 90, label: 'Blupy wardrobe',
  }, BlupyOverlayLayer))
}

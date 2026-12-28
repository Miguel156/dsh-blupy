function apply(ctx) {
  pluginCtx = ctx
  try {
    const messages = { en: MESSAGES.en, pt: MESSAGES.pt, zh: MESSAGES.en }
    if (typeof ctx.effect === 'function') ctx.effect(() => ctx.locale.register(NS, messages), 'blupy: traduções')
    else ctx.locale.register(NS, messages)
    tBound = ctx.locale.bind(NS)
  } catch (error) {
    console.warn('[blupy] locale', error)
    tBound = null
  }
  ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
    name: 'conversation.composer.dock', id: 'blupy', order: 20, label: 'Blupy',
  }, BlupyStage))
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: 'blupy.wardrobe', order: 90, label: 'Blupy wardrobe',
  }, WardrobeOverlay))
}

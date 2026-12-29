const NS = 'blupy'
const STORAGE_KEY = 'dsh-blupy.wardrobe.v1'
const LEGACY_STORAGE_KEY = 'dsh-busy-deepy.wardrobe.v1'
const API_BASE = '/api/dsh-blupy'
// Lets a page that already had the previous development name open keep
// talking to an older Host half until DSH is restarted. Fresh installs only
// ever use API_BASE.
const LEGACY_API_BASE = '/api/dsh-busy-deepy'

const PALETTES = {
  cobalt: {
    body: '#4d6bfe', dark: '#2b46c9', light: '#8aa8ff', fin: '#6d8dff',
    belly: '#eaf4ff', bellyShade: '#b9d7ff', bellyLine: '#9dc4ff', blush: '#ff9ab9',
  },
  midnight: {
    body: '#263e9c', dark: '#142563', light: '#4965d9', fin: '#3654bd',
    belly: '#d9e8ff', bellyShade: '#a6c0f2', bellyLine: '#8daef0', blush: '#ee8fb5',
  },
  aurora: {
    body: '#16a9c7', dark: '#0b7899', light: '#6ee6f4', fin: '#34c6df',
    belly: '#eaffff', bellyShade: '#a9eaf3', bellyLine: '#8edcef', blush: '#ff9dbb',
  },
  violet: {
    body: '#805bff', dark: '#5735c6', light: '#c0a4ff', fin: '#a082ff',
    belly: '#f4edff', bellyShade: '#d3c2ff', bellyLine: '#bca7ff', blush: '#ff9acb',
  },
  coral: {
    body: '#ff708b', dark: '#c9446a', light: '#ffb0c2', fin: '#ff8fa7',
    belly: '#fff1f2', bellyShade: '#ffc8d2', bellyLine: '#ffb2c1', blush: '#ffcc56',
  },
  esmeralda: {
    body: '#23bd91', dark: '#0e8a72', light: '#81f1cf', fin: '#46d4ae',
    belly: '#effff8', bellyShade: '#afe9d8', bellyLine: '#93e0cb', blush: '#ff9fb2',
  },
  solar: {
    body: '#f5a623', dark: '#c7780c', light: '#ffd776', fin: '#ffbb45',
    belly: '#fff8e3', bellyShade: '#ffdd9c', bellyLine: '#ffd184', blush: '#ff8f7a',
  },
  gelo: {
    body: '#78c8ff', dark: '#4192d8', light: '#d2efff', fin: '#9edbff',
    belly: '#f5fbff', bellyShade: '#c0e1fa', bellyLine: '#a7d3f7', blush: '#ffadc7',
  },
}

const PALETTE_LIST = ['cobalt', 'midnight', 'aurora', 'violet', 'coral', 'esmeralda', 'solar', 'gelo']

const HAT_LIST = ['sailor', 'captain', 'wizard', 'crown', 'flower', 'nightcap', 'chef', 'space', 'bandana', 'graduation', 'beret', 'party', 'halo', 'headphones', 'bow']
const FACE_LIST = ['glasses', 'goggles', 'sunglasses', 'eyepatch', 'monocle', 'visor']
const BODY_LIST = ['cape', 'scarf', 'bowtie', 'mochila', 'wings', 'star', 'floatie', 'medal', 'pearl']

const PRESETS = [
  { id: 'cobalto', palette: 'cobalt', hat: 'none', face: 'none', body: 'none' },
  { id: 'marinheira', palette: 'cobalt', hat: 'sailor', face: 'none', body: 'none' },
  { id: 'capita', palette: 'midnight', hat: 'captain', face: 'none', body: 'bowtie' },
  { id: 'mergulhadora', palette: 'aurora', hat: 'none', face: 'goggles', body: 'mochila' },
  { id: 'estudiosa', palette: 'cobalt', hat: 'graduation', face: 'glasses', body: 'none' },
  { id: 'maga', palette: 'violet', hat: 'wizard', face: 'none', body: 'star' },
  { id: 'noturna', palette: 'midnight', hat: 'nightcap', face: 'none', body: 'scarf' },
  { id: 'astronauta', palette: 'gelo', hat: 'space', face: 'none', body: 'mochila' },
  { id: 'rainha', palette: 'aurora', hat: 'crown', face: 'none', body: 'cape' },
  { id: 'chef', palette: 'coral', hat: 'chef', face: 'none', body: 'bowtie' },
  { id: 'pirata', palette: 'midnight', hat: 'bandana', face: 'eyepatch', body: 'scarf' },
  { id: 'anjinha', palette: 'gelo', hat: 'halo', face: 'none', body: 'wings' },
  { id: 'programadora', palette: 'aurora', hat: 'headphones', face: 'visor', body: 'none' },
  { id: 'artista', palette: 'coral', hat: 'beret', face: 'none', body: 'bowtie' },
  { id: 'festeira', palette: 'violet', hat: 'party', face: 'sunglasses', body: 'star' },
  { id: 'heroina', palette: 'cobalt', hat: 'none', face: 'visor', body: 'cape' },
  { id: 'jardineira', palette: 'esmeralda', hat: 'flower', face: 'none', body: 'medal' },
  { id: 'praiana', palette: 'solar', hat: 'bow', face: 'sunglasses', body: 'floatie' },
  { id: 'inventora', palette: 'gelo', hat: 'beret', face: 'monocle', body: 'medal' },
  { id: 'estilosa', palette: 'coral', hat: 'bow', face: 'glasses', body: 'pearl' },
  { id: 'sonhadora', palette: 'violet', hat: 'nightcap', face: 'none', body: 'wings' },
  { id: 'aventureira', palette: 'esmeralda', hat: 'bandana', face: 'goggles', body: 'mochila' },
  { id: 'carnaval', palette: 'solar', hat: 'party', face: 'visor', body: 'cape' },
]

const WORK_ANIMS = [
  ['thinking', 'thinking'], ['reasoning', 'reasoning'], ['reply', 'reply'],
  ['command', 'command'], ['edit', 'edit'], ['read', 'read'], ['web', 'web'],
  ['computer', 'computer'], ['mail', 'mail'], ['schedule', 'schedule'],
  ['plan', 'plan'], ['agent', 'agent'], ['wait', 'wait'], ['tool', 'tool'],
  ['done', 'done'], ['error', 'error'], ['greet', 'greet'], ['arrive', 'arrive'],
]

// 29 small things to do while waiting. Durations are in ms.
const IDLES = [
  { id: 'bolhas', dur: 3600 },
  { id: 'espirro', dur: 3000 },
  { id: 'bocejo', dur: 3800 },
  { id: 'alongamento', dur: 3600 },
  { id: 'dancinha', dur: 4200 },
  { id: 'cantarola', dur: 3800 },
  { id: 'olha_lados', dur: 3400 },
  { id: 'piscadinha', dur: 2600 },
  { id: 'careta', dur: 3000 },
  { id: 'peixinho', dur: 4600 },
  { id: 'agua_viva', dur: 4200 },
  { id: 'arco_iris', dur: 4200 },
  { id: 'estrela', dur: 4200 },
  { id: 'esconde', dur: 3600 },
  { id: 'espreguica', dur: 4000 },
  { id: 'bolha_gigante', dur: 4200 },
  { id: 'coceira', dur: 3200 },
  { id: 'pulinhos', dur: 3000 },
  { id: 'pirueta', dur: 3600 },
  { id: 'soluco', dur: 3000 },
  { id: 'hipnose', dur: 3800 },
  { id: 'cochicho', dur: 3600 },
  { id: 'soninho', dur: 4200 },
  { id: 'montinho', dur: 3600 },
  { id: 'carinho', dur: 3600 },
  { id: 'arruma', dur: 3400 },
  { id: 'aceno', dur: 3400 },
  { id: 'escovar_dentes', dur: 4800 },
  { id: 'do_a_barrel_roll', dur: 5600 },
]

const DEFAULT_SETTINGS = {
  preset: 'cobalto',
  palette: 'cobalt',
  hat: 'none',
  face: 'none',
  body: 'none',
  placement: 'below',
  overlayAlign: 'right',
  language: 'auto',
  minimized: false,
  size: 'md',
  maxMinis: 5,
  idleRate: 'normal',
  napMinutes: 5,
  motion: 'auto',
  autoOutfit: false,
  enabled: {},
}

const SIZE_PX = { sm: 760, md: 980, lg: 1120 }
// The docked strip shares its row with DSH's statistics. A narrower, right-
// pinned stage keeps the mascot near the chat's right edge while leaving every
// reading on the left untouched and still fitting all artwork inside the pane.
const DOCK_SIZE_PX = { sm: 570, md: 620, lg: 670 }
const IDLE_EVERY = { frequent: 25_000, normal: 60_000, rare: 150_000 }
// Languages the user can force in Settings → Language. To add a new one:
// add its full dictionary to MESSAGES (i18n.js), add its code here, add its
// `language.<id>` label keys, and add locale/<id>.json for the plugin manager.
// See docs/TRANSLATIONS.md.
const SELECTABLE_LANGUAGES = ['pt', 'en']

// Overlay geometry, in CSS pixels, shared by the Client and the render tests.
// "Right" pins the mascot's body to the calm right-hand corner above the
// composer instead of centring the wide stage near the pane edge.
const OVERLAY_LAYOUT = {
  defaultBottomGap: 4,
  rightInsetRatio: 0.158,
  rightInsetMin: 190,
  rightInsetMax: 288,
  rightCenterRaise: 232,
  petCenterFromTop: 37,
  logicalHeight: 60,
  logicalWidth: 448,
}

function computeOverlayLayout(anchor, settings) {
  const vw = anchor.viewportW
  const vh = anchor.viewportH
  const sizeWidth = SIZE_PX[settings.size] || SIZE_PX.md
  const available = Math.max(320, anchor.width - 12)
  const width = Math.max(320, Math.min(sizeWidth, available, vw - 16))
  let left = anchor.left + 10
  let bottom = Math.max(8, vh - anchor.top + OVERLAY_LAYOUT.defaultBottomGap)
  const align = settings.overlayAlign
  if (align === 'right') {
    const inset = Math.max(OVERLAY_LAYOUT.rightInsetMin, Math.min(OVERLAY_LAYOUT.rightInsetMax, anchor.width * OVERLAY_LAYOUT.rightInsetRatio))
    const centerX = anchor.left + anchor.width - inset
    left = centerX - width / 2
    const stageHeight = width * OVERLAY_LAYOUT.logicalHeight / OVERLAY_LAYOUT.logicalWidth
    const petCenterFromBottom = stageHeight * (OVERLAY_LAYOUT.logicalHeight - OVERLAY_LAYOUT.petCenterFromTop) / OVERLAY_LAYOUT.logicalHeight
    const baseBottom = vh - anchor.top + OVERLAY_LAYOUT.defaultBottomGap
    const raise = Math.max(0, OVERLAY_LAYOUT.rightCenterRaise - OVERLAY_LAYOUT.defaultBottomGap - petCenterFromBottom)
    bottom = Math.max(8, baseBottom + raise)
  } else if (align === 'center') {
    left = anchor.left + (anchor.width - width) / 2
  }
  left = Math.max(8, Math.min(vw - width - 8, left))
  // The compact restore pill for right alignment sits where the mascot itself
  // sits, not at the overhanging right edge of the wide stage.
  const justify = align === 'left' ? 'flex-start' : 'center'
  return { left, bottom, width, justify }
}

const CATEGORY_PRIORITY = ['command', 'edit', 'reply', 'reasoning', 'web', 'computer', 'mail', 'plan', 'read', 'schedule', 'agent', 'wait', 'tool', 'thinking']
const TOOL_CATS = ['command', 'edit', 'read', 'web', 'computer', 'mail', 'schedule', 'plan', 'agent', 'wait', 'tool', 'present']

const C = {
  ink: '#071735',
  inkSoft: '#10265b',
  white: '#ffffff',
  eye: '#061431',
  tongue: '#ff7f9e',
  gold: '#ffd166',
  goldDark: '#d78a22',
  coral: '#ff6f7d',
  coralDark: '#c8405e',
  mint: '#64e6c2',
  aqua: '#7be8ff',
  cyan: '#43cfff',
  sky: '#a9e9ff',
  red: '#ff5f70',
  green: '#53e39d',
  leaf: '#22b985',
  leafDark: '#117a65',
  pink: '#ff9cc8',
  rose: '#ff6fa5',
  purple: '#8b63ff',
  purpleDark: '#5535b8',
  orange: '#ff9f43',
  orangeDark: '#cf6b17',
  yellow: '#ffe36e',
  brown: '#8a5631',
  brownDark: '#5b351d',
  gray: '#a9bad7',
  grayDark: '#50648c',
  navy: '#162c71',
  navyLight: '#2949a6',
  cloud: '#eef4ff',
  shadow: 'rgba(4, 12, 38, 0.32)',
  bubble: 'rgba(150, 226, 255, 0.72)',
  bubbleDark: 'rgba(48, 134, 214, 0.9)',
  glass: 'rgba(166, 232, 255, 0.26)',
}

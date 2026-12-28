import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const files = ['data.js', 'art.js', 'engine.js', 'scenes-a.js', 'scenes-b.js', 'gags.js', 'i18n.js', 'styles.js', 'preview.js', 'ui.js', 'main.js']
const source = files.map(file => `/* ${file} */\n${readFileSync(resolve(root, 'src/client', file), 'utf8').trim()}`).join('\n\n')
const output = [
  '/** Blupy — generated Client artifact. Edit src/client/*.js and run scripts/build-client.mjs. */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-blupy',",
  '  factory(require) {',
  "    'use strict';",
  "    const React = require('react');",
  '    const h = React.createElement;',
  source,
  '    return { inject: [\'slots\', \'locale\'], apply };',
  '  },',
  '});',
  '',
].join('\n')
writeFileSync(resolve(root, 'client.js'), output, 'utf8')
console.log(`client.js: ${(output.length / 1024).toFixed(1)} KiB from ${files.length} sources`)

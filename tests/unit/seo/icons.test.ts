import {describe, it, expect} from 'vitest'
import {readdirSync, readFileSync} from 'fs'
import path from 'path'
import {MATERIAL_ICONS} from '@/config/icons'

// A fonte de ícones é pedida só com os nomes de src/config/icons.js. Um ícone
// usado no código e ausente da lista apareceria na tela como texto literal.
function files(dir: string): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) return e.name === 'pages_backup' ? [] : files(p)
    return /\.(js|jsx|ts|tsx)$/.test(e.name) ? [p] : []
  })
}

describe('ícones Material Symbols', () => {
  it('todo ícone usado no código está em MATERIAL_ICONS', () => {
    const missing = new Set<string>()
    for (const file of files(path.resolve(__dirname, '../../../src'))) {
      const src = readFileSync(file, 'utf8')
      if (!src.includes('material-symbols')) continue
      const used = [
        ...src.matchAll(/material-symbols[^>]*>\s*([a-z][a-z0-9_]*)\s*</g),
        ...src.matchAll(/\b(?:icon|data-icon)['"]?\s*[:=]\s*['"]([a-z][a-z0-9_]*)['"]/g),
      ].map((m) => m[1])
      for (const name of used) if (!MATERIAL_ICONS.includes(name)) missing.add(`${name} (${path.basename(path.dirname(file))})`)
    }
    expect([...missing]).toEqual([])
  })
})

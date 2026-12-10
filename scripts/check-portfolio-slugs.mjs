// Confere se src/data/portfolio-slugs.js bate com as pastas de obra. Sai com 1 se divergir.
import fs from 'node:fs'
import path from 'node:path'
import {PORTFOLIO_SLUGS} from '../src/data/portfolio-slugs.js'

let ok = true
for (const unit of Object.keys(PORTFOLIO_SLUGS)) {
  const dir = path.join(process.cwd(), 'src', 'app', '[locale]', `portfolio-${unit}`)
  const dirs = fs.readdirSync(dir, {withFileTypes: true})
    .filter((d) => d.isDirectory() && d.name !== '[slug]').map((d) => d.name).sort()
  const listed = [...PORTFOLIO_SLUGS[unit]].sort()
  const missing = dirs.filter((s) => !listed.includes(s))
  const extra = listed.filter((s) => !dirs.includes(s))
  if (missing.length || extra.length) {
    ok = false
    console.error(`portfolio-${unit}: faltando na lista ${JSON.stringify(missing)} · sobrando ${JSON.stringify(extra)}`)
  }
}
if (!ok) process.exit(1)
console.log('portfolio-slugs.js OK')

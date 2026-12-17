import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'

// Sem estes hosts o navegador descarta a conversão em silêncio: o evento
// dispara na página e nunca chega ao Google Ads.
const config = readFileSync(path.resolve(__dirname, '../../../next.config.mjs'), 'utf8')

describe('CSP e Google Ads', () => {
  it.each(['script-src', 'connect-src'])('%s libera os hosts do Google Ads', (directive) => {
    expect(config.split('\n').find((l) => l.includes(`${directive} 'self'`))).toContain('${googleAds}')
  })

  it('a lista inclui o host que recebe a conversão', () => {
    expect(config).toMatch(/googleAds =\s+'[^']*https:\/\/www\.googleadservices\.com/)
  })
})

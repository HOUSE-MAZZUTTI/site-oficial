import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'

vi.mock('@/lib/recaptcha/client', () => ({ getRecaptchaToken: async () => 'tok' }))
vi.mock('@/lib/logger-client', () => ({ clientLog: { error: vi.fn() } }))

const consent = (marketing: boolean) =>
  (document.cookie = `hmzt-consent=${encodeURIComponent(
    JSON.stringify({ v: 1, analytics: true, marketing, ts: 1 }),
  )}; path=/`)
const url = (search: string) => window.history.replaceState({}, '', `/pt/${search}`)

beforeEach(() => {
  vi.resetModules()
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://x.test')
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'k')
  vi.stubEnv('NEXT_PUBLIC_GADS_LEAD_LABEL', 'LEAD')
  vi.stubEnv('NEXT_PUBLIC_GADS_WHATSAPP_LABEL', 'WA')
  window.sessionStorage.clear()
  window.gtag = vi.fn()
  window.open = vi.fn()
  url('')
  consent(true)
})
afterEach(() => vi.unstubAllEnvs())

const events = () => (window.gtag as ReturnType<typeof vi.fn>).mock.calls.map((c) => c[1])
const reply = (ok: boolean) =>
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok, status: ok ? 201 : 400, json: async () => ({}) })))
const body = () => JSON.parse((fetch as ReturnType<typeof vi.fn>).mock.calls[0][1].body)

describe('contagem de leads', () => {
  it('envio salvo conta um Lead e uma conversão', async () => {
    reply(true)
    const { submitLead } = await import('@/lib/submitLead')
    await submitLead({ segment: 'commercial', lead_type: 'cliente_produtora', name: 'Teste' })
    expect(events()).toEqual(['generate_lead', 'conversion'])
  })

  it('envio com erro não conta nada', async () => {
    reply(false)
    const { submitLead } = await import('@/lib/submitLead')
    await expect(
      submitLead({ segment: 'commercial', lead_type: 'cliente_produtora', name: 'Teste' }),
    ).rejects.toThrow()
    expect(events()).toEqual([])
  })

  it('cadastro de talento não vira conversão de anúncio', async () => {
    reply(true)
    const { submitLead } = await import('@/lib/submitLead')
    await submitLead({ segment: 'talents', lead_type: 'talento', name: 'Teste' })
    expect(events()).toEqual(['generate_lead'])
  })

  it('WhatsApp conta contato e leva o gclid', async () => {
    reply(true)
    url('?gclid=abc&utm_campaign=agreste')
    const { trackAndOpenWhatsApp } = await import('@/lib/trackWhatsAppClick')
    await trackAndOpenWhatsApp({ location: 'teste' })
    expect(events()).toEqual(['whatsapp_click', 'conversion'])
    expect(body().utm).toEqual({ gclid: 'abc', utm_campaign: 'agreste' })
  })

  it('nenhuma página conta Lead por conta própria', () => {
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
      )
    const bad = walk(path.resolve(__dirname, '../../../src/app')).filter(
      (f) => /\.(js|tsx)$/.test(f) && /track\('Lead'|event="Lead"/.test(readFileSync(f, 'utf8')),
    )
    expect(bad).toEqual([])
  })
})

describe('origem da visita', () => {
  it('guarda o clique do anúncio entre páginas só com consentimento', async () => {
    const { getAttribution, syncAttribution } = await import('@/lib/attribution')
    url('?gclid=abc&utm_source=google')
    syncAttribution()
    url('')
    expect(getAttribution()).toEqual({ gclid: 'abc', utm_source: 'google' })

    consent(false)
    syncAttribution()
    expect(getAttribution()).toEqual({})
    url('?gclid=abc&utm_source=google')
    expect(getAttribution()).toEqual({ utm_source: 'google' })
  })
})

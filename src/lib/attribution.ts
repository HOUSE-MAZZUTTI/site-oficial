// Origem da visita (UTM + identificadores de clique de anúncio).
// - UTM da URL atual: sempre lida, como já era.
// - Persistência entre páginas e identificadores de clique (gclid etc.): só com
//   consentimento de marketing (LGPD). sessionStorage: some ao fechar a aba.
import { readConsentClient } from '@/lib/consent'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
const CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid']
const STORAGE_KEY = 'hmzt-attribution'

type Attribution = Record<string, string>

function pick(keys: string[]): Attribution {
  const params = new URLSearchParams(window.location.search)
  const out: Attribution = {}
  for (const key of keys) {
    const value = params.get(key)
    if (value) out[key] = value.slice(0, 300)
  }
  return out
}

/** Origem a gravar no lead/clique. Último anúncio vence; sem misturar campanhas. */
export function getAttribution(): Attribution {
  if (typeof window === 'undefined') return {}
  if (readConsentClient()?.marketing !== true) return pick(UTM_KEYS)
  const current = pick([...UTM_KEYS, ...CLICK_KEYS])
  if (Object.keys(current).length) return current
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}
  } catch {
    return {}
  }
}

/** Guarda a origem para as próximas páginas; sem consentimento, apaga. */
export function syncAttribution(): void {
  if (typeof window === 'undefined') return
  try {
    if (readConsentClient()?.marketing !== true) {
      window.sessionStorage.removeItem(STORAGE_KEY)
      return
    }
    const current = pick([...UTM_KEYS, ...CLICK_KEYS])
    if (Object.keys(current).length) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current))
    }
  } catch {
    // storage bloqueado — segue só com a URL atual
  }
}

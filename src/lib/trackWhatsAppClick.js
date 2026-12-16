// Registra clique no WhatsApp no banco + abre o link.
// Fire-and-forget: nunca bloqueia a abertura do WA por erro de rede/banco.

import { getAttribution } from '@/lib/attribution'
import { track } from '@/components/analytics/Tracking'

const HOUSE_WHATSAPP = '5511952347533'

/**
 * Registra o clique em banco e abre o WhatsApp da House.
 *
 * @param {object} opts
 * @param {string}  opts.location  - Identificador do botão/link (ex: 'floating_button', 'hero_cta')
 * @param {string} [opts.message]  - Mensagem pré-preenchida (sem encode; a função encoda)
 * @param {string} [opts.source]   - Página atual; padrão: window.location.pathname
 */
export async function trackAndOpenWhatsApp({ location, message = '', source } = {}) {
  const currentSource = source ?? (typeof window !== 'undefined' ? window.location.pathname : null)
  const utm = getAttribution()

  // Abre o WA imediatamente — não aguarda o registro
  const encodedMsg = message ? `?text=${encodeURIComponent(message)}` : ''
  window.open(`https://wa.me/${HOUSE_WHATSAPP}${encodedMsg}`, '_blank', 'noopener,noreferrer')

  // GA4, Meta e Google Ads (se houver label e consentimento)
  track('Contact', { method: 'whatsapp', location, source: currentSource })

  // Registra em background — ignora erros silenciosamente
  try {
    await fetch('/api/whatsapp-click', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ source: currentSource, location, message: message || null, utm }),
    })
  } catch {
    // fire-and-forget
  }
}

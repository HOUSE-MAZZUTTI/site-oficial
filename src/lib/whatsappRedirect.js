// Utilitário central: redireciona para o WhatsApp da House com cópia do formulário.
// Usado por todos os formulários públicos após submitLead() com sucesso.
// Também registra o clique em `whatsapp_clicks` via API route.

import { getAttribution } from '@/lib/attribution'

const HOUSE_WHATSAPP = '5511952347533'
const MENSAGEM_PADRAO = 'Olá, quero dar andamento na minha produção com a House Mazzutti.'
/**
 * Redireciona para o WhatsApp da House com os dados do formulário.
 * Registra o evento em `whatsapp_clicks` (fire-and-forget).
 *
 * @param {string} formLabel  - Nome legível do formulário (ex: "Studio", "Agência")
 * @param {Array<{label: string, value: string|null|undefined}>} fields
 *   - Lista de campos na ordem desejada; itens com value falsy são omitidos.
 */
export function redirectToHouseWhatsApp(formLabel, fields) {
  const linhas = [
    MENSAGEM_PADRAO,
    '',
    `📋 *Formulário: ${formLabel}*`,
    ...fields
      .filter((f) => f.value !== null && f.value !== undefined && f.value !== '')
      .map((f) => `• ${f.label}: ${f.value}`),
  ]

  const mensagem = linhas.join('\n')

  // Registra em background — não bloqueia o redirect
  try {
    fetch('/api/whatsapp-click', {
      method: 'POST',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        source: window.location.pathname,
        location: `form_${formLabel.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        message: mensagem.slice(0, 500),
        utm: getAttribution(),
      }),
    }).catch(() => {})
  } catch {
    // fire-and-forget
  }

  window.location.href = `https://wa.me/${HOUSE_WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}

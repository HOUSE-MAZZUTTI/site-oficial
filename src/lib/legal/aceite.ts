/**
 * Aceite de início de atendimento — link único enviado a todo cliente novo
 * (housemazzutti.com/pt/aceite) para ciência dos Termos de Uso e da Política
 * de Privacidade antes de seguir a conversa.
 *
 * O aceite fica registrado em dois lugares:
 *  1. tabela `client_consents` (hora do servidor, versão, código, IP) — via /api/aceite
 *  2. mensagem enviada pelo próprio cliente no WhatsApp da House, com o mesmo código
 *     (é o que liga o aceite ao número dele, sem pedir dado pessoal no site)
 */

/** Versão do pacote de textos aceito. Suba quando Termos ou Privacidade mudarem. */
export const ACEITE_VERSION = 'termos-privacidade-2026-06'

/** Políticas exibidas na íntegra e aceitas. */
export const ACEITE_POLICY_SLUGS = ['termos-de-uso', 'privacidade'] as const

/** Políticas que passam a valer só quando houver contratação (apenas linkadas). */
export const ACEITE_RELATED_SLUGS = [
  'prestacao-de-servicos',
  'pagamentos',
  'cancelamento-e-reembolso',
  'autorizacao-de-imagem',
] as const

/** Frase-chave que a Emily procura na conversa para marcar o aceite. */
export const ACEITE_FRASE = 'Li e concordo com os Termos de Uso e a Política de Privacidade da House Mazzutti'

export function aceiteMensagem(codigo?: string | null): string {
  const ref = codigo ? ` · código ${codigo}` : ''
  return `${ACEITE_FRASE} (versão ${ACEITE_VERSION}${ref}).`
}

/** Código curto, legível e sem caracteres ambíguos (ex.: HM-7F3K9Q). */
export function novoCodigoAceite(): string {
  const alfabeto = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return 'HM-' + Array.from(bytes, (b) => alfabeto[b % alfabeto.length]).join('')
}

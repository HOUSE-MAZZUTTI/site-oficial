import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { logger } from '@/lib/logger'
import { getClientIp } from '@/lib/rate-limit'
import { ACEITE_POLICY_SLUGS, ACEITE_VERSION, novoCodigoAceite } from '@/lib/legal/aceite'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * Registra o aceite de início de atendimento e devolve o código que o cliente
 * envia no WhatsApp. Se o registro falhar, o cliente segue mesmo assim
 * (a mensagem no WhatsApp continua sendo o comprovante principal).
 */
export async function POST(req: NextRequest) {
  let body: { accepted?: boolean }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  if (body.accepted !== true) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }

  const code = novoCodigoAceite()
  const supabase = createClient(url, key)
  const { error } = await supabase.from('client_consents').insert({
    code,
    terms_version: ACEITE_VERSION,
    policies: [...ACEITE_POLICY_SLUGS],
    ip: getClientIp(req),
    user_agent: req.headers.get('user-agent')?.slice(0, 300) ?? null,
  })

  if (error) {
    logger.error({ err: error }, '[aceite]')
    return NextResponse.json({ ok: false }, { status: 500 })
  }
  return NextResponse.json({ ok: true, code, version: ACEITE_VERSION })
}

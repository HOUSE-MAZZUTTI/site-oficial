'use client'

import { useState } from 'react'
import { aceiteMensagem } from '@/lib/legal/aceite'
import { whatsappUrl } from '@/lib/whatsapp'

export default function AceiteForm({ phone }: { phone: string }) {
  const [marcado, setMarcado] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [codigo, setCodigo] = useState<string | null>(null)

  async function confirmar() {
    if (!marcado || enviando) return
    setEnviando(true)
    // Abre a janela já no clique (evita bloqueio de pop-up no iPhone) e só depois define o link.
    const janela = window.open('', '_blank')
    let code: string | null = null
    try {
      const r = await fetch('/api/aceite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accepted: true }),
      })
      const j = await r.json()
      if (j?.ok) code = j.code
    } catch {
      // segue sem código: a mensagem no WhatsApp continua valendo como aceite
    }
    setCodigo(code ?? '')
    const link = whatsappUrl(phone, aceiteMensagem(code)) ?? '#'
    if (janela) janela.location.href = link
    else window.location.href = link
    setEnviando(false)
  }

  if (codigo !== null) {
    return (
      <div className="border-[0.5px] border-zinc-900 p-8">
        <p className="font-headline italic text-2xl text-zinc-900 mb-3">Obrigado.</p>
        <p className="text-[15px] text-zinc-600 font-body leading-[1.8]">
          Abrimos o WhatsApp da House com a sua confirmação pronta. É só tocar em enviar para
          seguirmos com o atendimento.
          {codigo && (
            <>
              {' '}Código do aceite: <strong className="text-zinc-900 font-medium">{codigo}</strong>.
            </>
          )}
        </p>
        <a
          href={whatsappUrl(phone, aceiteMensagem(codigo || null)) ?? '#'}
          className="mt-6 inline-block text-[12px] font-label uppercase tracking-[0.2em] text-zinc-500 hover:text-zinc-900"
        >
          O WhatsApp não abriu? Toque aqui
        </a>
      </div>
    )
  }

  return (
    <div className="border-[0.5px] border-zinc-200 p-8">
      <label className="flex items-start gap-4 cursor-pointer">
        <input
          type="checkbox"
          checked={marcado}
          onChange={(e) => setMarcado(e.target.checked)}
          className="mt-1 h-5 w-5 accent-zinc-900 shrink-0"
        />
        <span className="text-[15px] text-zinc-700 font-body leading-[1.8]">
          Li e concordo com os <strong className="font-medium text-zinc-900">Termos de Uso</strong> e a{' '}
          <strong className="font-medium text-zinc-900">Política de Privacidade</strong> da House Mazzutti.
        </span>
      </label>
      <button
        type="button"
        onClick={confirmar}
        disabled={!marcado || enviando}
        className="mt-8 w-full sm:w-auto inline-flex justify-center items-center gap-2 border-[0.5px] border-zinc-900 bg-zinc-900 px-8 py-4 font-label uppercase tracking-[0.2em] text-[11px] text-white hover:bg-white hover:text-zinc-900 transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none"
      >
        {enviando ? 'Registrando…' : 'Confirmar pelo WhatsApp'}
      </button>
      <p className="mt-4 text-[12px] text-zinc-400 font-body">
        Não pedimos nenhum dado aqui. A confirmação chega pelo seu próprio WhatsApp.
      </p>
    </div>
  )
}

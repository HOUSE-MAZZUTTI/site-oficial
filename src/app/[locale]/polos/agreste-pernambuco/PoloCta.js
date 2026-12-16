'use client'

import { useState } from 'react'
import FormDrawer from '@/app/components/FormDrawer'
import FormProdutora from '@/app/components/forms/FormProdutora'
import { track } from '@/components/analytics/Tracking'
import { trackAndOpenWhatsApp } from '@/lib/trackWhatsAppClick'

const MESSAGE =
  'Olá, tenho uma confecção no Agreste de Pernambuco e quero conversar sobre a próxima coleção.'

/** Par de botões (WhatsApp + formulário) usado no topo e no fim da página do polo. */
export default function PoloCta({ polo, sourceUrl, location, dark = true }) {
  const [open, setOpen] = useState(false)
  const solid = dark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'
  const line = dark ? 'border-white/60 text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white'
  const base = 'text-button min-h-[48px] px-7 py-4 whitespace-nowrap transition-colors text-center'

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          type="button"
          className={`${base} ${solid}`}
          onClick={() => trackAndOpenWhatsApp({ location: `polo_${polo}_${location}`, message: MESSAGE })}
        >
          Conversar no WhatsApp
        </button>
        <button
          type="button"
          className={`${base} border ${line}`}
          onClick={() => {
            track('FormOpen', { lead_type: `polo_${polo}`, content_name: location })
            setOpen(true)
          }}
        >
          Pedir proposta
        </button>
      </div>
      <FormDrawer
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Pedir proposta"
        subtitle="Conte sobre a coleção. Respondemos em até 1 dia útil."
      >
        <FormProdutora
          onClose={() => setOpen(false)}
          sourceUrl={sourceUrl}
          ctaLocation={`polo_${polo}_${location}`}
        />
      </FormDrawer>
    </>
  )
}

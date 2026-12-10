import Header from '@/app/components/Header'
import SiteFooterLinks from '@/app/components/SiteFooterLinks'
import { Link } from '@/i18n/navigation'
import { policies } from '@/lib/policies/content'
import { ACEITE_POLICY_SLUGS, ACEITE_RELATED_SLUGS } from '@/lib/legal/aceite'
import { contact, razaoSocial, cnpj, dpo } from '@/config/site'
import AceiteForm from './AceiteForm'

export const metadata = {
  title: 'Termos e Privacidade — House Mazzutti',
  description: 'Antes de começarmos: os Termos de Uso e a Política de Privacidade da House Mazzutti em um só lugar.',
  robots: { index: false, follow: false },
}

// Resumo fiel aos textos publicados em /politicas (a íntegra vem logo abaixo).
const resumo = [
  ['Quem somos', `House Mazzutti — ${razaoSocial}, CNPJ ${cnpj}. Casa criativa de direção criativa, branding e produção de imagem.`],
  ['Seus dados', 'Usamos nome, telefone, e-mail e o conteúdo das mensagens para responder, orçar e prestar o serviço. Não vendemos dados.'],
  ['Atendimento com apoio de IA', 'Podemos usar inteligência artificial no atendimento, sempre com revisão humana. Nenhuma decisão relevante é tomada só por máquina.'],
  ['Por quanto tempo', 'Dados de contato ficam guardados até 2 anos após o último contato; dados de compra, 5 anos (obrigação fiscal).'],
  ['Seus direitos', `Acesso, correção, exclusão, portabilidade e revogação do consentimento a qualquer momento, sem custo, pelo e-mail ${dpo.email}.`],
  ['Conteúdo e contratação', 'Imagens, textos e materiais da House são protegidos por direitos autorais. Ao contratar, a proposta ou o contrato detalham escopo, prazo e condições.'],
]

function Corpo({ body }) {
  return body.split('\n').map((line, j) => {
    const parts = line.split(/\*\*([^*]+)\*\*/g)
    return (
      <p key={j} className={line.startsWith('-') ? 'ml-4' : line === '' ? 'my-3' : 'mb-2'}>
        {parts.map((part, k) =>
          k % 2 === 1 ? <strong key={k} className="text-zinc-800 font-medium">{part}</strong> : part
        )}
      </p>
    )
  })
}

export default function AceitePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" />

      <main className="max-w-3xl mx-auto px-6 sm:px-8 pt-32 pb-20">
        <p className="text-[11px] font-label uppercase tracking-[0.25em] text-zinc-400 mb-6">Antes de começarmos</p>
        <h1 className="font-headline italic text-4xl md:text-5xl text-zinc-900 mb-6">Termos e Privacidade</h1>
        <p className="text-[16px] text-zinc-600 font-body leading-[1.9] mb-14">
          Para cuidar bem do seu atendimento, pedimos que você leia como trabalhamos e como tratamos os seus dados.
          Leva dois minutos. Ao final, é só confirmar.
        </p>

        <section className="mb-14">
          <h2 className="font-headline text-xl text-zinc-900 mb-6 pb-3 border-b border-zinc-100">Em resumo</h2>
          <dl className="space-y-6">
            {resumo.map(([t, d]) => (
              <div key={t}>
                <dt className="text-[11px] font-label uppercase tracking-[0.2em] text-zinc-500 mb-1">{t}</dt>
                <dd className="text-[15px] text-zinc-700 font-body leading-[1.8]">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-14">
          <h2 className="font-headline text-xl text-zinc-900 mb-2 pb-3 border-b border-zinc-100">Na íntegra</h2>
          {ACEITE_POLICY_SLUGS.map((slug) => {
            const p = policies[slug]
            return (
              <details key={slug} className="group border-b border-zinc-100">
                <summary className="flex justify-between items-center cursor-pointer py-5 list-none">
                  <span className="font-headline text-lg text-zinc-900">{p.title}</span>
                  <span className="text-[11px] font-label uppercase tracking-[0.2em] text-zinc-400 group-open:hidden">Ler</span>
                  <span className="text-[11px] font-label uppercase tracking-[0.2em] text-zinc-400 hidden group-open:inline">Fechar</span>
                </summary>
                <div className="pb-8">
                  <p className="text-[11px] font-label uppercase tracking-[0.2em] text-zinc-400 mb-6">
                    Última atualização: {p.updated}
                  </p>
                  {p.sections.map((s, i) => (
                    <div key={i} className="mb-6">
                      <h3 className="font-body font-medium text-[15px] text-zinc-900 mb-2">{s.heading}</h3>
                      <div className="text-[14px] text-zinc-600 font-body leading-[1.85]"><Corpo body={s.body} /></div>
                    </div>
                  ))}
                </div>
              </details>
            )
          })}
        </section>

        <section className="mb-14">
          <AceiteForm phone={contact.whatsapp} />
        </section>

        <section>
          <p className="text-[11px] font-label uppercase tracking-[0.25em] text-zinc-400 mb-4">Se houver contratação, também valem</p>
          <div className="flex flex-col gap-3">
            {ACEITE_RELATED_SLUGS.filter((s) => policies[s]).map((s) => (
              <Link key={s} href={`/politicas/${s}`} className="text-[14px] font-body text-zinc-500 hover:text-zinc-900 transition-colors flex items-center gap-2">
                <span className="text-zinc-300">→</span>
                {policies[s].title}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100 px-8 py-10 text-center">
        <p className="text-[11px] text-zinc-400 font-label uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} House Mazzutti. Todos os direitos reservados.
        </p>
        <div className="mt-6"><SiteFooterLinks /></div>
      </footer>
    </div>
  )
}

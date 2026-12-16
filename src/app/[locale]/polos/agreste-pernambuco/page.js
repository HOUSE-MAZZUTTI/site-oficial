import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Header from '@/app/components/Header'
import SiteFooter from '@/app/components/SiteFooter'
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata'
import PoloCta from './PoloCta'
import { PATH, cities, faqs, numbers, services, steps } from './content'

const TITLE = 'Campanha de Moda no Agreste de PE | House Mazzutti'
const DESCRIPTION =
  'Campanha, catálogo e filme de moda para confecções de Santa Cruz do Capibaribe, Caruaru e Toritama. Direção criativa e produção da House Mazzutti.'
const URL = `${SITE_URL}/pt${PATH}/`
const CTA = { polo: 'agreste', sourceUrl: PATH }

export function generateMetadata() {
  return pageMetadata({
    path: `${PATH}/`,
    title: TITLE,
    description: DESCRIPTION,
    image: {
      src: '/images/produtora/moda/hero.webp',
      alt: 'Produção de moda — House Mazzutti',
      width: 1920,
      height: 1080,
    },
  })
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Campanha, catálogo e filme de moda para o Agreste de Pernambuco',
      serviceType: 'Produção de moda',
      description: DESCRIPTION,
      url: URL,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: cities.map((c) => ({
        '@type': 'City',
        name: c.name,
        containedInPlace: { '@type': 'State', name: 'Pernambuco' },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/pt/` },
        { '@type': 'ListItem', position: 2, name: 'Produtora de moda', item: `${SITE_URL}/pt/produtora/moda/` },
        { '@type': 'ListItem', position: 3, name: 'Agreste de Pernambuco', item: URL },
      ],
    },
  ],
}

const works = [
  { src: '/images/produtora/moda/unique-chic/1.webp', name: 'Unique Chic', href: '/portfolio-produtora/unique-chic', w: 1600, h: 2399 },
  { src: '/images/produtora/moda/idrissi/1.webp', name: 'Idrissi', href: '/portfolio-produtora/idrissi', w: 1600, h: 2400 },
  { src: '/images/produtora/moda/beatco-2/2.webp', name: 'Beat.co', href: '/portfolio-produtora/beatco-2', w: 1920, h: 2880 },
]

const wrap = 'max-w-[1240px] mx-auto px-6 md:px-10'
const band = 'py-20 md:py-28'

export default async function AgrestePage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="bg-white text-black font-body antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header variant="dark" />

      <div>
        <section className="bg-black text-white">
          <div className="grid lg:grid-cols-2 lg:min-h-[92vh]">
            <div className="flex flex-col justify-center px-6 md:px-10 lg:pl-11 lg:pr-12 pt-32 pb-14 lg:py-32">
              <p className="text-base text-white/70 mb-6">
                Para confecções de Santa Cruz do Capibaribe, Caruaru e Toritama
              </p>
              <h1 className="text-h2 mb-8 text-balance">Campanha de moda para o Agreste de Pernambuco</h1>
              <p className="text-body text-white/85 mb-10 max-w-[52ch]">
                Seu polo já sabe produzir. Falta ser visto. A House Mazzutti une direção criativa,
                fotografia e filme para a sua coleção ser lembrada pela marca, e não só pelo preço.
              </p>
              <PoloCta {...CTA} location="hero" />
            </div>
            <div className="relative min-h-[70vw] lg:min-h-0">
              <Image
                src="/images/produtora/moda/toli/1.webp"
                alt="Modelo sentada entre tecidos brancos em campanha de moda da House Mazzutti para a Toli"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section>

        <section className={band}>
          <div className={wrap}>
            <h2 className="text-h2 mb-6 max-w-[18ch]">Um polo grande, com marcas pouco vistas</h2>
            <p className="text-body max-w-[65ch] mb-14">
              O volume do Agreste impressiona, mas muita peça chega ao comprador sem dizer quem a
              fez. Quem constrói marca deixa de disputar só centavos.
            </p>
            <dl className="grid md:grid-cols-3 gap-10">
              {numbers.map((n) => (
                <div key={n.value} className="border-t border-black pt-5 flex flex-col">
                  <dt className="order-2 text-base leading-relaxed">
                    {n.label}
                    <a href={n.href} target="_blank" rel="noopener noreferrer" className="block mt-2 text-sm text-zinc-600 underline underline-offset-4">
                      {n.source}
                    </a>
                  </dt>
                  <dd className="order-1 text-h2 mb-3">{n.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${band} bg-[#f5f5f5]`}>
          <div className={wrap}>
            <h2 className="text-h2 mb-14 max-w-[20ch]">Cada cidade vende de um jeito</h2>
            <div className="grid md:grid-cols-3 gap-10">
              {cities.map((c) => (
                <div key={c.name}>
                  <h3 className="font-headline text-2xl mb-4">{c.name}</h3>
                  <p className="text-base leading-relaxed text-zinc-700">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={band}>
          <div className={wrap}>
            <h2 className="text-h2 mb-14 max-w-[20ch]">O que a House faz pela sua confecção</h2>
            <div className="grid md:grid-cols-2 gap-x-16">
              {services.map((s) => (
                <div key={s.name} className="border-t border-zinc-300 py-8">
                  <h3 className="font-headline text-2xl mb-3">{s.name}</h3>
                  <p className="text-base leading-relaxed text-zinc-700 mb-4 max-w-[50ch]">{s.text}</p>
                  <Link href={s.href} className="inline-block py-2 underline underline-offset-4 hover:opacity-60">
                    {s.link}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className={wrap}>
            <h2 className="text-h2 mb-10">Trabalhos de moda da casa</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {works.map((w) => (
                <Link key={w.href} href={w.href} className="group block">
                  <div className="overflow-hidden bg-zinc-100">
                    <Image
                      src={w.src}
                      alt={`Campanha de moda produzida pela House Mazzutti para ${w.name}`}
                      width={w.w}
                      height={w.h}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="block mt-3 text-base underline underline-offset-4">{w.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${band} bg-[#f5f5f5]`}>
          <div className={wrap}>
            <h2 className="text-h2 mb-6 max-w-[22ch]">Como funciona com você no Agreste e a House em São Paulo</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
              {steps.map((s, i) => (
                <li key={s.name} className="border-t border-black pt-5">
                  <h3 className="font-headline text-xl mb-3">{i + 1}. {s.name}</h3>
                  <p className="text-base leading-relaxed text-zinc-700">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={band}>
          <div className={wrap}>
            <h2 className="text-h2 mb-12">Perguntas de quem produz</h2>
            <div className="max-w-[820px]">
              {faqs.map((f) => (
                <details key={f.q} className="border-t border-zinc-300 group">
                  <summary className="cursor-pointer py-6 text-lg font-medium">{f.q}</summary>
                  <p className="pb-7 text-base leading-relaxed text-zinc-700 max-w-[68ch]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${band} bg-black text-white`}>
          <div className={wrap}>
            <h2 className="text-h2 mb-6 max-w-[20ch]">Qual é a sua próxima coleção?</h2>
            <p className="text-body text-white/85 mb-10 max-w-[52ch]">
              Conte o que você produz e a data em que precisa estar na rua. A conversa começa por aí.
            </p>
            <PoloCta {...CTA} location="final" />
          </div>
        </section>
      </div>

      <SiteFooter />
    </div>
  )
}

import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-studio/emily-pauzer/#image`,
  name: 'Emily Pauzer | Studio — House Mazzutti',
  url: `${brand.url}/images/studio/emily-pauzer/capa.webp`,
  contentUrl: `${brand.url}/images/studio/emily-pauzer/capa.webp`,
  creator: {'@id': `${brand.url}/#organization`},
  author: {'@id': `${brand.url}/pt/angelo/#angelo`},
  publisher: {'@id': `${brand.url}/#organization`},
  inLanguage: 'pt-BR',
  license: `${brand.url}/pt/politicas/`,
  acquireLicensePage: `${brand.url}/pt/contato/`,
}

export async function generateMetadata({params}) {
  const {locale} = await params
  return pageMetadata({
    path: '/portfolio-studio/emily-pauzer',
    locale,
    title: 'Emily Pauzer | Studio — House Mazzutti',
    description: 'Emily Pauzer — ensaio autoral da DJ, com direção criativa da House Mazzutti em São Paulo. Veja o ensaio completo.',
    image: {src: '/images/studio/emily-pauzer/capa.webp', alt: 'Emily Pauzer — studio House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-studio/`},
    {name: 'Emily Pauzer', url: `${brand.url}/pt/portfolio-studio/emily-pauzer/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

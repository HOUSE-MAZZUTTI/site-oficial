import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-produtora/svor/#image`,
  name: 'SVØR | Produtora — House Mazzutti',
  url: `${brand.url}/images/produtora/moda/svor/capa.webp`,
  contentUrl: `${brand.url}/images/produtora/moda/svor/capa.webp`,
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
    path: '/portfolio-produtora/svor',
    locale,
    title: 'SVØR | Produtora — House Mazzutti',
    description: 'SVØR — campanha de lançamento da marca de fitwear e lifestyle, produzida pela House Mazzutti em São Paulo. Veja a campanha completa.',
    image: {src: '/images/produtora/moda/svor/capa.webp', alt: 'SVØR — produtora House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-produtora/`},
    {name: 'SVØR', url: `${brand.url}/pt/portfolio-produtora/svor/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

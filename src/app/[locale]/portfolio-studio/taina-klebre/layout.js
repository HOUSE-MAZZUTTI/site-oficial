import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-studio/taina-klebre/#image`,
  name: 'Tainã e Klebre | Studio — House Mazzutti',
  url: `${brand.url}/images/studio/taina-klebre/capa.webp`,
  contentUrl: `${brand.url}/images/studio/taina-klebre/capa.webp`,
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
    path: '/portfolio-studio/taina-klebre',
    locale,
    title: 'Tainã e Klebre | Studio — House Mazzutti',
    description: 'Tainã e Klebre — ensaio editorial de duo, com direção criativa da House Mazzutti em São Paulo. Veja o ensaio completo.',
    image: {src: '/images/studio/taina-klebre/capa.webp', alt: 'Tainã e Klebre — studio House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-studio/`},
    {name: 'Tainã e Klebre', url: `${brand.url}/pt/portfolio-studio/taina-klebre/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

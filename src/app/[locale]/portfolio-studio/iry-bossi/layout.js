import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-studio/iry-bossi/#image`,
  name: 'Iry Bossi | Studio — House Mazzutti',
  url: `${brand.url}/images/studio/iry-bossi/capa.webp`,
  contentUrl: `${brand.url}/images/studio/iry-bossi/capa.webp`,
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
    path: '/portfolio-studio/iry-bossi',
    locale,
    title: 'Iry Bossi | Studio — House Mazzutti',
    description: 'Iry Bossi — ensaio editorial em cinco atos, com direção criativa da House Mazzutti em São Paulo. Veja o ensaio completo.',
    image: {src: '/images/studio/iry-bossi/capa.webp', alt: 'Iry Bossi — studio House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-studio/`},
    {name: 'Iry Bossi', url: `${brand.url}/pt/portfolio-studio/iry-bossi/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-studio/jessica-moreira/#image`,
  name: 'Jessica Moreira | Studio — House Mazzutti',
  url: `${brand.url}/images/studio/jessica-moreira/capa.webp`,
  contentUrl: `${brand.url}/images/studio/jessica-moreira/capa.webp`,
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
    path: '/portfolio-studio/jessica-moreira',
    locale,
    title: 'Jessica Moreira | Studio — House Mazzutti',
    description: 'Jessica Moreira — book em transições de cor, com direção criativa da House Mazzutti em São Paulo. Veja o book completo.',
    image: {src: '/images/studio/jessica-moreira/capa.webp', alt: 'Jessica Moreira — studio House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-studio/`},
    {name: 'Jessica Moreira', url: `${brand.url}/pt/portfolio-studio/jessica-moreira/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

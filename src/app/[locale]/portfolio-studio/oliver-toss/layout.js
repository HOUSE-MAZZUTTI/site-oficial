import {pageMetadata} from '@/lib/seo/metadata'
import {breadcrumbSchema} from '@/lib/seo/schemas'
import {brand} from '@/config/site'

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  '@id': `${brand.url}/pt/portfolio-studio/oliver-toss/#image`,
  name: 'Oliver Toss | Studio — House Mazzutti',
  url: `${brand.url}/images/studio/oliver-toss/capa.webp`,
  contentUrl: `${brand.url}/images/studio/oliver-toss/capa.webp`,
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
    path: '/portfolio-studio/oliver-toss',
    locale,
    title: 'Oliver Toss | Studio — House Mazzutti',
    description: 'Oliver Toss — book masculino entre o preto e branco e a cor, com direção criativa da House Mazzutti em São Paulo. Veja o book completo.',
    image: {src: '/images/studio/oliver-toss/capa.webp', alt: 'Oliver Toss — studio House Mazzutti'},
  })
}

export default function Layout({children}) {
  const crumbs = breadcrumbSchema([
    {name: 'House Mazzutti', url: `${brand.url}/pt/`},
    {name: 'Portfólio', url: `${brand.url}/pt/portfolio-studio/`},
    {name: 'Oliver Toss', url: `${brand.url}/pt/portfolio-studio/oliver-toss/`},
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(imageSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
      {children}
    </>
  )
}

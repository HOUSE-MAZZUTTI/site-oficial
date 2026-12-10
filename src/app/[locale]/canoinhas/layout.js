import {pageMetadata} from '@/lib/seo/metadata'

// A page.js é 'use client' e não exporta metadata → herdava title e canonical da home
// (/pt/), e o Google tratava /pt/canoinhas/ como cópia da home. Metadata própria aqui.
export async function generateMetadata({params}) {
  const {locale} = await params
  return pageMetadata({
    path: '/canoinhas',
    locale,
    title: 'Tour Marca Pessoal em Canoinhas, SC — House Mazzutti',
    description:
      'Tour Marca Pessoal da House Mazzutti em Canoinhas (SC): ensaio fotográfico e direção de imagem com Angelo Mazzutti, publicitário, diretor criativo e fotógrafo.',
  })
}

export default function CanoinhasLayout({children}) {
  return children
}

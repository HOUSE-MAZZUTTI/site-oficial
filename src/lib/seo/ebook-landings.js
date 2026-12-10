// Página principal (canônica) de cada ebook da Academy.
// O mesmo ebook também aparece em /academy/ebook/<slug>/ e /pt/loja/<slug>/
// (páginas curtas de compra). Essas versões apontam a canonical para a landing
// completa em /pt/academy/<slug>/ e ficam fora do sitemap, para o Google não
// tratar as três como duplicatas concorrentes. Produtos diferentes (impresso,
// combo, Tour Canoinhas) NÃO entram aqui e mantêm canonical própria.
const SITE = 'https://housemazzutti.com'

export const EBOOK_LANDINGS = {
  'marketing-para-modelos': `${SITE}/pt/academy/marketing-para-modelos/`,
  'preco-da-relevancia': `${SITE}/pt/academy/preco-da-relevancia/`,
  'briefing-mal-passado': `${SITE}/pt/academy/briefing-mal-passado/`,
  // Nome antigo do Vol. 03 (produto renomeado para briefing-mal-passado)
  'casos-da-producao': `${SITE}/pt/academy/briefing-mal-passado/`,
}

export function ebookLanding(slug) {
  return EBOOK_LANDINGS[slug] ?? null
}

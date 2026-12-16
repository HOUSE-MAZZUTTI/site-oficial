import {createClient} from '@/lib/supabase/server'
import {articles as blogArticles} from '@/app/[locale]/blog/[slug]/articles'
import {policySlugs} from '@/lib/policies/content'
import {PORTFOLIO_SLUGS} from '@/data/portfolio-slugs'
import {ebookLanding} from '@/lib/seo/ebook-landings'

const BASE = 'https://housemazzutti.com'
const L = '/pt'

// Páginas delistadas (gate 0.7) — fora do sitemap até permissão de uso de imagem.
const DELISTED_PORTFOLIO = new Set([
  'jequiti-larissa-manoela',
  'jequiti-galisteu',
  'jequiti-ana-castela',
  'we-pink-ze-felipe',
  'simony-marca',
  'mileide-mihaile',
])

// Lista estática (ver src/data/portfolio-slugs.js): em produção (standalone) a pasta
// src/ não existe, então ler o disco aqui devolvia [] e as obras sumiam do sitemap.
function listPortfolioSlugs(unit) {
  return (PORTFOLIO_SLUGS[unit] ?? []).filter((slug) => !DELISTED_PORTFOLIO.has(slug))
}

export default async function sitemap() {
  // lastModified só quando há data real. Carimbar a data do build em tudo faz o
  // Google ignorar o campo.

  const staticPages = [
    {p: '', priority: 1.0},
    // Unidades
    {p: '/studio', priority: 0.9},
    {p: '/agencia', priority: 0.9},
    {p: '/produtora', priority: 0.9},
    {p: '/academy', priority: 0.8},
    // Landings de serviço (SEO por categoria)
    {p: '/agencia/branding', priority: 0.8},
    {p: '/agencia/comunicacao', priority: 0.8},
    {p: '/agencia/web', priority: 0.8},
    {p: '/agencia/rp', priority: 0.8},
    {p: '/produtora/institucional', priority: 0.8},
    {p: '/produtora/moda', priority: 0.8},
    {p: '/produtora/publicidade', priority: 0.8},
    // Polos de moda (uma página por polo, com conteúdo próprio)
    {p: '/polos/agreste-pernambuco', priority: 0.7},
    {p: '/produtora/direcao', priority: 0.7},
    {p: '/produtora/executiva', priority: 0.7},
    {p: '/produtora/eventos', priority: 0.7},
    {p: '/produtora/educacao', priority: 0.7},
    {p: '/studio/book', priority: 0.8},
    {p: '/studio/cobertura', priority: 0.8},
    {p: '/studio/ensaio', priority: 0.8},
    // Academy (landings)
    {p: '/academy/preco-da-relevancia', priority: 0.7},
    {p: '/academy/marketing-para-modelos', priority: 0.7},
    {p: '/academy/briefing-mal-passado', priority: 0.7},
    {p: '/academy/inside-out', priority: 0.8},
    // Institucional / comercial
    {p: '/sobre', priority: 0.8},
    {p: '/angelo', priority: 0.7},
    {p: '/comunidade', priority: 0.6},
    {p: '/comunidade/vagas', priority: 0.5},
    {p: '/loja', priority: 0.7},
    {p: '/canoinhas', priority: 0.7},
    {p: '/portfolio', priority: 0.7},
    {p: '/portfolio-studio', priority: 0.6},
    {p: '/portfolio-agencia', priority: 0.6},
    {p: '/portfolio-produtora', priority: 0.6},
    {p: '/blog', priority: 0.7},
    {p: '/contato', priority: 0.6},
  ].map(({p, priority}) => ({
    url: `${BASE}${L}${p}/`,
    changeFrequency: 'weekly',
    priority,
  }))

  // Rotas fora do i18n (sem prefixo /pt) — canônica é sem locale.
  // Workshop LPs vivem em /academy/workshop-* (não-i18n); /pt/academy/workshop-* dá 404.
  const rawPages = [
    {p: '/academy/workshop-inside-out-edit-01', priority: 0.9},
    {p: '/academy/workshop-producao-direcao-01', priority: 0.9},
  ].map(({p, priority}) => ({
    url: `${BASE}${p}/`,
    changeFrequency: 'weekly',
    priority,
  }))

  const MONTH_MAP = {
    Janeiro: '01', Fevereiro: '02', Março: '03', Abril: '04',
    Maio: '05', Junho: '06', Julho: '07', Agosto: '08',
    Setembro: '09', Outubro: '10', Novembro: '11', Dezembro: '12',
  }
  const blogPosts = Object.entries(blogArticles).map(([slug, a]) => {
    let lastModified
    if (a.data) {
      const [mes, ano] = a.data.split(' ')
      if (MONTH_MAP[mes] && ano) lastModified = new Date(`${ano}-${MONTH_MAP[mes]}-01`)
    }
    return {
      url: `${BASE}${L}/blog/${slug}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    }
  })

  const portfolioPages = ['studio', 'agencia', 'produtora'].flatMap((unit) =>
    listPortfolioSlugs(unit).map((slug) => ({
      url: `${BASE}${L}/portfolio-${unit}/${slug}/`,
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  )

  const policyPages = [
    {url: `${BASE}${L}/politicas/`, priority: 0.3},
    ...policySlugs.map((slug) => ({
      url: `${BASE}${L}/politicas/${slug}/`,
      priority: 0.3,
    })),
  ].map((p) => ({...p, changeFrequency: 'yearly'}))

  let academyProducts = []
  try {
    const supabase = await createClient()
    const {data} = await supabase
      .from('academy_products')
      .select('slug, type, updated_at')
      .eq('status', 'published')
    academyProducts = (data ?? [])
      // Ebook com landing própria: a versão /academy/ebook/<slug>/ tem canonical na landing.
      .filter((p) => !(p.type === 'ebook' && ebookLanding(p.slug)))
      .map((p) => ({
      // Produtos da Academy vivem em /academy/[type]/[slug] (não-i18n, canônica sem /pt).
      // /pt/academy/[type]/[slug] dá 404 — por isso sem o prefixo L.
      url: `${BASE}/academy/${p.type}/${p.slug}/`,
      lastModified: p.updated_at ? new Date(p.updated_at) : undefined,
      changeFrequency: 'weekly',
      priority: 0.7,
    }))
  } catch {
    // Build sem credenciais — ignora.
  }

  // Produtos da loja (/pt/loja/[slug]) — mesma fonte da página (store_products ativos).
  let storeProducts = []
  try {
    const supabase = await createClient()
    const {data} = await supabase
      .from('store_products')
      .select('slug')
      .eq('active', true)
    storeProducts = (data ?? [])
      // Ebook com landing própria: a versão /pt/loja/<slug>/ tem canonical na landing.
      .filter((p) => !ebookLanding(p.slug))
      .map((p) => ({
      url: `${BASE}${L}/loja/${p.slug}/`,
      changeFrequency: 'weekly',
      priority: 0.6,
    }))
  } catch {
    // Build sem credenciais ou tabela indisponível — ignora.
  }

  return [...staticPages, ...rawPages, ...blogPosts, ...portfolioPages, ...policyPages, ...academyProducts, ...storeProducts]
}

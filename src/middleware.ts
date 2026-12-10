import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

const intlMiddleware = createMiddleware(routing)

// Rotas fora do i18n (sem prefixo de locale)
const NON_I18N = [
  '/crm',
  '/login',
  '/logout',
  '/api',
  '/academy',
  '/auth',
  '/downloads',
  '/lp',
  '/sitemap.xml',
  '/robots.txt',
  '/catalogo-servico-264',
]

// Academy: páginas de CONTEÚDO sem locale → versão /pt canônica (consolidação SEO).
// Precisa ser tratado no middleware (não em next.config redirects): /academy está em
// NON_I18N e a rota não-i18n responde antes do redirect do next.config, devolvendo 404.
// Ficam de fora (continuam não-i18n): checkout, dashboard, certificado, curso,
// comunidade e os workshop-* (fluxo de pagamento).
const ACADEMY_I18N_REDIRECTS: Record<string, string> = {
  '/academy': '/pt/academy/',
  '/academy/marketing-para-modelos': '/pt/academy/marketing-para-modelos/',
  '/academy/preco-da-relevancia': '/pt/academy/preco-da-relevancia/',
  '/academy/briefing-mal-passado': '/pt/academy/briefing-mal-passado/',
  '/academy/inside-out': '/pt/academy/inside-out/',
  // casos-da-producao virou briefing-mal-passado (mesmo Vol. 03) → consolida
  '/academy/casos-da-producao': '/pt/academy/briefing-mal-passado/',
  '/pt/academy/casos-da-producao': '/pt/academy/briefing-mal-passado/',
  '/academy/ebook/casos-da-producao': '/academy/ebook/briefing-mal-passado/',
  '/checkout/casos-da-producao': '/pt/checkout/casos-da-producao/',
}

// Legado WordPress/WooCommerce (404 no Search Console, lista de 03/12/2026).
// Chave = caminho sem barra final; vale com ou sem o prefixo /pt (o 308 da raiz
// já empurrou várias dessas URLs para /pt/...).
const LEGACY_301: Record<string, string> = {
  '/home': '/pt/',
  '/historia': '/pt/sobre/',
  '/house-brand': '/pt/sobre/',
  '/shop': '/pt/loja/',
  '/product-category/cursos': '/pt/academy/',
  '/comunidade/afiliados': '/pt/politicas/afiliados/',
  '/portfolio-bolsas-sapatos': '/pt/portfolio/',
  '/leif-sinclair-em-editorial-fotografico-inedito-por-ita-mazzutti-e-lucas-brando': '/pt/portfolio-studio/leif-sinclar/',
  '/leif-sinclair-em-ensaio-inedito-produzido-pela-house-mazzutti-3': '/pt/portfolio-studio/leif-sinclar/',
  '/larissa-manoela-premiacao-look-fotografo-video-cobertura-evento': '/pt/blog/campanha-larissa-manoela-jequiti/',
}

// Conteúdo antigo sem equivalente no site atual → 410 (removido de vez).
const LEGACY_410 = new Set<string>([
  '/gianne-albertoni-revela-muito-charme-estilo-e-beleza-em-mais-um-ensaio-inedito-e-totalmente-ousado-na-house-mazzutti',
  '/blog/fashion-film-beatriz-kubota',
  '/blog/exposicao-fragmentos-ita-mazzutti',
  '/ita-mazzutti-fotografo-moda-brasileir-foto',
  '/inscricao-confirmada',
])

function legacyResponse(request: NextRequest, pathname: string): NextResponse | null {
  const clean = pathname.replace(/\/+$/, '') || '/'

  // Locale duplicado (/pt/pt/..., /es/es/..., /en/pt/...) → /pt/...
  const dup = clean.match(/^\/(?:pt|en|es)\/(?:pt|en|es)(\/.*)?$/)
  if (dup) {
    const url = request.nextUrl.clone()
    url.pathname = `/pt${dup[1] ? `${dup[1]}/` : '/'}`
    return NextResponse.redirect(url, { status: 301 })
  }

  const key = clean.replace(/^\/pt(?=\/)/, '')

  // Feeds RSS do WordPress → 410
  if (/\/feed$/.test(key) && key !== '/feed') return gone()
  if (LEGACY_410.has(key)) return gone()

  const target =
    LEGACY_301[key] ??
    (/^\/my-account(\/.*)?$/.test(key) ? '/pt/minha-conta/' : undefined) ??
    (/^\/blog\/(page\/)?\d+$/.test(key) ? '/pt/blog/' : undefined)
  if (target) return NextResponse.redirect(new URL(target, request.url), { status: 301 })

  return null
}

function gone(): NextResponse {
  return new NextResponse('410 — Esta página foi removida.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  })
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  // WordPress legacy (WooCommerce): ?add-to-cart=NNN → loja
  if (searchParams.has('add-to-cart')) {
    return NextResponse.redirect(new URL('/pt/loja/', request.url), { status: 301 })
  }

  // WordPress legacy: ?p=NNN, ?page_id=NNN, ?cat=NNN, ?s=, ?replytocom=, ?attachment_id= → blog
  if (
    searchParams.has('p') ||
    searchParams.has('page_id') ||
    searchParams.has('cat') ||
    searchParams.has('s') ||
    searchParams.has('replytocom') ||
    searchParams.has('attachment_id')
  ) {
    const dest = searchParams.has('s')
      ? `/pt/blog/?q=${encodeURIComponent(searchParams.get('s') ?? '')}`
      : '/pt/blog/'
    return NextResponse.redirect(new URL(dest, request.url), { status: 301 })
  }

  // Legado WordPress (301 com equivalente / 410 sem) e locale duplicado.
  const legacy = legacyResponse(request, pathname)
  if (legacy) return legacy

  // Academy: páginas de conteúdo sem locale → /pt/academy (consolidação SEO).
  // Roda ANTES do short-circuit NON_I18N para garantir o 301 (ver nota acima).
  const academyTarget = ACADEMY_I18N_REDIRECTS[pathname.replace(/\/+$/, '') || '/']
  if (academyTarget) {
    return NextResponse.redirect(new URL(academyTarget, request.url), { status: 301 })
  }

  // Site só em PT (decisão do Diretor, 07/12/2026): /en/* e /es/* → /pt/* (301).
  const foreign = pathname.match(/^\/(en|es)(\/.*)?$/)
  if (foreign) {
    const url = request.nextUrl.clone()
    url.pathname = `/pt${foreign[2] && foreign[2] !== '/' ? foreign[2] : '/'}`
    return NextResponse.redirect(url, { status: 301 })
  }

  // Produtos/workshops da Academy vivem SEM locale (/academy/ebook/..., /academy/workshop-*).
  // O Google achou versões /pt/... que dão 404 → 301 para a rota sem prefixo.
  const academyNoLocale = pathname.match(/^\/pt(\/academy\/(?:ebook|bundle|curso|workshop-[^/]+)(?:\/.*)?)$/)
  if (academyNoLocale) {
    const url = request.nextUrl.clone()
    url.pathname = academyNoLocale[1]
    return NextResponse.redirect(url, { status: 301 })
  }

  // Rotas sem i18n: só Supabase auth
  if (NON_I18N.some((prefix) => pathname.startsWith(prefix))) {
    return await updateSession(request)
  }

  // next-intl: detecta locale, redireciona / → /pt/, etc.
  const intlResponse = intlMiddleware(request)

  // Redirect do intl (ex: / → /pt/, /blog/ → /pt/blog/): o next-intl devolve 307
  // (temporário) e o Google mantém a URL sem prefixo no índice. Força 308 (permanente).
  if (intlResponse && (intlResponse.status === 307 || intlResponse.status === 302)) {
    const location = intlResponse.headers.get('location')
    if (location) return NextResponse.redirect(new URL(location, request.url), { status: 308 })
  }

  // Outros status do intl (rewrite etc.) — retorna direto
  if (intlResponse && intlResponse.status !== 200) return intlResponse

  // Rotas [locale] que precisam da sessão Supabase (auth + refresh de token).
  // Páginas públicas NÃO entram aqui → evita getUser() em toda req pública
  // (getUser() lê cookies → Next.js força Cache-Control:no-store em tudo).
  const NEEDS_SESSION = ['/minha-conta', '/carrinho', '/checkout', '/p/']
  const needsSession = NEEDS_SESSION.some((s) => pathname.includes(s))

  if (!needsSession) {
    // Página pública: retorna intlResponse direto, sem overhead de auth.
    // locale vem de params via generateStaticParams + setRequestLocale,
    // então o header x-next-intl-locale do intlResponse é suficiente.
    return intlResponse || NextResponse.next()
  }

  // Rota autenticada: roda Supabase E preserva headers de locale
  const supabaseResponse = await updateSession(request)

  if (intlResponse) {
    intlResponse.headers.forEach((value, key) => {
      supabaseResponse.headers.set(key, value)
    })
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|site.webmanifest|downloads/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|woff|woff2|ttf|otf|ico|xml|txt|pdf|epub|webmanifest|json)$).*)',
  ],
}

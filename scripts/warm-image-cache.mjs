#!/usr/bin/env node
/**
 * Aquece o cache do otimizador de imagens do Next.
 *
 * POR QUE ISSO EXISTE
 * -------------------
 * O `/_next/image/` otimiza sob demanda e guarda o resultado em
 * `.next/cache/images`. Medido em producao (housemazzutti.com, 2026-12-16):
 *
 *   cache frio (MISS): TTFB 6,43 s
 *   cache quente (HIT): TTFB 0,048 s
 *
 * Ou seja: o primeiro visitante de cada imagem paga ~6 s. Como o container e
 * reconstruido a cada deploy e `.next/cache` NAO e volume persistente, todo
 * deploy devolve o site ao estado frio e os primeiros visitantes pagam de novo.
 *
 * Este script percorre as paginas principais, extrai as URLs de imagem que o
 * HTML realmente emite e as requisita com `Accept: image/avif`, forcando a
 * geracao antes de o usuario chegar. Rodar depois de cada deploy.
 *
 * USO
 *   node scripts/warm-image-cache.mjs                      # usa housemazzutti.com
 *   node scripts/warm-image-cache.mjs http://localhost:3000
 *   CONCURRENCY=2 node scripts/warm-image-cache.mjs        # servidor fraco
 *
 * A solucao definitiva e persistir `.next/cache/images` como volume no Coolify;
 * enquanto isso nao existir, este script e o paliativo.
 */

const BASE = (process.argv[2] || 'https://housemazzutti.com').replace(/\/+$/, '')
const CONCURRENCY = Number(process.env.CONCURRENCY || 4)
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS || 90_000)

// Paginas de maior trafego primeiro — se o processo for interrompido,
// o que importa ja esta aquecido.
const PAGINAS = [
  '/',
  '/pt/portfolio/',
  '/pt/agencia/',
  '/pt/studio/',
  '/pt/produtora/',
  '/pt/sobre/',
  '/pt/blog/',
  '/pt/comunidade/',
  '/pt/academy/',
  '/pt/angelo/',
]

const ACEITA_IMG = 'image/avif,image/webp,image/apng,*/*;q=0.8'

async function buscar(url, headers = {}) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    return await fetch(url, { headers, signal: ctrl.signal, redirect: 'follow' })
  } finally {
    clearTimeout(t)
  }
}

async function urlsDeImagem(pagina) {
  const alvo = BASE + pagina
  try {
    const r = await buscar(alvo, { Accept: 'text/html' })
    if (!r.ok) {
      console.warn(`  ! ${pagina} devolveu HTTP ${r.status} — pulando`)
      return []
    }
    const html = await r.text()
    // O HTML traz as URLs com entidades (&amp;); normaliza antes de usar.
    const achadas = html.match(/\/_next\/image\/?\?[^"'\s>]+/g) || []
    return [...new Set(achadas.map((u) => u.replace(/&amp;/g, '&')))]
  } catch (e) {
    console.warn(`  ! ${pagina} falhou: ${e.message}`)
    return []
  }
}

async function aquecer(caminho) {
  const url = BASE + caminho
  const t0 = Date.now()
  try {
    const r = await buscar(url, { Accept: ACEITA_IMG })
    const ms = Date.now() - t0
    if (!r.ok) return { ok: false, ms, status: r.status }
    await r.arrayBuffer() // precisa drenar o corpo para o servidor concluir
    return { ok: true, ms, frio: ms > 500 }
  } catch (e) {
    return { ok: false, ms: Date.now() - t0, erro: e.message }
  }
}

async function emLotes(itens, n, fn) {
  const saida = []
  for (let i = 0; i < itens.length; i += n) {
    saida.push(...(await Promise.all(itens.slice(i, i + n).map(fn))))
  }
  return saida
}

async function main() {
  console.log(`Aquecendo cache de imagens em ${BASE} (concorrencia ${CONCURRENCY})\n`)

  console.log('Coletando URLs das paginas...')
  const porPagina = await emLotes(PAGINAS, 3, urlsDeImagem)
  const todas = [...new Set(porPagina.flat())]

  if (todas.length === 0) {
    console.error('\nNenhuma URL de imagem encontrada. O site respondeu? A base esta certa?')
    process.exit(1)
  }
  console.log(`${todas.length} URLs distintas em ${PAGINAS.length} paginas\n`)

  const t0 = Date.now()
  let feitas = 0
  const resultados = await emLotes(todas, CONCURRENCY, async (u) => {
    const r = await aquecer(u)
    feitas++
    if (feitas % 25 === 0 || feitas === todas.length) {
      process.stdout.write(`  ${feitas}/${todas.length}\r`)
    }
    return r
  })

  const okz = resultados.filter((r) => r.ok)
  const falhas = resultados.filter((r) => !r.ok)
  const frias = okz.filter((r) => r.frio)
  const media = okz.length ? Math.round(okz.reduce((s, r) => s + r.ms, 0) / okz.length) : 0

  console.log(`\n\nConcluido em ${((Date.now() - t0) / 1000).toFixed(1)}s`)
  console.log(`  aquecidas: ${okz.length}/${todas.length}`)
  console.log(`  geradas agora (>500ms): ${frias.length}`)
  console.log(`  ja em cache: ${okz.length - frias.length}`)
  console.log(`  tempo medio: ${media}ms`)

  if (falhas.length) {
    console.log(`\n  ${falhas.length} falharam:`)
    for (const f of falhas.slice(0, 5)) {
      console.log(`    ${f.status ? 'HTTP ' + f.status : f.erro} (${f.ms}ms)`)
    }
    // Falha parcial nao derruba o deploy: o cache so fica menos quente.
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

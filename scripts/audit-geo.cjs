#!/usr/bin/env node
/**
 * audit-geo.cjs — auditoria da prontidão GEO (Generative Engine Optimization).
 *
 * Mede o que faz a House Mazzutti ser CITADA por ChatGPT, Claude, Gemini e
 * Perplexity — que não é a mesma coisa que rankear no Google.
 *
 * O que checa:
 *   1. Cobertura de `respostaDireta` nos artigos (o trecho citável)
 *   2. Qualidade dessas respostas (tamanho, autossuficiência)
 *   3. Presença dos arquivos de superfície GEO (llms.txt, llms-full.txt, robots)
 *   4. Cobertura de AI crawlers no robots
 *
 * Uso:
 *   node scripts/audit-geo.cjs              # auditoria local (código)
 *   node scripts/audit-geo.cjs --prod       # checa também as URLs em produção
 */

const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const ARTICLES = path.join(ROOT, 'src/app/[locale]/blog/[slug]/articles.js')
const ROBOTS = path.join(ROOT, 'src/app/robots.js')
const SITE = 'https://housemazzutti.com'

// Uma resposta direta citável tem corpo suficiente para o modelo extrair sem
// precisar do resto da página, e curta o bastante para caber numa citação.
const MIN_CHARS = 180
const MAX_CHARS = 1200

const c = {
  reset: '\x1b[0m', bold: '\x1b[1m', dim: '\x1b[2m',
  green: '\x1b[32m', yellow: '\x1b[33m', red: '\x1b[31m', cyan: '\x1b[36m',
}

function lerArtigos() {
  const src = fs.readFileSync(ARTICLES, 'utf8')
  // articles.js é um objeto literal grande; extrai o bloco e avalia isolado.
  const inicio = src.indexOf('export const articles = ')
  if (inicio === -1) throw new Error('Não encontrei `export const articles` em articles.js')
  const corpo = src.slice(inicio + 'export const articles = '.length)
  // eslint-disable-next-line no-new-func
  return new Function(`return ${corpo.replace(/\n\s*export\s[\s\S]*$/, '')}`)()
}

function classificar(a) {
  const r = (a.respostaDireta || '').trim()
  if (!r) return {status: 'ausente', chars: 0}
  if (r.length < MIN_CHARS) return {status: 'curta', chars: r.length}
  if (r.length > MAX_CHARS) return {status: 'longa', chars: r.length}
  return {status: 'ok', chars: r.length}
}

function main() {
  const prod = process.argv.includes('--prod')
  const artigos = lerArtigos()
  const entradas = Object.entries(artigos)

  const buckets = {ok: [], curta: [], longa: [], ausente: []}
  for (const [slug, a] of entradas) {
    const {status, chars} = classificar(a)
    buckets[status].push({slug, titulo: a.titulo, cluster: a.cluster || '—', chars})
  }

  const total = entradas.length
  const citaveis = buckets.ok.length
  const cobertura = ((citaveis / total) * 100).toFixed(1)

  console.log(`\n${c.bold}${c.cyan}═══ Auditoria GEO — House Mazzutti ═══${c.reset}\n`)

  // 1. Cobertura de resposta direta
  console.log(`${c.bold}1. Respostas diretas (o trecho que a IA cita)${c.reset}`)
  console.log(`   Artigos no editorial........ ${total}`)
  console.log(`   ${c.green}Citáveis (${MIN_CHARS}–${MAX_CHARS} chars).. ${citaveis}${c.reset}`)
  console.log(`   ${c.yellow}Curtas demais............... ${buckets.curta.length}${c.reset}`)
  console.log(`   ${c.yellow}Longas demais............... ${buckets.longa.length}${c.reset}`)
  console.log(`   ${c.red}Sem resposta direta......... ${buckets.ausente.length}${c.reset}`)
  const cor = cobertura >= 80 ? c.green : cobertura >= 50 ? c.yellow : c.red
  console.log(`   ${c.bold}Cobertura GEO............... ${cor}${cobertura}%${c.reset}\n`)

  // 2. Lacunas por cluster — onde a casa está muda
  if (buckets.ausente.length) {
    const porCluster = {}
    for (const a of buckets.ausente) (porCluster[a.cluster] ??= []).push(a)
    console.log(`${c.bold}2. Artigos sem resposta direta, por cluster${c.reset}`)
    for (const [cluster, lista] of Object.entries(porCluster).sort((x, y) => y[1].length - x[1].length)) {
      console.log(`   ${c.yellow}${cluster}${c.reset} (${lista.length})`)
      for (const a of lista.slice(0, 8)) console.log(`     ${c.dim}· ${a.slug}${c.reset}`)
      if (lista.length > 8) console.log(`     ${c.dim}  … e mais ${lista.length - 8}${c.reset}`)
    }
    console.log('')
  }

  // 3. Respostas fora de faixa
  const foraDeFaixa = [...buckets.curta, ...buckets.longa]
  if (foraDeFaixa.length) {
    console.log(`${c.bold}3. Respostas fora da faixa citável${c.reset}`)
    for (const a of foraDeFaixa.slice(0, 10)) {
      const marca = a.chars < MIN_CHARS ? 'curta' : 'longa'
      console.log(`   ${c.dim}${String(a.chars).padStart(5)} chars (${marca})  ${a.slug}${c.reset}`)
    }
    if (foraDeFaixa.length > 10) console.log(`   ${c.dim}… e mais ${foraDeFaixa.length - 10}${c.reset}`)
    console.log('')
  }

  // 4. Superfícies GEO
  console.log(`${c.bold}4. Superfícies GEO${c.reset}`)
  const superficies = [
    ['llms.txt', path.join(ROOT, 'src/app/llms.txt/route.js')],
    ['llms-full.txt', path.join(ROOT, 'src/app/llms-full.txt/route.js')],
    ['robots.js', ROBOTS],
    ['sitemap.js', path.join(ROOT, 'src/app/sitemap.js')],
  ]
  for (const [nome, arquivo] of superficies) {
    const existe = fs.existsSync(arquivo)
    console.log(`   ${existe ? c.green + '✓' : c.red + '✗'} ${nome}${c.reset}`)
  }

  // 5. Cobertura de AI crawlers
  const robotsSrc = fs.readFileSync(ROBOTS, 'utf8')
  const esperados = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
    'Google-Extended', 'GoogleOther',
    'PerplexityBot', 'Perplexity-User',
    'CCBot', 'meta-externalagent', 'Applebot-Extended',
  ]
  const faltando = esperados.filter((ua) => !robotsSrc.includes(`'${ua}'`))
  console.log(`\n${c.bold}5. AI crawlers no robots${c.reset}`)
  console.log(`   Cobertos: ${esperados.length - faltando.length}/${esperados.length}`)
  if (faltando.length) console.log(`   ${c.red}Faltando: ${faltando.join(', ')}${c.reset}`)
  else console.log(`   ${c.green}✓ Todos os principais cobertos${c.reset}`)

  // 6. Produção
  if (prod) {
    console.log(`\n${c.bold}6. Produção${c.reset} ${c.dim}(checando ${SITE})${c.reset}`)
    const {execSync} = require('child_process')
    for (const p of ['/llms.txt', '/llms-full.txt', '/robots.txt', '/sitemap.xml']) {
      try {
        const code = execSync(
          `curl -s -o /dev/null -w "%{http_code}" -m 20 "${SITE}${p}"`,
          {encoding: 'utf8'},
        ).trim()
        const ok = code === '200'
        console.log(`   ${ok ? c.green + '✓' : c.red + '✗'} ${p} → ${code}${c.reset}`)
      } catch {
        console.log(`   ${c.red}✗ ${p} → erro de rede${c.reset}`)
      }
    }
  } else {
    console.log(`\n   ${c.dim}(use --prod para checar as URLs em produção)${c.reset}`)
  }

  // Veredito
  console.log(`\n${c.bold}${c.cyan}═══ Próxima alavanca ═══${c.reset}`)
  if (buckets.ausente.length > 0) {
    console.log(`   Escrever resposta direta para ${c.bold}${buckets.ausente.length} artigos${c.reset}.`)
    console.log(`   ${c.dim}É o maior ganho: sem esse trecho, o artigo não entra no llms-full.txt${c.reset}`)
    console.log(`   ${c.dim}nem vira Question/Answer no schema — ou seja, não é citável.${c.reset}`)
  } else if (foraDeFaixa.length > 0) {
    console.log(`   Ajustar ${foraDeFaixa.length} respostas para a faixa ${MIN_CHARS}–${MAX_CHARS} chars.`)
  } else {
    console.log(`   ${c.green}Cobertura completa. Próximo passo: medir o Share of Model${c.reset}`)
    console.log(`   ${c.dim}(docs/geo/) e acompanhar citação real nos assistentes.${c.reset}`)
  }
  console.log('')

  // Exit code 1 se a cobertura estiver abaixo de 50% — útil em CI.
  process.exit(cobertura < 50 ? 1 : 0)
}

main()

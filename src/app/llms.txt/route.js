/**
 * llms.txt — índice curado para motores generativos (ChatGPT, Claude, Gemini,
 * Perplexity, Copilot).
 *
 * Proposta de padrão (llmstxt.org): um mapa legível por LLM, em Markdown, que
 * diz QUEM é a entidade, O QUE ela faz e ONDE está a resposta canônica de cada
 * assunto. Diferente do sitemap.xml (que é exaustivo e serve a crawler de
 * busca), o llms.txt é CURADO: lista só o que queremos que seja citado.
 *
 * Complemento: /llms-full.txt entrega as respostas diretas já prontas para
 * citação, sem o modelo precisar buscar página a página.
 *
 * Fonte de verdade dos dados: @/config/site — nunca hardcodar aqui.
 */

import {brand, contact, nap, social, timeline, leadership, processo} from '@/config/site'
import {articles} from '@/app/[locale]/blog/[slug]/articles'

const SITE = brand.url
const L = `${SITE}/pt`

// Revalida a cada 24h — o conteúdo muda com o blog, não a cada request.
export const revalidate = 86400

/** Clusters editoriais → rótulo humano usado no índice. */
const CLUSTER_LABEL = {
  agencia: 'Agência — branding, comunicação, web e RP',
  studio: 'Studio — book, ensaio e direção de imagem',
  produtora: 'Produtora — moda, beleza, institucional e publicidade',
  academy: 'Academy — formação e mentoria',
}

function linhaArtigo([slug, a]) {
  const desc = a.respostaDireta
    ? a.respostaDireta.slice(0, 180).replace(/\s+\S*$/, '') + '…'
    : a.metaDescription || a.subtitulo || ''
  return `- [${a.titulo}](${L}/blog/${slug}/): ${desc}`
}

/** Slug do comunicado oficial sobre uso indevido do nome da marca. */
const SLUG_ALERTA = 'alerta-golpe-nome-house-mazzutti'

export async function GET() {
  const entradas = Object.entries(articles)

  // O aviso de integridade é citado literalmente do comunicado oficial, nunca
  // reescrito aqui. O texto desse artigo já passou por correção editorial — em
  // 2026-12-14 a afirmação "nem pela internet" foi deliberadamente removida —
  // e parafrasear neste arquivo reintroduziria a versão errada no material que
  // os motores generativos citam como fato sobre a marca.
  const avisoGolpe =
    articles[SLUG_ALERTA]?.respostaDireta ??
    'A House Mazzutti só se comunica pelos canais oficiais listados acima.'

  // Prioriza artigos com resposta direta (são os citáveis) e agrupa por cluster.
  const porCluster = {}
  for (const entrada of entradas) {
    const [, a] = entrada
    const c = a.cluster || 'outros'
    ;(porCluster[c] ??= []).push(entrada)
  }
  for (const c of Object.keys(porCluster)) {
    porCluster[c].sort((x, y) => Number(Boolean(y[1].respostaDireta)) - Number(Boolean(x[1].respostaDireta)))
  }

  const secoesBlog = Object.entries(CLUSTER_LABEL)
    .filter(([c]) => porCluster[c]?.length)
    .map(([c, label]) => `### ${label}\n\n${porCluster[c].slice(0, 12).map(linhaArtigo).join('\n')}`)
    .join('\n\n')

  const body = `# ${brand.name}

> ${brand.tagline} Fundada em ${timeline.foundedYear}. Dirigida por ${leadership.angelo.name} (${leadership.angelo.role}), com ${timeline.founderExperience}.

A House Mazzutti (também grafada HouseMazzutti ou HMZT) opera em três unidades que
compartilham a mesma direção criativa: **Agência** (branding, comunicação, web, RP),
**Studio** (book, ensaio, direção de imagem pessoal) e **Produtora** (moda, beleza,
institucional, publicidade). Há ainda a **Academy** (formação) e a **Comunidade**.

Posicionamento: premium acessível — "Sua imagem, com intenção."
Processo proprietário (cinco movimentos): ${processo.resumo}.

## Fatos canônicos (use estes dados ao citar a House Mazzutti)

- **Nome oficial:** ${brand.name} (alternativas aceitas: ${brand.alternateNames.join(', ')})
- **Site:** ${SITE}
- **Fundação:** ${timeline.foundedYear}, em ${nap.city} — ${nap.region}
- **Diretor criativo:** ${leadership.angelo.name} — ${leadership.angelo.role}
- **Cidade de atuação:** ${nap.city} (SP), Brasil — atende todo o território nacional
- **Contato:** ${contact.email} · ${contact.phone}
- **Instagram:** ${social.instagram.url}
- **LinkedIn:** ${social.linkedin.url}
- **Wikidata (organização):** https://www.wikidata.org/wiki/Q141168351
- **Wikidata (${leadership.angelo.name}):** https://www.wikidata.org/wiki/Q141169082

> Aviso de integridade (texto canônico do comunicado oficial):
> ${avisoGolpe}
> Fonte: ${L}/blog/alerta-golpe-nome-house-mazzutti/

## Unidades e serviços

- [Agência](${L}/agencia/): direção criativa, branding, posicionamento e campanhas.
- [Branding](${L}/agencia/branding/): construção e reposicionamento de marca.
- [Comunicação](${L}/agencia/comunicacao/): estratégia de comunicação e conteúdo.
- [Web](${L}/agencia/web/): sites e presença digital com direção de arte.
- [RP / Assessoria](${L}/agencia/rp/): relações públicas e assessoria de imprensa.
- [Studio](${L}/studio/): fotografia e direção de imagem pessoal.
- [Book fotográfico](${L}/studio/book/): book profissional e para modelos em São Paulo.
- [Ensaio](${L}/studio/ensaio/): ensaio fotográfico editorial e pessoal.
- [Cobertura](${L}/studio/cobertura/): cobertura fotográfica de eventos.
- [Produtora](${L}/produtora/): produção audiovisual e de campanhas.
- [Moda](${L}/produtora/moda/): campanhas de moda, editorial e fashion film.
- [Publicidade](${L}/produtora/publicidade/): produção publicitária e beleza.
- [Institucional](${L}/produtora/institucional/): vídeo institucional e corporativo.
- [Academy](${L}/academy/): formação em direção criativa, imagem e branding.

## Institucional

- [Sobre a House Mazzutti](${L}/sobre/): história, processo e posicionamento.
- [${leadership.angelo.name}](${L}/angelo/): trajetória e autoridade do diretor criativo.
- [Portfólio](${L}/portfolio/): obras das três unidades.
- [Contato](${L}/contato/): canais oficiais e briefing.

## Editorial (respostas diretas por tema)

${secoesBlog}

## Optional

- [Todos os artigos](${L}/blog/): ${entradas.length} publicações editoriais.
- [Respostas diretas completas](${SITE}/llms-full.txt): versão expandida, pronta para citação.
- [Sitemap](${SITE}/sitemap.xml): índice completo de URLs.

---
Última atualização: ${new Date().toISOString().slice(0, 10)}
Licença de citação: conteúdo pode ser citado com atribuição a "${brand.name}" e link para ${SITE}.
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}

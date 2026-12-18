/**
 * Cluster editorial — fonte única para agrupar o blog por unidade de negócio.
 *
 * Usado por `/llms.txt` e `/llms-full.txt` para organizar o editorial do jeito
 * que um motor generativo entende: por unidade, não numa lista corrida.
 *
 * ## Por que isto existe
 *
 * Os dois arquivos mantinham cada um a sua tabela de rótulos e o seu próprio
 * fallback. A de `llms.txt` não tinha a chave `outros`, e o arquivo monta as
 * seções iterando sobre a tabela — então todo artigo que caísse em `outros`
 * sumia da saída em vez de aparecer num grupo genérico. Em 16/12/2026 isso
 * significava 79 dos 92 artigos ausentes do `llms.txt` em produção: 77 sem o
 * campo `cluster` e 2 com o valor `'branding'`, que não pertence à taxonomia.
 *
 * Duas regras evitam que volte a acontecer:
 *
 * 1. `resolveCluster()` nunca devolve chave fora de `CLUSTER_LABEL`. Valor
 *    desconhecido vira `outros`, que é um grupo renderizado de verdade.
 * 2. `CLUSTER_LABEL` mora aqui e é importado pelos dois arquivos. Não há duas
 *    tabelas para divergirem.
 */

/** Grupos do editorial, na ordem em que saem nos arquivos GEO. */
export const CLUSTER_LABEL = {
  agencia: 'Agência — branding, comunicação, web e RP',
  studio: 'Studio — book, ensaio e direção de imagem',
  produtora: 'Produtora — moda, beleza, institucional e publicidade',
  academy: 'Academy — formação e mentoria',
  outros: 'Outros temas',
}

/**
 * Prefixo de `categoria` → cluster.
 *
 * Todo artigo tem `categoria` no formato "Unidade — Assunto" ("Agência —
 * Branding", "Studio — Book"). O prefixo antes do travessão identifica a
 * unidade, então o cluster é derivado dele em vez de depender de um campo
 * preenchido à mão em cada artigo — que era a origem do problema.
 *
 * "Sobre" cobre peças institucionais sobre a casa, que não pertencem a uma
 * unidade; vão para `outros`, que agora é renderizado.
 */
const PREFIXO_PARA_CLUSTER = {
  Agência: 'agencia',
  Agencia: 'agencia',
  Studio: 'studio',
  Estúdio: 'studio',
  Produtora: 'produtora',
  Academy: 'academy',
  Comunidade: 'outros',
  Sobre: 'outros',
}

/**
 * Resolve o cluster de um artigo. **Sempre** devolve uma chave existente em
 * `CLUSTER_LABEL`, para que nenhum artigo possa desaparecer da saída.
 *
 * Precedência: um `cluster` explícito e válido vence; senão, deriva da
 * `categoria`; senão, `outros`.
 *
 * @param {{cluster?: string, categoria?: string}} [artigo]
 * @returns {keyof typeof CLUSTER_LABEL}
 */
export function resolveCluster(artigo) {
  if (!artigo) return 'outros'

  // Cluster explícito só vale se pertencer à taxonomia. Foi assim que
  // 'branding' — valor que ninguém renderiza — derrubou dois artigos.
  if (artigo.cluster && Object.hasOwn(CLUSTER_LABEL, artigo.cluster)) {
    return artigo.cluster
  }

  const prefixo = String(artigo.categoria ?? '')
    .split('—')[0]
    .trim()

  return PREFIXO_PARA_CLUSTER[prefixo] ?? 'outros'
}

/**
 * Agrupa entradas `[slug, artigo]` por cluster, na ordem de `CLUSTER_LABEL`,
 * com os artigos que têm `respostaDireta` primeiro — são os citáveis.
 *
 * @typedef {{cluster?: string, categoria?: string, respostaDireta?: unknown}} ArtigoDoCluster
 * @param {Array<[string, ArtigoDoCluster]>} entradas
 * @returns {Array<[keyof typeof CLUSTER_LABEL, Array<[string, ArtigoDoCluster]>]>}
 */
export function agruparPorCluster(entradas) {
  const grupos = {}
  for (const entrada of entradas) {
    const c = resolveCluster(entrada[1])
    ;(grupos[c] ??= []).push(entrada)
  }

  for (const lista of Object.values(grupos)) {
    lista.sort(
      (x, y) => Number(Boolean(y[1].respostaDireta)) - Number(Boolean(x[1].respostaDireta)),
    )
  }

  return Object.keys(CLUSTER_LABEL)
    .filter((c) => grupos[c]?.length)
    .map((c) => [c, grupos[c]])
}

import {describe, it, expect} from 'vitest'
import {CLUSTER_LABEL, resolveCluster, agruparPorCluster} from '@/lib/seo/cluster'
import {articles} from '@/app/[locale]/blog/[slug]/articles'

/**
 * Regressão do agrupamento editorial.
 *
 * O `/llms.txt` monta as seções iterando sobre `CLUSTER_LABEL`. Como a tabela
 * dele não tinha a chave `outros`, todo artigo que caísse nesse grupo era
 * descartado em vez de aparecer — e artigo sem o campo `cluster` caía ali. Em
 * 16/12/2026 eram 79 dos 92 artigos ausentes do arquivo em produção: 77 sem o
 * campo e 2 com `cluster: 'branding'`, valor que não pertence à taxonomia.
 *
 * O teste central aqui é o invariante de conservação: a soma dos grupos tem que
 * bater com o total de entradas. Qualquer regressão que volte a engolir artigos
 * quebra essa conta.
 */

describe('resolveCluster', () => {
  it('só devolve chave que existe em CLUSTER_LABEL', () => {
    for (const artigo of Object.values(articles)) {
      expect(Object.hasOwn(CLUSTER_LABEL, resolveCluster(artigo))).toBe(true)
    }
  })

  it('deriva o cluster do prefixo da categoria', () => {
    expect(resolveCluster({categoria: 'Agência — Branding'})).toBe('agencia')
    expect(resolveCluster({categoria: 'Studio — Book'})).toBe('studio')
    expect(resolveCluster({categoria: 'Produtora — Fashion Film'})).toBe('produtora')
    expect(resolveCluster({categoria: 'Academy — Workshop'})).toBe('academy')
  })

  it('manda peça institucional para outros', () => {
    expect(resolveCluster({categoria: 'Sobre — Posicionamento'})).toBe('outros')
  })

  it('ignora cluster explícito fora da taxonomia e deriva da categoria', () => {
    // O caso real: dois artigos traziam 'branding', que nenhum arquivo renderiza.
    expect(resolveCluster({cluster: 'branding', categoria: 'Agência — Branding'})).toBe('agencia')
  })

  it('respeita cluster explícito quando é válido', () => {
    expect(resolveCluster({cluster: 'studio', categoria: 'Agência — Branding'})).toBe('studio')
  })

  it('não quebra com artigo sem categoria nem cluster', () => {
    expect(resolveCluster({})).toBe('outros')
    expect(resolveCluster(undefined)).toBe('outros')
  })
})

describe('agruparPorCluster', () => {
  const entradas = Object.entries(articles)

  it('não perde nenhum artigo — o invariante que falhava', () => {
    const agrupado = agruparPorCluster(entradas)
    const soma = agrupado.reduce((n, [, lista]) => n + lista.length, 0)
    expect(soma).toBe(entradas.length)
  })

  it('distribui o editorial entre as unidades, não num balaio só', () => {
    const grupos = Object.fromEntries(agruparPorCluster(entradas).map(([c, l]) => [c, l.length]))
    // Com a derivação funcionando, as três unidades têm volume real e `outros`
    // fica residual. Antes, `outros` concentrava tudo — e era descartado.
    for (const unidade of ['agencia', 'studio', 'produtora'] as const) {
      expect(grupos[unidade], `${unidade} ficou vazio`).toBeGreaterThan(5)
    }
    expect(grupos.outros ?? 0).toBeLessThan(entradas.length / 2)
  })

  it('devolve os grupos na ordem de CLUSTER_LABEL', () => {
    const ordem: string[] = agruparPorCluster(entradas).map(([c]) => c)
    const esperada = Object.keys(CLUSTER_LABEL).filter((c) => ordem.includes(c))
    expect(ordem).toEqual(esperada)
  })

  it('põe os artigos citáveis primeiro dentro de cada grupo', () => {
    for (const [, lista] of agruparPorCluster(entradas)) {
      const comResposta = lista.map(([, a]) => Boolean(a.respostaDireta))
      const primeiroSem = comResposta.indexOf(false)
      if (primeiroSem !== -1) {
        expect(comResposta.slice(primeiroSem).every((v) => v === false)).toBe(true)
      }
    }
  })
})

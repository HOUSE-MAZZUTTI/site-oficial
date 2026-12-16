import {describe, it, expect} from 'vitest'
import robots from '@/app/robots'

/**
 * Regressão de segurança.
 *
 * No protocolo do robots.txt, um agente que encontra um bloco com o seu próprio
 * nome obedece SÓ a esse bloco e ignora o bloco `*`. Logo, dar a um AI crawler
 * uma lista de disallow menor que a de `*` libera para ele tudo o que ficou de
 * fora — foi exatamente o que acontecia aqui, expondo `/p/` (propostas
 * comerciais acessadas por token) e `/minha-conta/` (área logada) a todos os
 * robôs de IA declarados.
 *
 * Estes testes falham se alguém acrescentar um caminho sensível só em um dos
 * blocos, ou declarar um AI crawler com permissão mais ampla que a de `*`.
 */

const SENSIVEIS = [
  '/crm/',
  '/api/',
  '/login',
  '/logout',
  '/auth/',
  '/minha-conta/',
  '/pt/minha-conta/',
  '/checkout/',
  '/pt/checkout/',
  '/carrinho/',
  '/pt/carrinho/',
  '/p/',
  '/pt/p/',
]

describe('robots.txt', () => {
  const {rules} = robots()
  const estrela = rules.find((r) => r.userAgent === '*')!
  const especificos = rules.filter((r) => r.userAgent !== '*')

  it('declara uma regra para `*`', () => {
    expect(estrela).toBeDefined()
    expect(estrela.disallow.length).toBeGreaterThan(0)
  })

  it('bloqueia todos os caminhos sensíveis para `*`', () => {
    for (const caminho of SENSIVEIS) {
      expect(estrela.disallow, `faltou ${caminho} em '*'`).toContain(caminho)
    }
  })

  it('declara AI crawlers, incluindo os fetchers em tempo real', () => {
    const nomes = especificos.map((r) => r.userAgent)
    for (const ua of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'PerplexityBot']) {
      expect(nomes, `faltou o agente ${ua}`).toContain(ua)
    }
  })

  it('nenhum AI crawler tem permissão mais ampla que `*`', () => {
    // O ponto central: tudo que `*` bloqueia, cada agente nomeado também bloqueia.
    for (const regra of especificos) {
      const faltando = estrela.disallow.filter((p: string) => !regra.disallow.includes(p))
      expect(faltando, `${regra.userAgent} não bloqueia: ${faltando.join(', ')}`).toEqual([])
    }
  })

  it('expõe o sitemap', () => {
    expect(robots().sitemap).toMatch(/^https:\/\/housemazzutti\.com\/sitemap\.xml$/)
  })
})

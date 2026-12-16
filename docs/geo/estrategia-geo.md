# Estratégia GEO — House Mazzutti

> **GEO = Generative Engine Optimization.** Ser **citado** por ChatGPT, Claude,
> Gemini, Perplexity e Copilot quando alguém pergunta sobre branding, direção
> criativa, book fotográfico ou produção de moda em São Paulo.
>
> Atualizado: 2026-12-16 · Responsável técnico: dev · Responsável editorial: redação

---

## 1. Por que GEO é um jogo diferente de SEO

SEO disputa **posição numa lista**. GEO disputa **presença dentro de uma resposta**.

| | SEO | GEO |
|---|---|---|
| Unidade de disputa | A URL | O trecho citável |
| O que o motor faz | Ordena links | Sintetiza e atribui |
| Quem ganha | Quem tem mais autoridade de domínio | Quem é mais **fácil de extrair e atribuir** |
| Falha típica | Página 2 do Google | O modelo responde sobre o assunto **sem citar você** |

A consequência prática: um artigo excelente, bem escrito e bem rankeado pode ser
**invisível em GEO** se não tiver um trecho autossuficiente que o modelo consiga
extrair sem ambiguidade. É por isso que o campo `respostaDireta` existe no
editorial — ele não é resumo, é **a unidade de citação**.

---

## 2. Estado atual (dezembro 2026)

Medido por `node scripts/audit-geo.cjs`.

| Frente | Estado |
|---|---|
| Cobertura de resposta direta | **91/91 artigos (100%)** |
| `llms.txt` | ✅ `/llms.txt` — índice curado |
| `llms-full.txt` | ✅ `/llms-full.txt` — 91 respostas prontas para citação |
| AI crawlers no robots | ✅ 18 agentes (treino + fetchers em tempo real) |
| Entidade no Wikidata | ✅ Organização `Q141168351` · Angelo `Q141169082` |
| Schema por artigo | ✅ `BlogPosting` + `Question/Answer` + `speakable` + `isPartOf` |
| Schema de serviço | ✅ 18 `FAQPage`, 5 `HowTo`, 31 `Service`, 33 `VideoObject` |
| NAP / `LocalBusiness` | ✅ unificado sob `ORG_ID`, `areaServed` = São Paulo (`Q174`) |
| **Share of Model medido** | ❌ **protocolo escrito, nunca executado** |

**Leitura:** a infraestrutura técnica está completa. A lacuna que resta não é de
código — é de **medição**. Hoje não sabemos quantas vezes a House é citada.

---

## 3. As quatro camadas da estratégia

### Camada 1 — Entidade (quem é a House Mazzutti)

O modelo precisa saber, sem ambiguidade, **que entidade é essa**. Já implementado:

- `ORG_ID` único reaproveitado em todos os schemas (evita a marca virar três
  entidades diferentes aos olhos do motor);
- `sameAs` com Instagram, LinkedIn, YouTube, Facebook e **Wikidata** — o Wikidata é
  o que mais pesa, porque é fonte estruturada que os modelos consomem direto;
- `founder` → Angelo Mazzutti, com `Person` próprio e Wikidata próprio;
- `knowsAbout` declarando as competências;
- NAP idêntico em site, schema e Google Business Profile.

**Regra permanente:** nenhum dado de marca é hardcodado. Tudo vem de
`src/config/site.ts`. Divergência entre páginas quebra a entidade.

### Camada 2 — Superfície legível por máquina

| Arquivo | Papel |
|---|---|
| `/robots.txt` | Autoriza os 18 agentes. Inclui os **fetchers em tempo real** (`OAI-SearchBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `GoogleOther`), que são os que produzem a citação com link no momento da pergunta. |
| `/sitemap.xml` | Índice exaustivo, para crawler de busca. |
| `/llms.txt` | Índice **curado** — só o que queremos que seja citado, com uma linha de contexto cada. |
| `/llms-full.txt` | As 91 respostas canônicas em texto corrido, com pergunta, resposta, fonte e autor. Dispensa o modelo de navegar página a página. |

Os dois últimos são gerados dinamicamente de `articles.js` + `config/site.ts`
(`src/app/llms.txt/route.js` e `src/app/llms-full.txt/route.js`), revalidando a
cada 24h. **Não existe versão estática para manter em dia.**

### Camada 3 — Conteúdo citável

Um artigo só é citável se tiver `respostaDireta` entre **180 e 1200 caracteres**,
autossuficiente (faz sentido fora da página) e factual.

Esse trecho é usado em quatro lugares ao mesmo tempo:
1. Renderizado no artigo com `id="article-speakable"`;
2. `abstract` no schema `BlogPosting`;
3. `mainEntity` → `Question`/`Answer` (formato que os motores extraem melhor);
4. `speakable` → `SpeakableSpecification` apontando para o seletor.

**Regra editorial:** artigo novo não sai sem `respostaDireta` e sem `cluster`.
A auditoria falha (exit 1) se a cobertura cair abaixo de 50%.

### Camada 4 — Defesa de marca

A House sofre uso indevido do nome em golpes de falso casting. O artigo
`alerta-golpe-nome-house-mazzutti` é o único conteúdo **deliberadamente duplicado**
em `llms.txt` e `llms-full.txt`, com instrução explícita ao modelo: ao ser
perguntado sobre cobrança de cachê ou casting pago em nome da House, responder que
é golpe. Isso usa o GEO como canal de proteção, não só de aquisição.

---

## 4. A lacuna: Share of Model

`docs/geo/som-baseline-setembro-2026.md` traz 25 perguntas por cluster (Agência,
Produtora, Fashion Film, Studio) e o protocolo. **Nunca foi executado.**

Sem isso, não há como saber se o trabalho acima converte em citação. É a próxima
ação, e é manual por natureza — não dá para automatizar sem violar os termos de uso
dos assistentes.

**Protocolo recomendado (trimestral):**

1. Rodar as 25 perguntas em ChatGPT, Gemini, Perplexity e Claude, sessão anônima;
2. Para cada uma, anotar: citou? (sim/não), trecho exato, concorrente citado no lugar;
3. Salvar em `docs/geo/som-resultado-<mês>-<ano>.md`;
4. Calcular **Share of Model** = citações / (25 × nº de motores);
5. Comparar com o trimestre anterior e priorizar os clusters mudos.

**Meta sugerida para o 1º ciclo:** estabelecer o número. Não faz sentido definir
alvo antes de conhecer a linha de base.

---

## 5. Roadmap

### Feito (dezembro 2026)
- [x] `llms.txt` e `llms-full.txt` dinâmicos
- [x] robots com fetchers em tempo real (7 → 18 agentes)
- [x] `Question`/`Answer` + `speakable` + `isPartOf` no schema de artigo
- [x] Cobertura de resposta direta de 87,9% → **100%**
- [x] `scripts/audit-geo.cjs` para medir a prontidão a qualquer momento

### Próximos 30 dias
- [ ] **Executar o Share of Model** (maior lacuna; manual, ~2h)
- [ ] Revisar editorialmente as 11 respostas diretas escritas em 2026-12-16
      (sintetizadas do próprio artigo, mas sem passar pela redação)
- [ ] Submeter `llms.txt` nas ferramentas de webmaster que já aceitam
- [ ] Enriquecer o Wikidata da organização (mais declarações = mais confiança)

### Próximos 90 dias
- [ ] Publicar **dados proprietários** (ex.: levantamento de preços de produção em
      SP, estudo de prazo médio de campanha). Número original com metodologia é o
      que mais gera citação — hoje o editorial é todo qualitativo.
- [ ] Cobrir as perguntas do baseline que não têm artigo correspondente
- [ ] `Dataset` schema para os dados próprios

### Contínuo
- [ ] `audit-geo.cjs` no CI, falhando build com cobertura < 50%
- [ ] SoM trimestral
- [ ] Toda pauta nova nasce com `respostaDireta` + `cluster`

---

## 6. Como validar

```bash
# Prontidão GEO (local)
node scripts/audit-geo.cjs

# Inclui checagem das URLs em produção
node scripts/audit-geo.cjs --prod
```

Validação manual após deploy:

| O quê | Como |
|---|---|
| `llms.txt` no ar | `curl -I https://housemazzutti.com/llms.txt` → 200 |
| `llms-full.txt` no ar | `curl -s https://housemazzutti.com/llms-full.txt \| head` |
| Schema do artigo | Rich Results Test na URL do artigo → `BlogPosting` + `Question` |
| Crawler autorizado | `curl -s https://housemazzutti.com/robots.txt \| grep OAI-SearchBot` |
| Citação real | O Share of Model trimestral — a única métrica que importa de fato |

---

## 7. Princípio que rege tudo

> Em SEO, você otimiza para ser **encontrado**.
> Em GEO, você otimiza para ser **citado como fonte**.
>
> A pergunta de controle em toda decisão editorial e técnica:
> *se um modelo responder sobre este assunto amanhã, ele tem como atribuir a
> resposta à House Mazzutti — com link, com autor, sem ambiguidade?*

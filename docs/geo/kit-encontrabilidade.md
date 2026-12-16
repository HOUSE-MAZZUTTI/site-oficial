# Kit de encontrabilidade — textos prontos para colar

> Material para os cadastros externos. **Nada aqui é inventado**: todo dado vem
> de `src/config/site.ts`, a fonte única da marca. Onde falta informação, há uma
> lacuna marcada `⬜ DECIDIR` em vez de um chute.
>
> Por que isto vem antes de medir citação em IA: a sondagem de 16/12/2026 mostrou
> que a House não aparece nem na busca pelo nome exato — o único resultado direto
> é um cadastro no oHub com a categoria errada. Um motor generativo cita o que
> consegue encontrar e atribuir. Ver `estrategia-geo.md`, seção 5.

## Dados canônicos (idênticos em TODO cadastro)

A consistência literal importa mais que a redação: o motor cruza esses campos
para decidir que os perfis são a mesma entidade. Copie exatamente, sem abreviar,
sem trocar a ordem, sem variar a grafia.

```
Nome                House Mazzutti
Razão social        HOUSE MAZZUTTI PRODUÇÕES LTDA
CNPJ                64.448.222/0001-54
Fundação            2016
Endereço            Rua General Chagas Santos, 1058 – Vila da Saúde
Cidade / UF / CEP   São Paulo – SP, 04146-051
Telefone            +55 11 95234-7533
WhatsApp            +55 11 95234-7533
E-mail              contato@housemazzutti.com
Site                https://housemazzutti.com
Instagram           https://instagram.com/housemazzutti
LinkedIn            https://www.linkedin.com/company/house-mazzutti
```

**Responsável:** Ângelo Mazzutti, Diretor Criativo (com circunflexo — é a grafia
canônica; `Angelo` sem acento existe só como `alternateName` no schema, de
propósito, para casar com busca sem acento).

---

## 1. oHub — corrigir a categoria (prioridade 1)

**O problema:** hoje o cadastro classifica a House como *"Produtora de Filmes e
Vídeos"* junto com *marketing médico* e *marketing digital*. É o único resultado
que aparece buscando o nome, e descreve a casa errado.

**Categoria principal:** `Agência de Publicidade e Propaganda`
**Categorias secundárias:** `Produtora de Filmes e Vídeos` · `Estúdio
Fotográfico` · `Design e Branding`

→ Remover qualquer categoria ligada a **marketing médico**.

**Descrição (cole):**

> A House Mazzutti é uma casa criativa de São Paulo que reúne direção criativa,
> branding e produção de imagem sob a mesma direção. Fundada em 2016, opera em
> três unidades: Agência (branding, identidade visual, comunicação e campanhas),
> Studio (book, ensaio e direção de imagem) e Produtora (moda, beleza,
> institucional e publicidade). O trabalho começa pela estratégia e termina no
> acabamento fine art, em cinco movimentos: imersão, leitura, conceito, execução
> e fine art. Direção criativa de Ângelo Mazzutti, com 20 anos de ofício em
> audiovisual e direção de imagem.

---

## 2. Google Business Profile (prioridade 1)

É o cadastro de maior peso para busca local e o que mais alimenta as respostas
geradas sobre "agência em São Paulo". **Precisa estar verificado** — perfil não
verificado tem pouco efeito.

**Nome do perfil:** `House Mazzutti` — só isso. Não acrescente palavra-chave
("House Mazzutti | Branding em SP"): é violação das diretrizes do Google e pode
suspender o perfil.

**Categoria principal:** `Agência de publicidade`
**Secundárias:** `Produtora de vídeo` · `Estúdio de fotografia` ·
`Agência de marketing`

**Descrição — 709/750 caracteres (cole):**

> Casa criativa de São Paulo que reúne direção criativa, branding e produção de
> imagem sob a mesma direção. Fundada em 2016, a House Mazzutti opera em três
> unidades. A Agência cuida de branding, identidade visual, naming, comunicação e
> campanhas. O Studio faz book, ensaio e direção de imagem para pessoas e marcas
> pessoais. A Produtora assina produção audiovisual e direção de arte em moda,
> beleza, institucional e publicidade. O método é o mesmo nas três: estratégia
> antes de estética, em cinco movimentos — imersão, leitura, conceito, execução e
> fine art. A direção criativa é de Ângelo Mazzutti, com 20 anos de ofício em
> audiovisual e direção de imagem. Atendimento em São Paulo, presencial sob
> agendamento.

**Serviços a cadastrar** (cada um aceita descrição curta — use o link como
referência ao preencher):

| Serviço | Página |
|---|---|
| Branding e identidade visual | `/pt/agencia/branding/` |
| Naming de marca | `/pt/agencia/branding/` |
| Comunicação e assessoria | `/pt/agencia/` |
| Book e ensaio fotográfico | `/pt/studio/` |
| Direção de imagem | `/pt/studio/` |
| Fashion film | `/pt/produtora/` |
| Produção de campanha de moda | `/pt/produtora/moda/` |
| Produção audiovisual publicitária | `/pt/produtora/` |

**Horário de funcionamento** — decidido pela Direção em 16/12/2026:

```
Segunda a sexta, 09:00 às 18:00
Sábado e domingo: fechado
```

Bate com o `openingHoursSpecification` que o schema do site já declara, então o
GBP e os dados estruturados dizem a mesma coisa — que é o ponto.

**Endereço** — decidido pela Direção em 16/12/2026: cadastrar como
**área de atendimento**, São Paulo e região, com o **endereço oculto**.

Na prática, no formulário do GBP: informe o endereço completo (o Google exige para
verificar, e envia o cartão-postal para lá), e então marque a opção de **não
exibir o endereço aos clientes**, definindo São Paulo como área atendida.

O endereço continua aparecendo no site e no schema — isso é esperado e não
conflita. O schema já traz `areaServed: São Paulo` ao lado do `address`.

**Primeiras fotos:** logo, fachada ou estúdio, e 3–5 trabalhos. Use as imagens
que já estão no site — mesma direção visual, sem foto genérica de banco.

---

## 3. Clutch (prioridade 2)

É onde o motor vai buscar "melhor agência de branding em São Paulo" — na
sondagem, a primeira página inteira era Clutch e DesignRush. Perfil gratuito
basta para existir no diretório.

**Nome:** House Mazzutti
**Localização:** São Paulo, Brazil
**Fundação:** 2016
**Tamanho:** `2 - 9` employees

A Direção informou em 16/12/2026: equipe média de 5 a 10 pessoas, variando por
unidade — Studio até 5, Produtora de 10 a 20 por job.

O Clutch usa faixas fixas (`2 - 9`, `10 - 49`, `50 - 249`…) e pergunta pela
**equipe fixa**, não pelo crew de um job. As 10 a 20 pessoas de uma produção são
equipe montada para aquele set, não folha. Por isso `2 - 9`: `10 - 49` sugere ao
comprador uma casa de até 49 pessoas permanentes.

⬜ **Conferir ao preencher:** se a folha fixa passar de 9, trocar para `10 - 49`.

**Valores — decidido pela Direção em 16/12/2026: não divulgar.**

```
Valor/hora            Undisclosed
Valor mínimo          Undisclosed (ver ressalva abaixo)
```

Sobre a viabilidade: `Undisclosed` no **valor/hora** está confirmado — há perfis
no ar do Clutch exibindo exatamente isso. Para o **valor mínimo de projeto** não
achei confirmação de que o campo aceita ficar em branco; pode ser obrigatório no
formulário. Descubra ao preencher. Se o Clutch exigir, volte para decidir: uma
faixa ampla (`$10,000+`) revela menos que um número fechado.

**A ressalva, para a decisão ser informada:** a própria documentação do Clutch diz
que valor mínimo e valor/hora estão entre os **filtros mais usados** pelos
compradores. Perfil sem esses dados tende a ficar de fora de buscas filtradas por
orçamento — o comprador não vê o perfil para decidir. Em troca, você não ancora a
conversa em preço antes de apresentar o trabalho, o que é coerente com vender
direção criativa e não hora de produção. O custo existe, mas a decisão é
defensável; fica registrada aqui para ser revista se o perfil render pouco
contato.

**Linha de resumo (tagline):**

> Direção criativa, branding e produção de imagem sob a mesma direção.

**Descrição (cole):**

> House Mazzutti is a São Paulo-based creative house that brings creative
> direction, branding and image production under a single direction. Founded in
> 2016, it operates in three units: an agency for branding, visual identity,
> naming, communication and campaigns; a studio for portrait, editorial and image
> direction; and a production company for fashion, beauty, corporate and
> advertising work. Every project follows the same five movements — immersion,
> reading, concept, execution and fine art — so that strategy comes before
> aesthetics. Creative direction by Ângelo Mazzutti, with 20 years in audiovisual
> and image direction.

### Service lines e distribuição

**Divisão real do trabalho**, informada pela Direção em 16/12/2026:

| Unidade | Fatia | Equipe típica |
|---|--:|---|
| **Studio** — book, ensaio, cobertura | **40%** | até 5 pessoas |
| **Produtora** — moda, beleza, institucional, publicidade | **30%** | 10 a 20 por job |
| **Agência** — branding, comunicação, RP, web | **20%** | — |
| **Academy** — formação e mentoria | *10% (projetado)* | — |

> Corrige a estimativa anterior deste documento, que punha Photography em 20%. O
> Studio é a linha **dominante**, não a terceira. Vale registrar porque contraria
> a intuição de quem olha só o site: a Produtora tem 7 páginas de serviço contra 3
> do Studio, então o build-out sugere o contrário do que o trabalho mostra.

**O que cada unidade cobre** (esclarecido pela Direção em 16/12/2026):
a Agência reúne **publicidade, branding e comunicação** — os três são fatores
dentro dela, não linhas separadas da casa.

> ⚠️ **Divergência com a arquitetura do site.** O site hoje coloca `publicidade`
> sob **`/produtora/publicidade/`**, e não existe `/agencia/publicidade/`. As duas
> leituras se sustentam — a Produtora *produz* o filme publicitário, a Agência faz
> a *estratégia* de publicidade —, mas o cadastro no diretório deve bater com o que
> o site mostra, senão o comprador que clica encontra outra divisão. **Decidir:**
> ou a página muda de lugar, ou o cadastro segue a estrutura do site.

**Para o Clutch — as linhas que já operam, somando 100%:**

A Agência ocupa três linhas da taxonomia do Clutch, e a Direção definiu que se
dividem **por igual** entre elas:

```
Photography          40%   ← Studio
Video Production     30%   ← Produtora
Branding             10%   ┐
Advertising          10%   ├ Agência, em terços iguais
Public Relations     10%   ┘
                    ----
                    100%
```

**Por que tudo em dezenas:** o Clutch exige soma 100, e reescalar 40/30/20 para
três linhas produz 44,4 / 33,3 / 22,2 — número picado que, num perfil público,
parece precisão que não existe. Com dezenas, **Studio e Produtora mantêm a fatia
real** (40 e 30) e o arredondamento cai todo na Agência.

**O que isso custa, dito com clareza:** a Agência aparece com 30% quando a fatia
real dela é 20%. Os 10 pontos de diferença são a cota que a Academy ocupará quando
começar — ficam estacionados na Agência até lá. É uma distorção de composição, não
uma alegação de capacidade: a Agência de fato entrega branding, publicidade e
comunicação. Quando a Academy entrar, ela toma esses 10 pontos de volta e o perfil
fecha em 40/30/20/10, que é a divisão verdadeira.

**Por que a Academy fica de fora:** os 10% são **expectativa de início**, não
trabalho em curso. Um perfil de diretório descreve capacidade atual — listar uma
linha que ainda não rodou é um número que você não sustenta com case nem
depoimento, e é o tipo de alegação que derruba a confiança do perfil. Entra quando
a Academy começar, e aí tudo reescala para 40/30/20/10.

**Clientes a listar:** Jequiti, WePink, Dumond, Océane, Poéma Paris, Signus,
Elyah, Unique Chic e Natália Beauty — os nove nomes já publicados com crédito no
editorial (`approvedClients` em `src/config/site.ts`). Ordem de força em
`depoimentos-e-entrevistas.md`.

> ⚠️ **Não listar nomes de pessoas públicas** (Larissa Manoela, Ana Castela,
> Adriane Galisteu, Zé Felipe, Simony, Mileide Mihaile, família Abravanel), mesmo
> em jobs reais — é a regra `blockedNames` do config.

### Depoimentos — documento à parte

Quais clientes pedir, por qual dos três caminhos do Clutch, e quais matérias
mandar junto como lastro: **`depoimentos-e-entrevistas.md`**.

Resumo: começar por **Jequiti, WePink e Dumond** — são os que têm matéria no ar
sustentando o trabalho. Nos diretórios, **nunca citar nomes de pessoas públicas**
(regra `blockedNames`); o cliente é a marca.

---

## 4. DesignRush (prioridade 2)

Mesma função do Clutch, menos exigente. Reaproveite a descrição em inglês acima.

**Categorias:** `Branding Agency` · `Video Production Company` ·
`Photography Studio` · `Creative Agency`
**Localização:** São Paulo, Brazil

---

## 5. Wikidata — enriquecer as entidades (prioridade 3)

As duas entidades existem mas estão magras. Cada declaração nova é um ponto de
confirmação a mais para o motor. Edição exige conta no Wikidata.

### Organização — [`Q141168351`](https://www.wikidata.org/wiki/Q141168351)

| Propriedade | Valor |
|---|---|
| `P31` instância de | empresa (`Q4830453`) |
| `P571` data de fundação | 2016 |
| `P17` país | Brasil (`Q155`) |
| `P159` sede | São Paulo (`Q174`) |
| `P856` site oficial | https://housemazzutti.com |
| `P452` setor | publicidade (`Q37038`) |
| `P169` diretor | Ângelo Mazzutti (`Q141169082`) |
| `P2013` Facebook | housemazzutti |
| `P2003` Instagram | housemazzutti |
| `P4264` LinkedIn | house-mazzutti |

### Ângelo — [`Q141169082`](https://www.wikidata.org/wiki/Q141169082)

| Propriedade | Valor |
|---|---|
| `P31` instância de | ser humano (`Q5`) |
| `P27` nacionalidade | Brasil (`Q155`) |
| `P106` ocupação | diretor criativo / fotógrafo |
| `P108` empregador | House Mazzutti (`Q141168351`) |
| `P856` site oficial | https://housemazzutti.com/pt/angelo/ |

⬜ **DECIDIR — data de nascimento (`P569`).** Pede dado pessoal; o config não
registra e eu não vou supor. Opcional no Wikidata.

> O Wikidata exige **fonte verificável** por declaração. Para fundação, sede e
> direção, a referência pode ser a própria página institucional
> (`housemazzutti.com/pt/sobre/`). Declaração sem fonte costuma ser removida.

---

## Depois de publicar

1. **Confirme que o NAP bate caractere a caractere** entre os cinco cadastros e o
   schema do site. Divergência de endereço ou telefone é o que mais atrapalha —
   o motor trata como entidades diferentes.
2. **Espere 2 a 4 semanas** antes de medir. Indexação de diretório não é imediata.
3. **Refaça a sondagem**: busque `House Mazzutti` e veja se o site próprio sobe
   para a primeira página. Esse é o indicador de que a base funcionou.
4. **Só então** rode o Share of Model com `som-resultado-TEMPLATE.md`.

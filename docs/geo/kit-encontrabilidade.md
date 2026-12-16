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
**Tamanho:** ⬜ DECIDIR (nº de pessoas — o config não registra)
**Valor mínimo de projeto:** ⬜ DECIDIR
**Valor/hora:** ⬜ DECIDIR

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

**Service lines e distribuição** — ⬜ DECIDIR os percentuais (o Clutch exige que
somem 100%). Sugestão a partir das três unidades, para você ajustar:

```
Branding                  ⬜%
Video Production          ⬜%
Photography               ⬜%
Advertising               ⬜%
```

**Clientes a listar:** Jequiti, WePink, Dumond, Océane, Poéma Paris, Signus,
Elyah — são os nomes já publicados com crédito no editorial
(`approvedClients` em `src/config/site.ts`).

> ⚠️ **Não listar nomes de pessoas públicas** (Larissa Manoela, Ana Castela,
> Adriane Galisteu, Zé Felipe, Simony, Mileide Mihaile, família Abravanel), mesmo
> em jobs reais — é a regra `blockedNames` do config.

### ⬜ DECIDIR — depoimentos: quais clientes indicar

É o que mais pesa no ranking do Clutch. Há **três caminhos**, e a diferença está
no esforço que cai sobre o cliente:

| Caminho | Como funciona | Esforço do cliente |
|---|---|---|
| **Formulário online** | Você manda o link; o cliente preenche sozinho. O Clutch verifica e edita para clareza antes de publicar. | Baixo — alguns minutos |
| **Entrevista com analista** | Você indica o contato; um analista do Clutch liga e entrevista. 15–20 min. Publicação em ~2 dias úteis após a ligação. | Médio — agendar e atender |
| **Review Enrichment** | Você preenche os detalhes do projeto e convida o cliente a editar e dar a nota. O cliente aprova e só ele submete. | Baixo — revisar e aprovar |

Nos três, **a nota e o texto são do cliente** — você não escreve o depoimento.

**Verificação:** o cliente precisa entrar com LinkedIn, Google ou e-mail
corporativo; o Clutch confere identidade e vínculo de trabalho. Por isso o contato
indicado tem que ser alguém com e-mail da empresa, não um contato pessoal.

**Recomendação prática:** comece pelo **formulário online** ou pelo **Review
Enrichment** com 2–3 clientes de relação mais próxima. A entrevista por analista
rende um depoimento mais rico, mas depende de o cliente agendar uma ligação — é
onde o processo costuma travar.

Candidatos (dos liberados em `approvedClients`): Jequiti, WePink, Dumond, Océane,
Poéma Paris, Signus, Elyah.

⬜ **Falta decidir:** quais 2–3 clientes e por qual caminho.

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

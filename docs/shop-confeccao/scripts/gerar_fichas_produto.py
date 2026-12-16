"""Gera a ficha de descrição (SEO + GEO/AEO + copy HMZT) de cada SKU (estampa + cor).

Uso: python3 gerar_fichas_produto.py [pasta_destino_SHOOTING]
Escreve docs/shop-confeccao/publicacao/fichas/<SKU>.md e, se a pasta SHOOTING CAMISETAS for
passada, copia a mesma ficha para a subpasta '<cor> - <SKU>' de cada estampa.
Regras: sem marcas de terceiros; "Suedine" (nunca "peruano"); Pima e egípcio dependem do laudo do fio.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'publicacao', 'fichas')
SITE = 'https://hmzt.shop'

TECIDOS = [
    dict(cod='PIM', nome='Algodão Pima', slug='algodao-pima', base='P03', comp='100% algodão Pima',
         gram='165 g/m²', model='Regular — ombro no lugar', toque='leve, macio e com brilho natural discreto',
         quando='para o dia a dia quente, set externo e quem quer uma camiseta leve que segura a forma'),
    dict(cod='EGI', nome='Algodão Egípcio', slug='algodao-egipcio', base='P08', comp='91,5% algodão egípcio + 8,5% elastano, fio 50/1',
         gram='170 g/m²', model='Regular com caimento fluido', toque='sedoso, fio fino, acompanha o corpo sem marcar',
         quando='para quem passa o dia em movimento — reunião, set, viagem — e quer uma peça que não amassa no corpo'),
    dict(cod='SUE', nome='Suedine', slug='suedine', base='P04', comp='52% algodão + 48% poliéster',
         gram='300 g/m² (heavyweight)', model='Regular — caimento estruturado', toque='aveludado, encorpado, opacidade total',
         quando='para quem gosta de camiseta pesada, de presença, que mantém a silhueta o dia inteiro'),
]
COR = {'PRT': dict(nome='Preta', adj='preta', slug='preta', luz='arte clara sobre o preto profundo'),
       'BCO': dict(nome='Branca', adj='branca', slug='branca', luz='arte escura sobre o branco')}

# Copy por estampa — tom House Mazzutti: frase curta, intenção, sem adjetivo vazio.
E = {
 'ADR': dict(n='01', tema='Diretor de Arte', slug='camiseta-diretor-de-arte',
   publico='diretores de arte, designers, publicitários e quem decide a imagem de uma marca',
   arte_f='um selo gráfico com a palavra DIRECTOR numa barra e, abaixo, as letras ART em corpo pesado, recortadas pelas bordas do selo',
   arte_c=None,
   head='Quem dirige a imagem, veste a direção.',
   lead='Uma camiseta para quem passa o dia decidindo o que entra e o que sai do quadro.',
   corpo=['Direção de arte é escolha. Cada cor, cada corte, cada espaço vazio existe por um motivo — e quem trabalha com isso reconhece a diferença à primeira vista.',
          'O selo DIRECTOR / ART nasce dessa leitura: tipografia pesada, recorte seco, nada sobrando. Uma peça que comunica função sem precisar explicar.',
          'Para o set, para a agência, para a reunião de aprovação. Para quem assina a imagem.'],
   kw1='camiseta diretor de arte', kw2=['camiseta direção de arte','camiseta designer','camiseta publicitário','camiseta para agência','presente para diretor de arte']),
 'BKS': dict(n='02', tema='Backstage Cinema Audiovisual', slug='camiseta-backstage-cinema-audiovisual',
   publico='quem vive o audiovisual por trás das câmeras — produção, assistência, direção, cinema',
   arte_f='uma ilustração em traço de balde de pipoca e copo no peito',
   arte_c='a palavra BACK-STAGE na vertical com uma claquete de filmagem desenhada à mão',
   head='O melhor do filme acontece fora do quadro.',
   lead='Pipoca na frente, claquete nas costas — o cinema visto de quem faz.',
   corpo=['Na sala, o público vê o filme. No set, a equipe vê tudo o que ninguém mostra: a espera, o ajuste, a décima tomada.',
          'A frente traz a pipoca em traço fino, discreta no peito. As costas assumem o bastidor: BACK-STAGE na vertical e uma claquete desenhada à mão, com espaço para cena, take e rolo.',
          'Uma camiseta para quem conhece o set por dentro — e tem orgulho disso.'],
   kw1='camiseta cinema', kw2=['camiseta audiovisual','camiseta backstage','camiseta claquete','camiseta produção audiovisual','presente para quem trabalha com cinema']),
 'VMK': dict(n='03', tema='Videomaker Filmmaker REC', slug='camiseta-videomaker-filmmaker-rec',
   publico='videomakers, filmmakers, câmeras e editores',
   arte_f='ícones de visor de câmera espalhados pelo peito — bateria, ponto vermelho de REC, HD 4K',
   arte_c='a frase YOUR IMAGE OUR ART',
   head='Sempre gravando. Mesmo quando a câmera está desligada.',
   lead='Os ícones do visor viram estampa — para quem enxerga o mundo em quadros.',
   corpo=['Quem filma vê o mundo de outro jeito. Enquadra a conversa, mede a luz da janela, imagina o corte antes da cena terminar.',
          'A frente traz o visor da câmera em escala de peito: bateria, REC, HD 4K — detalhes pequenos que quem é do meio reconhece de longe. Nas costas, YOUR IMAGE OUR ART resume o ofício.',
          'Uma peça para o set, para a edição e para os dias em que o olhar não desliga.'],
   kw1='camiseta videomaker', kw2=['camiseta filmmaker','camiseta rec','camiseta câmera filmadora','camiseta para editor de vídeo','presente para videomaker']),
 'DSV': dict(n='04', tema='Designer e Videomaker', slug='camiseta-designer-videomaker',
   publico='designers, motion designers e videomakers que trabalham entre a forma e o movimento',
   arte_f='a frase "Design gives it form; video gives it a heartbeat." escrita em círculo no peito',
   arte_c='um círculo vermelho com o ícone de uma câmera de vídeo',
   head='O design dá forma. O vídeo dá pulso.',
   lead='Uma frase em círculo para quem trabalha nos dois lados da imagem.',
   corpo=['Existe um momento em que a peça estática ganha vida. O layout vira movimento, a marca começa a respirar.',
          'A frente traz a frase que resume esse encontro, desenhada em círculo como um selo. Nas costas, o círculo vermelho e a câmera de vídeo fazem a ponte com o set.',
          'Para quem cria entre o frame e o movimento — e não aceita escolher só um.'],
   kw1='camiseta designer', kw2=['camiseta motion designer','camiseta videomaker','camiseta design e vídeo','camiseta criativa','presente para designer']),
 'DCP': dict(n='05', tema='Direção Criativa Publicitário', slug='camiseta-direcao-criativa-publicitario',
   publico='diretores de criação, publicitários, profissionais de marketing e agências',
   arte_f='a palavra CREATIVE vazada em faixas vermelhas, com ART DIRECTOR embaixo',
   arte_c='a assinatura © 2026 House Mazzutti em tipografia fina',
   head='Criatividade com direção. Não é a mesma coisa.',
   lead='Uma camiseta para quem transforma ideia em campanha.',
   corpo=['Ideia todo mundo tem. Direção é saber qual delas merece virar campanha — e defender a escolha na sala de aprovação.',
          'CREATIVE aparece recortada em faixas vermelhas, como uma ideia ainda em construção, e ART DIRECTOR assina embaixo. Nas costas, a marca da casa em tipografia fina.',
          'Para a agência, para o brainstorm, para o dia da apresentação ao cliente.'],
   kw1='camiseta publicitário', kw2=['camiseta direção criativa','camiseta diretor de criação','camiseta marketing','camiseta agência de publicidade','presente para publicitário']),
 'VBR': dict(n='06', tema='Versão Brasileira Cadeira de Diretor', slug='camiseta-versao-brasileira-cadeira-diretor',
   publico='quem cresceu entre filmes, dublagens e sessões da tarde — e hoje vive de imagem',
   arte_f='uma cadeira de diretor desenhada e o texto VERSÃO BRASILEIRA correndo na vertical',
   arte_c='uma lista de créditos em tipografia fina',
   head='Todo filme que importa tem uma versão nossa.',
   lead='A cadeira de diretor e a frase que abriu tantas sessões — agora no peito.',
   corpo=['Antes de saber o nome dos diretores, a gente já sabia de cor: "Versão brasileira". A frase que abria o filme e anunciava a voz que ia contar a história.',
          'Na frente, a cadeira de diretor em traço e VERSÃO BRASILEIRA na vertical. Nas costas, créditos em tipografia fina, como o final de um filme que você não quer que acabe.',
          'Para quem faz cinema, ama cinema ou simplesmente nunca saiu da sala antes dos créditos.'],
   kw1='camiseta cinema brasileiro', kw2=['camiseta versão brasileira','camiseta cadeira de diretor','camiseta diretor de cinema','camiseta cinéfilo','presente para cinéfilo']),
 'FOT': dict(n='07', tema='Fotógrafo', slug='camiseta-fotografo',
   publico='fotógrafos — de estúdio, de rua, de casamento, de produto — e quem vive de luz',
   arte_f='um círculo listrado sobre uma grade de pontos, como a íris de uma lente, com PHOTOGRAPHER em vermelho na vertical',
   arte_c=None,
   head='A lente vê. O fotógrafo escolhe.',
   lead='Uma camiseta para quem pensa em luz, abertura e enquadramento.',
   corpo=['Fotografia é decidir o que fica de fora. A mesma cena vira mil imagens diferentes — e só uma tem a leitura certa.',
          'O círculo listrado lembra o diafragma da lente; a grade de pontos, o visor. PHOTOGRAPHER corre na vertical, em vermelho, como a marca de quem assina o clique.',
          'Para o estúdio, o ensaio externo, o dia de casamento. Para quem carrega a câmera como extensão do olhar.'],
   kw1='camiseta fotógrafo', kw2=['camiseta fotografia','camiseta lente câmera','camiseta para fotógrafo','camiseta photographer','presente para fotógrafo']),
 'CRT': dict(n='08', tema='Câmera Retrô Fotógrafo', slug='camiseta-camera-retro-fotografo',
   publico='fotógrafos, colecionadores de câmeras e quem ama a estética analógica',
   arte_f='um logotipo de câmera retrô dentro de uma moldura retangular',
   arte_c=None,
   head='Antes do digital, já existia intenção.',
   lead='A estética das câmeras clássicas em uma camiseta de linhas limpas.',
   corpo=['Câmera analógica ensina paciência. Trinta e seis poses, nenhuma prévia, cada clique pensado.',
          'A moldura retangular e a tipografia retrô trazem a linguagem gráfica das câmeras clássicas para o peito — sem excesso, com a elegância de quem não precisa provar nada.',
          'Para quem coleciona câmeras, fotografa em filme ou simplesmente sente falta do tempo em que cada foto contava.'],
   kw1='camiseta câmera retrô', kw2=['camiseta fotografia analógica','camiseta fotógrafo','camiseta câmera vintage','camiseta retrô','presente para fotógrafo']),
 'CAM': dict(n='09', tema='Câmera na Mão Fotógrafo', slug='camiseta-camera-fotografo',
   publico='fotógrafos, videomakers e criadores que não saem de casa sem a câmera',
   arte_f='a ilustração de uma mão segurando uma câmera vintage, em traço gráfico de alto contraste',
   arte_c='a frase EU SIMPLESMENTE CURTI em letras condensadas, na vertical',
   head='Câmera na mão. O resto acontece.',
   lead='Para quem nunca sai sem a câmera — e sempre volta com uma história.',
   corpo=['Tem gente que leva a câmera por obrigação. E tem quem leva porque não consegue deixar em casa.',
          'Na frente, a mão segurando a câmera em traço de alto contraste — gesto de quem está pronto para o próximo clique. Nas costas, EU SIMPLESMENTE CURTI, a frase de quem faz por prazer.',
          'Para o passeio, a viagem, o ensaio. Para quem fotografa porque gosta.'],
   kw1='camiseta câmera fotográfica', kw2=['camiseta fotógrafo','camiseta câmera','camiseta fotografia','camiseta para fotógrafo','presente para fotógrafo']),
}

# Universo do público por estampa: o que usam, buscam e compram (entra em frases naturais, nunca em lista solta no texto)
UNIVERSO = {
 'ADR': dict(usam='moodboard, paleta de cor, briefing, referência visual, prova de cor, mesa de luz, layout',
             papeis='diretores de arte, designers gráficos, arquitetos, cenógrafos e stylists',
             frase='Do moodboard ao briefing, da paleta de cor ao set montado: ela acompanha quem constrói a estética de uma marca, de um ensaio ou de um projeto de arquitetura.'),
 'BKS': dict(usam='claquete, câmera de cinema, boom, monitor de referência, rádio, gaffer tape, set de filmagem',
             papeis='produtores, assistentes de direção, câmeras, eletricistas, maquinistas, maquiadores e figurinistas de set',
             frase='Diária longa, call sheet na mão, claquete batendo, maquiagem retocada entre os takes: é a camiseta de quem está no set antes da luz acender e sai depois do último corte.'),
 'VMK': dict(usam='câmera de vídeo, gimbal, drone, microfone de lapela, cartão de memória, bateria extra, color grading, timeline de edição',
             papeis='videomakers, filmmakers, editores, operadores de câmera e criadores de vídeo para redes',
             frase='Gimbal na mão, bateria extra no bolso, cartão de memória formatado, microfone de lapela no talento: ela foi pensada para quem grava casamento, evento, clipe, publicidade ou vídeo para redes — e depois passa a noite no color grading.'),
 'DSV': dict(usam='tipografia, grid, animação, motion graphics, storyboard, color grading, apresentação de projeto',
             papeis='designers, motion designers, editores, social media e criadores de marca',
             frase='Do grid à animação, do storyboard ao vídeo final: para quem cria identidade visual, motion graphics, peças para redes sociais e campanhas que precisam se mexer.'),
 'DCP': dict(usam='briefing, conceito de campanha, roteiro, key visual, apresentação para cliente, brainstorm, planejamento',
             papeis='publicitários, diretores de criação, redatores, profissionais de marketing, social media e estrategistas de marca',
             frase='Brainstorm, key visual, roteiro, apresentação para o cliente: é a camiseta da agência de publicidade, do time de marketing e de quem vive de transformar briefing em campanha.'),
 'VBR': dict(usam='roteiro, storyboard, cadeira de diretor, set de filmagem, dublagem, trilha, créditos',
             papeis='diretores, roteiristas, atores, dubladores, cinéfilos e estudantes de cinema',
             frase='Do roteiro à cadeira de diretor, da dublagem aos créditos finais: para quem estuda cinema, trabalha com audiovisual ou guarda na memória cada abertura de filme.'),
 'FOT': dict(usam='lente 50mm, lente 85mm, flash, softbox, tripé, fundo infinito, fotômetro, cartão de memória, edição de foto',
             papeis='fotógrafos de estúdio, moda, casamento, produto e retrato, modelos, maquiadores e stylists de ensaio',
             frase='Lente 50mm, softbox, fundo infinito, flash rebatido: ela acompanha o fotógrafo do estúdio ao ensaio externo — e conversa com toda a equipe ao redor, da modelo à maquiadora, do stylist ao assistente de luz.'),
 'CRT': dict(usam='câmera analógica, filme 35mm, revelação, lente manual, fotômetro, câmera vintage, álbum de fotos',
             papeis='fotógrafos analógicos, colecionadores de câmeras, estudantes de fotografia e amantes do vintage',
             frase='Filme 35mm, lente manual, revelação, a espera pelo resultado: para quem coleciona câmeras vintage, fotografa em filme ou estuda fotografia e quer carregar essa estética no dia a dia.'),
 'CAM': dict(usam='câmera fotográfica, lente, alça de câmera, mochila de câmera, cartão de memória, bateria, ring light',
             papeis='fotógrafos, videomakers, criadores de conteúdo visual, modelos e maquiadores que vivem de imagem',
             frase='Alça no pescoço, mochila de câmera nas costas, cartão de memória sobrando: para quem fotografa viagem, ensaio, show, rua — e para a modelo, a maquiadora e o stylist que vivem do outro lado da lente.'),
}
# Buscas de intenção de compra do nicho criativo (camiseta + público / ocasião)
BUSCAS_NICHO = ['camiseta para fotógrafo', 'camiseta para videomaker', 'camiseta para publicitário', 'camiseta para designer',
                'camiseta para maquiador', 'camiseta para stylist', 'camiseta para modelo', 'camiseta para arquiteto',
                'roupa para trabalhar em set', 'look para estúdio fotográfico', 'presente para fotógrafo', 'presente para criativo',
                'camiseta para agência criativa', 'camiseta para produção audiovisual']

ALT = {'ADR': 'selo DIRECTOR ART em tipografia pesada', 'BKS': 'balde de pipoca e copo em traço no peito', 'VMK': 'ícones de visor de câmera, REC e bateria', 'DSV': 'frase sobre design e vídeo escrita em círculo', 'DCP': 'palavra CREATIVE em faixas vermelhas e ART DIRECTOR', 'VBR': 'cadeira de diretor e VERSÃO BRASILEIRA na vertical', 'FOT': 'círculo listrado como uma lente e PHOTOGRAPHER em vermelho', 'CRT': 'logotipo de câmera retrô em moldura retangular', 'CAM': 'mão segurando uma câmera vintage'}

FAQ_FIXO = [
 ('Qual a diferença entre as versões Algodão Pima, Algodão Egípcio e Suedine?',
  'O Algodão Pima é leve (165 g/m²) e macio, para o dia a dia. O Algodão Egípcio tem fio 50/1 com elastano (170 g/m²) e caimento fluido, que acompanha o corpo. O Suedine é heavyweight (300 g/m²), aveludado e encorpado. As três têm modelagem regular.'),
 ('Como é a estampa?', 'Silk à base d’água, com toque suave na malha. Não descasca nem pesa no tecido.'),
 ('Quais tamanhos estão disponíveis?', 'Do P ao EG. A tabela de medidas fica na página de cada versão.'),
 ('Como lavar?', 'Do avesso, em água fria, sem alvejante. Secar à sombra e não passar ferro sobre a estampa.'),
]


def ficha(cod, c):
    e, cor = E[cod], COR[c]
    sku = f'HMZT-{cod}-{c}'
    nome_base = f'Camiseta {e["tema"]}'
    L = [f'# {nome_base} {cor["nome"]} — {sku}', '']
    if cod == 'CRT':
        L += ['> ⚠️ **NÃO PUBLICAR ANTES DE RESOLVER A ARTE.** A estampa usa o logotipo da Sony. Vender sem licença é infração de marca (Lei 9.279/96). Refazer a arte como câmera retrô sem logotipo antes do lançamento — a copy abaixo já está escrita sem a marca.', '']
    meta = f'{nome_base} {cor["adj"]}. {e["lead"]} Em algodão Pima, egípcio ou suedine.'
    if len(meta) > 160: meta = f'{nome_base} {cor["adj"]}. {e["lead"]}'[:157].rsplit(' ', 1)[0] + '…'
    L += ['## 1. Identificação', '',
          f'- **SKU (estampa + cor):** `{sku}`',
          '- **Variações de venda:** ' + ', '.join('`' + sku + '-' + t['cod'] + '-[TAM]`' for t in TECIDOS) + ' — tamanhos P, M, G, GG, EG',
          f'- **Estampa:** {e["n"]} · {e["tema"]}',
          f'- **Cor:** {cor["nome"]} — {cor["luz"]}', '',
          '## 2. Nome e slug por versão', '',
          '| Versão | Nome do produto (H1) | Slug |', '|---|---|---|']
    for t in TECIDOS:
        L.append(f'| {t["nome"]} | {nome_base} {t["nome"]} {cor["nome"]} | `/{e["slug"]}-{t["slug"]}` (cor {cor["slug"]} como variação) |')
    L += ['', '## 3. SEO', '',
          f'- **Palavra-âncora:** {e["kw1"]}',
          f'- **Secundárias:** {", ".join(e["kw2"])}',
          f'- **Buscas do nicho criativo (intenção de compra):** {", ".join(BUSCAS_NICHO)}',
          f'- **Públicos:** {UNIVERSO[cod]["papeis"]}',
          f'- **Title (≤ 60):** {nome_base} {cor["nome"]} | HMZT',
          '- **Meta description (≤ 160):** ' + meta,
          '- **Alt das imagens (modelo):**',
          f'  - Frente: "{nome_base} {cor["adj"]}, modelo de frente, estampa de {ALT[cod]}"',
          f'  - Costas: "{nome_base} {cor["adj"]}, vista de costas{" com " + e["arte_c"] if e["arte_c"] else ""}"',
          f'  - Cabide: "{nome_base} {cor["adj"]} no cabide, vista de frente"',
          '- **Arquivos:** `[tema]-[cor]-[pose]-hmzt-[nn]` — já aplicados nesta pasta.', '',
          '## 4. Texto de venda', '',
          f'### {e["head"]}', '', e['lead'], '']
    for p in e['corpo']:
        L += [p, '']
    # Sem lista de equipamento (lente, softbox, gimbal…): pedido do Angelo em 08/10/2026.
    L += ['**Feita para o set, o estúdio e a agência**', '',
          f'Veste {UNIVERSO[cod]["papeis"]} — e todo mundo que trabalha com imagem, moda, beleza, publicidade e arquitetura.', '']
    estampa = f'Na frente, {e["arte_f"]}' + (f'. Nas costas, {e["arte_c"]}.' if e['arte_c'] else '.')
    L += ['**A estampa**', '', estampa + f' Aplicada em silk à base d’água — {cor["luz"]}.', '',
          '**Escolha o seu tecido**', '']
    for t in TECIDOS:
        L.append(f'- **{t["nome"]}** — {t["toque"]}; {t["quando"]}.')
    L += ['', '## 5. Ficha técnica', '', '| | ' + ' | '.join(t['nome'] for t in TECIDOS) + ' |', '|---|---|---|---|']
    for rot, k in [('Composição', 'comp'), ('Gramatura', 'gram'), ('Modelagem', 'model'), ('Toque', 'toque')]:
        L.append(f'| {rot} | ' + ' | '.join(t[k] for t in TECIDOS) + ' |')
    L += ['| Estampa | Silk à base d’água | Silk à base d’água | Silk à base d’água |',
          f'| Cor | {cor["nome"]} | {cor["nome"]} | {cor["nome"]} |',
          '| Tamanhos | P ao EG | P ao EG | P ao EG |',
          '| Cuidados | Avesso, água fria, secar à sombra | Avesso, água fria, secar à sombra | Avesso, água fria, secar à sombra |', '',
          '## 6. GEO / AEO — resposta direta', '',
          '> Primeiro parágrafo da página. É o trecho que buscadores com IA citam para responder "qual camiseta comprar para…".', '',
          f'**{nome_base} {cor["nome"]}** é uma camiseta HMZT para {e["publico"]}. {estampa} Disponível em Algodão Pima (165 g/m²), Algodão Egípcio com elastano (170 g/m²) e Suedine (300 g/m²), modelagem regular, do P ao EG.', '',
          '### Perguntas frequentes', '']
    faq = [(f'Essa camiseta é um bom presente para {e["publico"].split(",")[0].split(" — ")[0]}?',
            f'Sim. A estampa usa a linguagem visual de quem trabalha com imagem — {e["arte_f"].split(",")[0]} — e é reconhecida de imediato por quem é do meio.'),
           ('Serve para usar no trabalho, em set ou estúdio?',
            f'Sim. A modelagem regular dá liberdade de movimento, e as três malhas aguentam diária longa. É escolhida por {UNIVERSO[cod]["papeis"]}.'),
           ('Combina com quem trabalha com moda, beleza e publicidade?',
            'Sim. Modelos, maquiadores, stylists, publicitários e arquitetos usam a linha HMZT como uniforme criativo — no set, no estúdio, na agência e fora deles.')] + FAQ_FIXO
    for q, a in faq:
        L += [f'**{q}**', a, '']
    schema = {
        '@context': 'https://schema.org', '@type': 'ProductGroup', 'name': f'{nome_base} {cor["nome"]}',
        'productGroupID': sku, 'brand': {'@type': 'Brand', 'name': 'HMZT'},
        'description': e['lead'], 'color': cor['nome'], 'audience': {'@type': 'PeopleAudience', 'suggestedGender': 'unisex'},
        'variesBy': ['https://schema.org/material', 'https://schema.org/size'],
        'hasVariant': [{'@type': 'Product', 'sku': f'{sku}-{t["cod"]}', 'name': f'{nome_base} {t["nome"]} {cor["nome"]}',
                        'material': t['comp'], 'url': f'{SITE}/{e["slug"]}-{t["slug"]}'} for t in TECIDOS],
    }
    L += ['## 7. Dados estruturados (JSON-LD)', '', 'Preencher `offers` (preço, disponibilidade) e `image` na publicação.', '',
          '```json', json.dumps(schema, ensure_ascii=False, indent=2), '```', '',
          '## 8. Nota interna (não publicar)', '',
          '- "Pima" e "egípcio" no nome dependem da **comprovação do fio** pedida à Lunfe. Sem o laudo: "algodão fibra longa" e "algodão com elastano".',
          '- Suedine é 52% algodão / 48% poliéster — nunca escrever "peruano" nem "100% algodão".',
          '- Sem marcas de terceiros (Sony, Canon etc.) em nome, slug, alt ou texto. O público delas se alcança por anúncio de interesse e artigos do blog.']
    return sku, '\n'.join(L) + '\n'


def main():
    os.makedirs(OUT, exist_ok=True)
    shoot = sys.argv[1] if len(sys.argv) > 1 else None
    n = 0
    for cod, e in E.items():
        for c, cor in COR.items():
            sku, txt = ficha(cod, c)
            open(os.path.join(OUT, f'{sku}.md'), 'w').write(txt); n += 1
            if shoot:
                pasta = next(p for p in os.listdir(shoot) if p.strip() == f'camiseta {e["n"]}')
                sub = os.path.join(shoot, pasta, f'{cor["adj"]} - {sku}')
                if os.path.isdir(sub):
                    open(os.path.join(sub, f'FICHA - {sku}.md'), 'w').write(txt)
    print('fichas', n, '→', OUT)


if __name__ == '__main__':
    main()

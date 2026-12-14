# Como trocar fotos das matérias do blog

Todas as matérias ficam em um único arquivo:
`src/app/[locale]/blog/[slug]/articles.js`. Cada matéria é uma entrada com o slug
da URL (`housemazzutti.com/pt/blog/<slug>/`). Cada slug aparece **uma vez só**.
O `npm run check:blog` falha se aparecer duas vezes.

## Onde ficam as imagens

`public/images/blog/<pasta-da-materia>/`, referenciadas assim:

```js
cover: {
  src: '/images/blog/<pasta>/<nome>.webp',      // capa 16:9
  fallback: '/images/...',                        // opcional: usada se a capa falhar
  alt: 'Descrição da foto para SEO e acessibilidade',
  caption: 'Legenda curta · crédito',
},
interior: [
  { src: '/images/blog/<pasta>/<nome>.webp', alt: '...', caption: '...' }, // vertical 2:3
  { src: '/images/blog/<pasta>/<nome>.webp', alt: '...', caption: '...' }, // vertical 2:3
],
```

`cover: null` deixa a matéria sem capa. O interior aparece só com 2 imagens.

## Padrão da casa

| | Formato | Tamanho | Estilo |
|---|---|---|---|
| Capa | horizontal 16:9 | 2048 × 1152 (mínimo 1600 × 900) | preto e branco; uma foto ou duas lado a lado com filete de 16 px `#F5F5F2` |
| Interior | vertical 2:3 | 1248 × 1872 | preto e branco |

- Exportar em **WebP**, qualidade cerca de 82, com até uns 300 KB por imagem.
- **Nunca sobrescrever uma imagem com o mesmo nome.** O site guarda as imagens em
  cache por até 1 ano, e quem já visitou a página continuaria vendo a antiga.
  Use sempre um nome novo, descritivo e em kebab-case
  (`making-of-direcao-celular-ensaio-house-mazzutti.webp`), e troque o `src`.
- **Crédito de foto** vai na `caption` (ex.: `Foto final: Ita Mazzutti`).
- **Nomes de clientes** em callsheets e fichas: borrar antes de publicar.
- Não publicar moodboards com imagens de terceiros reconhecíveis, nem fotos de
  celebridades em matérias que não são sobre o trabalho da House com elas.

## Publicar

1. Suba as imagens novas na pasta da matéria.
2. Edite `src`, `alt` e `caption` em `articles.js`.
3. Rode `npm run check:blog`. Ele confere slugs duplicados e imagens que não existem.
4. Faça o commit na `main`. O Coolify publica sozinho, em cerca de 10 a 15 minutos.

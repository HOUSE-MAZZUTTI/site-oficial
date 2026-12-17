// Casting House Mazzutti — base dos modelos de página /casting e /casting/[slug].
//
// A House faz casting por job e não agencia talentos.
// Cada perfil só entra aqui com autorização de uso de imagem assinada pelo talento
// (ou pelo responsável legal, em Babies).
//
// Fotos: caminho em /public, proporção 2:3 vertical, coloridas, sem filtro.
// Enquanto `fotos` estiver vazio, a página mostra o quadro cinza de espera.

export const CASTING_CATEGORIES = [
  { key: 'woman', label: 'Woman' },
  { key: 'boy', label: 'Boy' },
  { key: 'babies', label: 'Babies' },
  { key: 'influencers', label: 'Influencers' },
];

export const categoryLabel = (key) =>
  CASTING_CATEGORIES.find((c) => c.key === key)?.label ?? key;

// Campos de ficha por categoria (ordem de exibição).
export const FICHA_FIELDS = {
  woman: [
    ['altura', 'Altura'],
    ['busto', 'Busto'],
    ['cintura', 'Cintura'],
    ['quadril', 'Quadril'],
    ['manequim', 'Manequim'],
    ['sapato', 'Sapato'],
    ['olhos', 'Olhos'],
    ['cabelo', 'Cabelo'],
  ],
  boy: [
    ['altura', 'Altura'],
    ['torax', 'Tórax'],
    ['cintura', 'Cintura'],
    ['manequim', 'Manequim'],
    ['sapato', 'Sapato'],
    ['olhos', 'Olhos'],
    ['cabelo', 'Cabelo'],
  ],
  babies: [
    ['idade', 'Idade'],
    ['altura', 'Altura'],
    ['manequim', 'Manequim'],
    ['sapato', 'Sapato'],
    ['olhos', 'Olhos'],
    ['cabelo', 'Cabelo'],
  ],
  influencers: [
    ['nicho', 'Nicho'],
    ['plataformas', 'Plataformas'],
    ['formatos', 'Formatos'],
    ['altura', 'Altura'],
    ['manequim', 'Manequim'],
  ],
};

// `rascunho: true` deixa o perfil fora do Google e mostra os quadros de espera
// (ficha e polaroids) até os dados chegarem.
export const CASTING_MODELS = [
  {
    slug: 'oliver-toss',
    nome: 'Oliver Toss',
    categoria: 'boy',
    cidade: '', // [A DEFINIR]
    ficha: {}, // [A DEFINIR: altura, tórax, cintura, manequim, sapato, olhos, cabelo]
    capa: '/images/studio/oliver-toss/capa.webp',
    // Ordem da grade: retrato frontal primeiro.
    fotos: [2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => `/images/studio/oliver-toss/${n}.webp`),
    // Fotos principais: frente, perfil e corpo inteiro (fundo neutro).
    polaroids: [
      '/images/studio/oliver-toss/9.webp',
      '/images/studio/oliver-toss/10.webp',
      '/images/studio/oliver-toss/8.webp',
    ],
    rascunho: true,
  },
  {
    slug: 'debora-pantaglione',
    nome: 'Débora Pantaglione',
    categoria: 'woman',
    cidade: '', // [A DEFINIR]
    ficha: {}, // [A DEFINIR: altura, busto, cintura, quadril, manequim, sapato, olhos, cabelo]
    capa: '/images/studio/debora-pantaglione/capa.webp',
    fotos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/images/studio/debora-pantaglione/${n}.webp`),
    polaroids: [], // [A DEFINIR: frente, perfil e corpo inteiro]
    rascunho: true,
  },
  {
    slug: 'fernanda-olive',
    nome: 'Fernanda Olive',
    categoria: 'woman',
    cidade: '', // [A DEFINIR]
    ficha: {}, // [A DEFINIR]
    capa: '/images/academy/crew/fernanda-olive.webp',
    fotos: ['/images/academy/crew/fernanda-olive.webp'], // [A DEFINIR: mais fotos]
    polaroids: [],
    rascunho: true,
  },
  {
    slug: 'ananda-maior',
    nome: 'Ananda Maior',
    categoria: 'influencers',
    cidade: '', // [A DEFINIR]
    ficha: {}, // [A DEFINIR: nicho, plataformas, formatos, altura, manequim]
    fotos: [], // [A DEFINIR: nenhuma foto no site nem no SSD]
    polaroids: [],
    rascunho: true,
  },
];

export const getModel = (slug) => CASTING_MODELS.find((m) => m.slug === slug);

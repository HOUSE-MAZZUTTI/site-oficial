// Caminhos que NENHUM robô deve rastrear — administrativo, autenticação, área
// logada, transacional e páginas de sistema.
//
// Esta lista é compartilhada entre a regra `*` e a de cada AI crawler, e isso é
// essencial: no protocolo do robots.txt, um agente que encontra um bloco com o
// seu próprio nome obedece SÓ a esse bloco e ignora o bloco `*`. Dar aos AI
// crawlers uma lista de disallow mais curta que a de `*` abre para eles tudo o
// que está fora dela — foi o que acontecia aqui, deixando `/p/` (propostas
// comerciais por token) e `/minha-conta/` acessíveis a todo robô de IA.
//
// Regra ao editar: acrescente caminho sempre AQUI, nunca só em um dos blocos.
const DISALLOW_COMUM = [
  // Área administrativa
  '/crm/',
  // APIs — não indexar
  '/api/',
  // Autenticação (rotas não-i18n)
  '/login',
  '/logout',
  '/auth/',
  '/verify',
  '/pt/verify/',
  // Área logada — sem e com prefixo de locale /pt/
  '/minha-conta/',
  '/pt/minha-conta/',
  // Checkout e transacionais — sem e com prefixo de locale /pt/
  '/academy/checkout',
  '/academy/comunidade/',
  '/academy/dashboard',
  '/academy/certificado/',
  '/academy/curso/',
  '/checkout/',
  '/pt/checkout/',
  '/carrinho/',
  '/pt/carrinho/',
  // Confirmação de pagamento locale
  '/pt/canoinhas/checkout/',
  '/pt/canoinhas/confirmacao/',
  // Newsletter de cancelamento (transacional)
  '/pt/newsletter/cancelado/',
  // Páginas de sistema (propostas via token — noindex no metadata também)
  '/p/',
  '/pt/p/',
]

// AI crawlers explicitamente permitidos para GEO/AEO.
//
// Duas famílias, e as duas importam:
//
// 1) CRAWLERS DE TREINO/ÍNDICE — alimentam o modelo e a base de busca.
//    GPTBot (OpenAI), Google-Extended (Gemini), CCBot (Common Crawl),
//    ClaudeBot (Anthropic), PerplexityBot, meta-externalagent (Meta AI),
//    Applebot-Extended (Apple), Amazonbot (Alexa), cohere-ai, Bytespider (TikTok).
//
// 2) FETCHERS EM TEMPO REAL — buscam a página NO MOMENTO em que um usuário
//    pergunta ao assistente. São eles que produzem a citação com link que o
//    usuário vê. Omiti-los custa citação imediata.
//    OAI-SearchBot e ChatGPT-User (ChatGPT Search / navegação),
//    Claude-User e Claude-SearchBot (Claude), Perplexity-User,
//    GoogleOther (Gemini sob demanda), DuckAssistBot, MistralAI-User.
const AI_CRAWLERS = [
  // Treino / índice
  'GPTBot',
  'Google-Extended',
  'CCBot',
  'ClaudeBot',
  'PerplexityBot',
  'meta-externalagent',
  'Applebot-Extended',
  'Amazonbot',
  'cohere-ai',
  'Bytespider',
  // Fetchers em tempo real (geram a citação com link)
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-User',
  'Claude-SearchBot',
  'Perplexity-User',
  'GoogleOther',
  'DuckAssistBot',
  'MistralAI-User',
]

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW_COMUM,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOW_COMUM,
      })),
    ],
    sitemap: 'https://housemazzutti.com/sitemap.xml',
  }
}

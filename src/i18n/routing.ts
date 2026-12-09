import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['pt', 'en', 'es'],
  defaultLocale: 'pt',
  // Site só em PT: sem detecção por Accept-Language/cookie, / vai sempre para /pt/.
  // (en/es seguem na lista só para não quebrar rotas; o middleware manda tudo para /pt.)
  localeDetection: false,
})

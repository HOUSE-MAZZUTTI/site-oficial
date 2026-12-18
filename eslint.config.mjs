import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import { FlatCompat } from '@eslint/eslintrc'

const __dirname = dirname(fileURLToPath(import.meta.url))

// `eslint-config-next` 15.x ainda e config no formato eslintrc antigo
// (`module.exports = { extends: [...] }`) e nao exporta um array flat.
// FlatCompat e a ponte oficial para consumir configs legadas no flat config.
// Importar 'eslint-config-next/core-web-vitals' direto quebra com
// ERR_MODULE_NOT_FOUND — foi o que o codemod do Next gerou.
const compat = new FlatCompat({ baseDirectory: __dirname })

export default [
  // O flat config NAO ignora nada alem de node_modules por padrao. Sem este
  // bloco, `eslint .` percorreria o build em .next/ e levaria minutos.
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      'next-env.d.ts',
      'public/**',
      // Rascunhos e scripts soltos: nao sao codigo da aplicacao e tem
      // erros de parsing que poluiriam o resultado do lint.
      'scratch/**',
      'script.js',
    ],
  },

  ...compat.extends('next/core-web-vitals'),

  {
    rules: {
      'react/no-unescaped-entities': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
]

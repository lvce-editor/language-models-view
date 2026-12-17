import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  ...config.default,
  ...config.recommendedVirtualDom,
  ...config.recommendedActions,
  {
    rules: {
      '@typescript-eslint/unbound-method': 'off',
      '@cspell/spellchecker': ['off'],
    },
  },
  {
    // @lvce-editor/test-with-playwright 14.x pins @playwright/test 1.58.1; the override keeps the 1.60.0 that Node 26 CI needs
    files: ['package.json'],
    rules: {
      'eslint-config/no-overrides': 'off',
    },
  },
  {
    files: ['packages/language-models-view/test/**/*.ts'],
    rules: {
      'virtual-dom/prefer-merge-class-names': 'off',
      'virtual-dom/prefer-constants': 'off',
      'virtual-dom/prefer-state-destructuring': 'off',
    },
  },
])

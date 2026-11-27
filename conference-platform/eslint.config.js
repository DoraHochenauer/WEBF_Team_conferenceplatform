import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'

// Qualitäts-Gate für handgeschriebenen und AI-generierten Code.
// Läuft im Pre-Commit-Hook mit --max-warnings 0, d. h. jeder Treffer blockt den Commit.
export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dev-dist/**', '**/coverage/**', 'docs/**']),

  // essential = echte Vue-Fehler, keine reinen Formatierungsregeln
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  {
    name: 'app/quality-gate',
    rules: {
      // Typen: kein any als Ausweg, Funktionen geben ihren Rückgabetyp an
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],

      // typische AI-Code-Smells
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [0, 1, -1], ignoreArrayIndexes: true }],
      'no-console': 'error',
      'no-debugger': 'error',
      'vue/no-unused-components': 'error',
    },
  },
)

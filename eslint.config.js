import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { fixupPluginRules } from '@eslint/compat';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const reactHooks = require('eslint-plugin-react-hooks');
const reactRefresh = require('eslint-plugin-react-refresh');
const testingLibrary = require('eslint-plugin-testing-library');
const reactCompiler = require('eslint-plugin-react-compiler');

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'public', 'node_modules'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': fixupPluginRules(reactHooks),
      'react-refresh': fixupPluginRules(reactRefresh),
      'react-compiler': reactCompiler,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      'react-compiler/react-compiler': 'error',
    },
  },
  {
    files: ['tests/unit/**/*.{ts,tsx}'],
    plugins: {
      'testing-library': fixupPluginRules(testingLibrary),
    },
    rules: {
      ...testingLibrary.configs.react.rules,
    },
  },
);

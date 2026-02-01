import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const reactHooks = require('eslint-plugin-react-hooks');
console.log('reactHooks keys:', Object.keys(reactHooks));
console.log('reactHooks.configs:', reactHooks.configs);
if (reactHooks.configs) {
  console.log('reactHooks.configs.recommended:', reactHooks.configs.recommended);
}
